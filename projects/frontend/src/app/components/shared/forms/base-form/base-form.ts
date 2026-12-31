import { Component, input, output, signal } from '@angular/core'
import { AnimDelayWrapper } from '../../../../directives/anim-delay-wrapper'
import { Button } from '../../inputs/button/button'

@Component({
  selector: '[liz-base-form]',
  imports: [AnimDelayWrapper, Button],
  templateUrl: './base-form.html',
  styleUrl: './base-form.scss'
})
export class BaseForm {
  readonly header = input.required<string>()
  readonly confirmLabel = input<string>('Confirm')
  readonly cancelLabel = input<string>('Cancel')

  readonly cancel = output<void>()

  readonly confirmDisabled = signal<boolean>(false)
}
