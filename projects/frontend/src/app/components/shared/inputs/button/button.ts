import { Component, input } from '@angular/core'
import { LizSize, LizVariantBase } from '../input-types'

export type LizVariantButton = LizVariantBase | 'tertiary' | 'warn'

@Component({
  imports: [],
  selector: '[liz-button]',
  styleUrl: './button.scss',
  templateUrl: './button.html',
  host: {
    '[class]': '[variant(), size()]'
  }
})
export class Button {
  readonly variant = input<LizVariantButton>('primary')
  readonly size = input<LizSize>('big')
}
