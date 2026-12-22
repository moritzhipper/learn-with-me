import { Component, effect, inject, input, signal, untracked } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, required } from '@angular/forms/signals'
import { BankBase, LanguageConfig } from '@shared/types'
import { BaseForm } from '../base-form/base-form'

type EditBankForm = LanguageConfig & {
  name: string
}

@Component({
  selector: 'app-edit-bank-comp',
  imports: [ReactiveFormsModule, BaseForm],
  templateUrl: './edit-bank-comp.html'
})
export class EditBankComp extends BaseModalDirectiveNew<EditBankForm> {
  private readonly _fb = inject(NonNullableFormBuilder)

  preset = input<BankBase>()

  protected formModel = signal<EditBankForm>({
    name: '',
    speaking: '',
    learning: ''
  })

  form = form(this.formModel, (shemaPath) => {
    required(shemaPath.name)
  })

  constructor() {
    super()
    effect(() => {
      const preset = this.preset()
      if (!preset) return

      untracked(() => {
        this.form.setValue({
          name: preset.name,
          speaking: preset.language.speaking,
          learning: preset.language.learning
        })
      })
    })
  }

  submit() {
    if (this.form.invalid) return
    const { name, speaking, learning } = this.form.value

    this.confirm({
      name,
      language: { speaking, learning }
    })
  }
}
