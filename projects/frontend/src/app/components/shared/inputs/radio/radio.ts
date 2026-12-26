import { Component, effect, input, model } from '@angular/core'
import { FormValueControl } from '@angular/forms/signals'
import { IconType, NgIcon } from '@ng-icons/core'
import { LizSize, LizVariantBase } from '../input-types'

type RadioCompValueType = string | number | boolean | null

export type LizRadioConfig = {
  label?: string
  icon?: IconType
  value: RadioCompValueType
}[]

@Component({
  selector: 'liz-radio',
  imports: [NgIcon],
  templateUrl: './radio.html',
  styleUrl: './radio.scss',
  host: {
    '[class.disabled]': 'disabled()',
    '[class]': '[size(), variant()]'
  }
})
export class Radio implements FormValueControl<RadioCompValueType> {
  config = input.required<LizRadioConfig>()
  label = input<string>()
  disabled = input(false)

  size = input<LizSize>('small')
  variant = input<LizVariantBase>('secondary')

  value = model<RadioCompValueType>(null)

  constructor() {
    effect(() => {
      console.log(this.value())
    })
  }
}
