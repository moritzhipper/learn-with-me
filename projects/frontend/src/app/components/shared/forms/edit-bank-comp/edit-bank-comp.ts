import { afterNextRender, Component, inject, input, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot, required } from '@angular/forms/signals'
import { BankBase, LanguageConfig } from '@shared/types'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

type EditBankForm = LanguageConfig & {
  name: string
}

@Component({
  selector: 'app-edit-bank-comp',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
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

  form = form(
    this.formModel,
    (shemaPath) => {
      required(shemaPath.name)
      required(shemaPath.speaking)
      required(shemaPath.learning)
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
        speaking: preset.language.speaking,
        learning: preset.language.learning
      })
    })
  }
}
