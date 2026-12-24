import { afterNextRender, Component, inject, input, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { LanguageConfig } from '@shared/types'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

@Component({
  selector: 'liz-language-match-select-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
  templateUrl: './language-match-select-form.html'
})
export class LanguageMatchSelectForm extends BaseModalForm<LanguageConfig> {
  private readonly _fb = inject(NonNullableFormBuilder)

  preset = input<LanguageConfig>()

  formModel = signal<LanguageConfig>({
    speaking: '',
    learning: ''
  })

  form = form(this.formModel, this.bindConfirm())

  constructor() {
    super()
    afterNextRender(() => {
      const preset = this.preset()
      if (!preset) return

      this.formModel.set(preset)
    })
  }
}
