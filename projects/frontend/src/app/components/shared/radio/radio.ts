import { Component, effect, input, model } from '@angular/core'
import { FormValueControl } from '@angular/forms/signals'
import { IconType, NgIcon } from '@ng-icons/core'

type RadioCompValueType = string | number | boolean | null
export type RadioCompInputConfig = {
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
    '[class]': 'size()'
  }
})
export class Radio implements FormValueControl<RadioCompValueType> {
  config = input.required<RadioCompInputConfig>()
  label = input<string>()
  disabled = input(false)
  size = input<'small' | 'medium'>('small')

  value = model<RadioCompValueType>(null)

  constructor() {
    effect(() => {
      console.log(this.value())
    })
  }
}
