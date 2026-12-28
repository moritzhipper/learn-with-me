import { NgTemplateOutlet } from '@angular/common'
import { Component, input, model } from '@angular/core'
import { FormValueControl } from '@angular/forms/signals'
import { LizInputOption, LizInputValue, LizSize, LizVariantBase } from '../input-types'

@Component({
  imports: [NgTemplateOutlet],
  selector: 'liz-select',
  styleUrl: './select.scss',
  templateUrl: './select.html'
})
export class Select implements FormValueControl<LizInputValue> {
  config = input.required<LizInputOption[]>()
  label = input<string>()
  disabled = input(false)

  size = input<LizSize>('small')
  variant = input<LizVariantBase>('secondary')

  value = model<LizInputValue>(null)
}
