import { Component, input, signal } from '@angular/core'
import { form, FormRoot } from '@angular/forms/signals'
import { InfoCard } from '../../info-card/info-card'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

@Component({
  selector: 'liz-confirm-form',
  imports: [BaseForm, InfoCard, FormRoot],
  templateUrl: './confirm-form.html'
})
export class ConfirmForm extends BaseModalForm<true> {
  message = input<string | null>(null)
  warning = input<string>()
  info = input<string>()
  description = input<string>()
  label = input<string>('Confirm')

  form = form(signal<true>(true), this.bindConfirm())
}
