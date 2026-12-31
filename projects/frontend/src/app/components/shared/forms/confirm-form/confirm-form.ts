import { Component, input } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { InfoCard } from '../../info-card/info-card'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

@Component({
  selector: 'liz-confirm-form',
  imports: [ReactiveFormsModule, BaseForm, InfoCard],
  templateUrl: './confirm-form.html'
})
export class ConfirmForm extends BaseModalForm<true> {
  message = input<string | null>(null)
  warning = input<string>()
  info = input<string>()
  description = input<string>()
  label = input<string>('Confirm')
  form = null
}
