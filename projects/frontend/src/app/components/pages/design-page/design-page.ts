import { Component } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import { cardsPageIcon, designIcon, languageSwapIcon } from '../../../icon-registry'
import { Button } from '../../shared/inputs/button/button'
import { Input } from '../../shared/inputs/input/input'
import { LizRadioConfig, Radio } from '../../shared/inputs/radio/radio'
import { PageHeader } from '../../shared/page-header/page-header'
import { PageWrapper } from '../page-wrapper/page-wrapper'

@Component({
  imports: [PageHeader, PageWrapper, Button, NgIcon, Radio, Input],
  selector: 'liz-design-page',
  styleUrl: './design-page.scss',
  templateUrl: './design-page.html'
})
export class DesignPage {
  icons = { designIcon }

  protected readonly radioConf: LizRadioConfig = [
    {
      value: 'Option 1'
    },
    {
      value: 'Option 2'
    },
    {
      value: 'Option 3'
    }
  ]

  protected readonly radioConfIcon: LizRadioConfig = [
    {
      value: 'Option 1',
      icon: cardsPageIcon
    },
    {
      value: 'Option 2',
      icon: languageSwapIcon
    }
  ]
}
