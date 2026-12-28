import { afterNextRender, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot, required } from '@angular/forms/signals'
import { BankBase } from '@shared/types'
import { learnLanguageIcon, speakLanguageIcon } from '../../../../icon-registry'
import { Input } from '../../inputs/input/input'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

@Component({
  selector: 'liz-bank-edit-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField, Input],
  templateUrl: './bank-edit-form.html'
})
export class BankEditForm extends BaseModalForm<BankBase> {
  icons = {
    learnLanguageIcon,
    speakLanguageIcon
  }

  preset = input<BankBase>()

  protected formModel = signal<BankBase>({
    name: '',
    language: {
      speaking: '',
      learning: ''
    }
  })

  form = form(
    this.formModel,
    (shemaPath) => {
      required(shemaPath.name)
      required(shemaPath.language.speaking)
      required(shemaPath.language.learning)
    },
    this.bindConfirm()
  )

  constructor() {
    super()

    afterNextRender(() => {
      const preset = this.preset()
      if (!preset) return
      this.formModel.set({
        name: preset.name,
        language: {
          speaking: preset.language.speaking,
          learning: preset.language.learning
        }
      })
    })
  }
}
