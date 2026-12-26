import { NgTemplateOutlet } from '@angular/common'
import { Component, input, model } from '@angular/core'
import { FormValueControl } from '@angular/forms/signals'
import { NgIcon } from '@ng-icons/core'
import { LizSize, LizVariantBase } from '../input-types'

@Component({
  imports: [NgIcon, NgTemplateOutlet],
  selector: 'liz-input',
  styleUrl: './input.scss',
  templateUrl: './input.html'
})
export class Input implements FormValueControl<string | number> {
  readonly label = input<string>('')
  readonly placeholder = input<string>('')
  readonly size = input<LizSize>('big')
  readonly variant = input<LizVariantBase>('primary')
  readonly type = input<string>()
  readonly icon = input<string | undefined>()

  readonly value = model<string | number>('')
}
