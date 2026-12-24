import { Component, computed, input } from '@angular/core'
import { HeaderLink } from '../header-link/header-link'

@Component({
  selector: 'liz-page-header',
  imports: [HeaderLink],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss'
})
export class PageHeader {
  title = input.required<string>()
  backLink = input<string | null>(null)
  backLinkText = input<string | null>(null)

  protected textSize = computed<'big' | 'medium' | 'small'>(() => {
    const { length } = this.title()
    if (length < 15) return 'big'
    if (length < 25) return 'medium'
    return 'small'
  })
}
