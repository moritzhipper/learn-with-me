import { Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormRoot } from '@angular/forms/signals'
import { InfoCard } from '../../info-card/info-card'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

@Component({
  selector: 'app-confirm-form-comp',
  imports: [ReactiveFormsModule, BaseForm, InfoCard, FormRoot],
  templateUrl: './confirm-form-comp.html'
})
export class ConfirmFormComp extends BaseModalDirectiveNew<true> {
  message = input<string | null>(null)
  warning = input<string>()
  info = input<string>()
  description = input<string>()
  label = input<string>('Confirm')

  form = form(signal(this.confirmValue))

  confirm(): void {
    this.resolve.emit({
      type: 'confirm',
      value: true
    })
  }
}
