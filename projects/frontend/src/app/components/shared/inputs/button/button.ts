import { Component, input } from '@angular/core'
import { LizSize, LizVariantBase } from '../input-types'

type LizVariantButton = LizVariantBase | 'tertiary' | 'warn'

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
  readonly variant = input<LizVariantButton, LizVariantButton | ''>('primary', {
    alias: 'liz-button',
    transform: (value) => value || 'primary'
  })

  readonly size = input<LizSize>('big')
}
