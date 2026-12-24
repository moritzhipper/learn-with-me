import { Component, computed, inject } from '@angular/core'
import { cardsPageIcon } from '../../../icon-registry'
import { LearnablesStore } from '../../../store/learnables-store'
import { CardsQuickSelector } from '../../shared/banks-and-collections/cards-quick-selector/cards-quick-selector'
import { PageHeader } from '../../shared/page-header/page-header'
import { PageWrapper } from '../page-wrapper/page-wrapper'

@Component({
  selector: 'liz-cards-page',
  imports: [PageWrapper, PageHeader, CardsQuickSelector],
  templateUrl: './cards-page.html',
  styleUrl: './cards-page.scss'
})
export class CardsPage {
  private readonly ls = inject(LearnablesStore)
  protected readonly bank = this.ls.activeBank

  userHasCards = computed(() => this.ls.learnables().length > 0)

  protected readonly cardsIcon = cardsPageIcon
}
