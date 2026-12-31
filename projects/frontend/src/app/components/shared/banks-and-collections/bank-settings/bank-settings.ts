import { DatePipe } from '@angular/common'
import { Component, input, output } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import { BankUser } from '@shared/types'
import { shareIcon } from '../../../../icon-registry'
import { Button } from '../../inputs/button/button'
import { LanguageMatch } from '../../language-match/language-match'

@Component({
  selector: 'liz-bank-settings',
  imports: [NgIcon, DatePipe, LanguageMatch, Button],
  templateUrl: './bank-settings.html',
  styleUrls: ['./bank-settings.scss'],

  host: {
    class: 'cards-stack-wrapper outline'
  }
})
export class BankSettings {
  protected readonly shareIcon = shareIcon
  bank = input.required<BankUser>()
  isActive = input.required<boolean>()
  share = output<void>()

  edit = output<void>()
  setActive = output<void>()
  delete = output<void>()
  download = output<void>()
}
