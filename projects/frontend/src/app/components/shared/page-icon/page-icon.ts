import { Component, input } from '@angular/core'
import { IconType, NgIcon } from '@ng-icons/core'

@Component({
  selector: 'liz-page-icon',
  imports: [NgIcon],
  templateUrl: './page-icon.html',
  styleUrl: './page-icon.scss'
})
export class PageIcon {
  type = input.required<IconType>()
}
