import { afterNextRender, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot, required } from '@angular/forms/signals'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

type ToneFormType = {
  text: string
}

@Component({
  selector: 'liz-tone-set-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
  templateUrl: './tone-set-form.html',
  styleUrl: './tone-set-form.scss'
})
export class ToneSetForm extends BaseModalForm<ToneFormType> {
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
