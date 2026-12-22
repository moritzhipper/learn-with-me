import { afterNextRender, Component, inject, input, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { LanguageConfig } from '@shared/types'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

@Component({
  selector: 'app-select-language-match-comp',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
  templateUrl: './select-language-match-comp.html'
})
export class SelectLanguageMatchComp extends BaseModalDirectiveNew<LanguageConfig> {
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
