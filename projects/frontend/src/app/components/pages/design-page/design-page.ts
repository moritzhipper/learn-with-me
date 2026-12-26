import { Component } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import { designIcon } from '../../../icon-registry'
import { Button } from '../../shared/inputs/button/button'
import { PageHeader } from '../../shared/page-header/page-header'
import { PageWrapper } from '../page-wrapper/page-wrapper'

@Component({
  imports: [PageHeader, PageWrapper, Button, NgIcon],
  selector: 'liz-design-page',
  styleUrl: './design-page.scss',
  templateUrl: './design-page.html'
})
export class DesignPage {
  designIcon = designIcon
}
