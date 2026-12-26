import { Component, input } from '@angular/core'

export type LizSize = 'small' | 'medium' | 'big'
export type LizVariant = 'primary' | 'secondary' | 'tertiary' | 'warn' | 'ghost'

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
  readonly variant = input<LizVariant>('primary')
  readonly size = input<LizSize>('big')
}
