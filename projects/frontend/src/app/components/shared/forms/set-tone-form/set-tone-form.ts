import { afterNextRender, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot, required } from '@angular/forms/signals'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

type ToneFormType = {
  text: string
}

@Component({
  selector: 'app-text-input-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
  templateUrl: './set-tone-form.html',
  styleUrl: './set-tone-form.scss'
})
export class SetToneForm extends BaseModalDirectiveNew<ToneFormType> {
  preset = input<string>()

  formModel = signal<ToneFormType>({
    text: ''
  })

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.text)
    },
    this.bindConfirm()
  )

  constructor() {
    super()
    afterNextRender(() => {
      const preset = this.preset()
      if (!preset) return
      this.formModel.set({ text: preset })
    })
  }
}
