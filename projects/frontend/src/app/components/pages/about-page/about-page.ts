import { Component } from '@angular/core'
import { config } from '../../../../config'
import { infoIcon } from '../../../icon-registry'
import { PageHeader } from '../../shared/page-header/page-header'
import { PageWrapper } from '../page-wrapper/page-wrapper'

@Component({
  selector: 'liz-about-page',
  imports: [PageHeader, PageWrapper],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss'
})
export class AboutPage {
  appName = config.appNameLong

  protected readonly infoIcon = infoIcon
}
