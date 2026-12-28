import { afterNextRender, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { LanguageConfig } from '@shared/types'
import { learnLanguageIcon, speakLanguageIcon } from '../../../../icon-registry'
import { Input } from '../../inputs/input/input'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

@Component({
  selector: 'liz-language-match-select-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField, Input],
  templateUrl: './language-match-select-form.html'
})
export class LanguageMatchSelectForm extends BaseModalForm<LanguageConfig> {
  icons = {
    speakLanguageIcon,
    learnLanguageIcon
  }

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
