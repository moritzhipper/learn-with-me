import { Component, computed, effect, inject, input, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { NgIcon } from '@ng-icons/core'
import { BankShareBase, LanguageConfig } from '@shared/types'
import { learnLanguageIcon, nextIcon, speakLanguageIcon } from '../../../../icon-registry'
import { InfoCard } from '../../info-card/info-card'
import { RadioComp } from '../../radio-comp/radio-comp'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

export type BankImportOptions = {
  strategy: 'merge' | 'new'
  invertLanguageDirection: boolean
}

@Component({
  selector: 'app-import-form-comp',
  imports: [ReactiveFormsModule, RadioComp, InfoCard, NgIcon, BaseForm, FormRoot, FormField],
  templateUrl: './import-form-comp.html',
  styleUrl: './import-form-comp.scss'
})
export class ImportFormComp extends BaseModalDirectiveNew<BankImportOptions> {
  protected readonly icons = {
    learnLanguageIcon,
    nextIcon,
    speakLanguageIcon
  }
  private readonly _fb = inject(NonNullableFormBuilder)
  bank = input.required<BankShareBase>()
  activeBankLanguage = input.required<LanguageConfig>()

  formModel = signal<BankImportOptions>({
    strategy: 'merge',
    invertLanguageDirection: false
  })

  form = form(this.formModel, this.bindConfirm())

  constructor() {
    super()
    effect(() => {
      const invertMatch = this.LangMatchInvertDir()
      const match = this.langMatchDefaultDir()
      if (invertMatch) {
        this.form.invertLanguageDirection().value.set(true)
      } else if (!invertMatch && !match) {
        this.form.strategy().value.set('new')
      }
    })
  }

  protected strategy = computed(() => this.formModel().strategy)
  protected importLanguagesMatch = computed(() => {
    const invertSelected = this.formModel().invertLanguageDirection
    return (
      (this.langMatchDefaultDir() && !invertSelected) ||
      (this.LangMatchInvertDir() && invertSelected)
    )
  })

  protected importLangAfterImport = computed<LanguageConfig>(() => {
    const { speaking, learning } = this.bank().language
    const invert = this.formModel().invertLanguageDirection

    return {
      speaking: invert ? learning : speaking,
      learning: invert ? speaking : learning
    }
  })

  private langMatchDefaultDir = computed(() => {
    const bankL = this.bank().language
    const activeL = this.activeBankLanguage()

    return (
      this.compare(bankL.learning, activeL.learning) &&
      this.compare(bankL.speaking, activeL.speaking)
    )
  })

  private LangMatchInvertDir = computed(() => {
    const bankL = this.bank().language
    const activeL = this.activeBankLanguage()

    return (
      this.compare(bankL.learning, activeL.speaking) &&
      this.compare(bankL.speaking, activeL.learning)
    )
  })

  private compare(a: string, b: string) {
    return a.trim().toLowerCase() === b.trim().toLowerCase()
  }
}
