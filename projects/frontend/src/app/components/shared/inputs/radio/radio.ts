import { Component, effect, input, model } from '@angular/core'
import { FormValueControl } from '@angular/forms/signals'
import { IconType, NgIcon } from '@ng-icons/core'
import { LizInputOption, LizInputValue, LizSize, LizVariantBase } from '../input-types'

export type LizRadioConfig = (LizInputOption & {
  icon?: IconType
})[]

@Component({
  selector: 'liz-radio',
  imports: [NgIcon],
  templateUrl: './radio.html',
  styleUrl: './radio.scss',
  host: {
    '[class.disabled]': 'disabled()'
  }
})
export class Radio implements FormValueControl<LizInputValue> {
  config = input.required<LizRadioConfig>()
  label = input<string>()
  disabled = input(false)

  size = input<LizSize>('small')
  variant = input<LizVariantBase>('secondary')

  value = model<LizInputValue>(null)

  constructor() {
    effect(() => {
      console.log(this.value())
    })
  }
}
