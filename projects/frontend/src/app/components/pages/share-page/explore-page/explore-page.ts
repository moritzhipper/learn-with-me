import { Component, computed, DOCUMENT, effect, HostListener, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import { NgIcon } from '@ng-icons/core'
import { BanksRequestSchema } from '@shared/schemas'
import { BankRequestConfig, BankShareViaDB, LanguageConfig } from '@shared/types'
import { lastValueFrom } from 'rxjs'
import { AnimDelayWrapper } from '../../../../directives/anim-delay-wrapper'
import { editIcon, shareIcon } from '../../../../icon-registry'
import { ApiService } from '../../../../services/api-service'
import { ModalService } from '../../../../services/modal-service'
import { ShareBanksService } from '../../../../services/share-banks-service'
import { ToastService } from '../../../../services/toast-service'
import { LearnablesStore } from '../../../../store/learnables-store'
import { ApiFetchState, ExplorePageCategoryConfig } from '../../../../types/types'
import { CardsStack } from '../../../shared/banks-and-collections/cards-stack/cards-stack'
import { SharedBank } from '../../../shared/banks-and-collections/shared-bank/shared-bank'
import { LanguageMatchSelectForm } from '../../../shared/forms/language-match-select-form/language-match-select-form'
import { InfoCard } from '../../../shared/info-card/info-card'
import { Button } from '../../../shared/inputs/button/button'
import { Radio } from '../../../shared/inputs/radio/radio'
import { LanguageMatch } from '../../../shared/language-match/language-match'
import { LoadingSpinner } from '../../../shared/loading-spinner/loading-spinner'
import { PageHeader } from '../../../shared/page-header/page-header'
import { PageWrapper } from '../../page-wrapper/page-wrapper'

@Component({
  selector: 'liz-explore-page',
  imports: [
    PageHeader,
    SharedBank,
    LoadingSpinner,
    NgIcon,
    Radio,
    FormsModule,
    AnimDelayWrapper,
    InfoCard,
    PageWrapper,
    LanguageMatch,
    CardsStack,
    RouterLink,
    Button
  ],
  templateUrl: './explore-page.html',
  styleUrl: './explore-page.scss'
})
export class ExplorePage {
  protected readonly icons = {
    editIcon,
    shareIcon
  }
  private readonly route = inject(ActivatedRoute)
  private readonly router = inject(Router)
  private readonly toastS = inject(ToastService)
  private readonly ls = inject(LearnablesStore)
  private readonly apiS = inject(ApiService)
  private readonly shareBanksS = inject(ShareBanksService)
  private readonly _modalService = inject(ModalService)

  private readonly LOAD_MORE_SCROLL_THRESHOLD_PX = 800

  protected readonly fetchState = signal<ApiFetchState>('idle')

  private readonly PAGE_LIMIT = 15
  private PAGE_OFFSET = 0

  protected readonly visibleBanks = signal<BankShareViaDB[]>([])
  params = signal<ExplorePageCategoryConfig>(this.initParams())

  selectedPair = computed<LanguageConfig>(() => {
    const params = this.params()
    return {
      speaking: params.speaking || 'All languages',
      learning: params.learning || 'All languages'
    }
  })

  document = inject(DOCUMENT)

  @HostListener('window:scroll')
  onScroll() {
    if (this.overLoadingThreshold()) {
      this.loadNextPage()
    }
  }

  constructor() {
    this.loadNextPage()
    // sync URL params with component state
    effect(() => {
      this.router.navigate([], {
        queryParams: { ...this.params() },
        queryParamsHandling: 'merge'
      })
    })
  }

  // TODO: handle null param for random language
  initParams(): ExplorePageCategoryConfig {
    try {
      const parsedParams = BanksRequestSchema.omit({ limit: true, offset: true }).parse(
        this.route.snapshot.queryParams
      )

      return parsedParams
    } catch {
      const activeBankLang = this.ls.activeBank().language
      return { ...activeBankLang, sortBy: 'top' }
    }
  }

  // lade page, warte bis erfolg, speicher antwort in visiblebanks, setze page++
  async loadNextPage() {
    if (this.fetchState() !== 'idle') return

    this.fetchState.set('loading')
    try {
      const banks = await lastValueFrom(
        this.apiS.getCommunityBanks({
          ...this.params(),
          offset: this.PAGE_OFFSET,
          limit: this.PAGE_LIMIT
        })
      )

      this.visibleBanks.set([...this.visibleBanks(), ...banks])

      if (banks.length < this.PAGE_LIMIT) {
        this.fetchState.set('all-loaded')
      } else {
        this.PAGE_OFFSET = this.PAGE_OFFSET + banks.length
        this.fetchState.set('idle')
        if (this.overLoadingThreshold()) {
          this.loadNextPage()
        }
      }
    } catch {
      this.fetchState.set('error')
      this.toastS.showToast({
        header: 'Error',
        message: 'Failed to load more Banks.',
        type: 'error'
      })
    }
  }

  updateCategory(category: BankRequestConfig['sortBy']) {
    this.updateParams({ sortBy: category })
  }

  // set page to 0, empty visiblebanks
  updateParams(p: Partial<ExplorePageCategoryConfig>) {
    this.PAGE_OFFSET = 0
    this.fetchState.set('idle')
    this.visibleBanks.set([])
    this.params.update((old) => ({ ...old, ...p }))
    this.loadNextPage()
  }

  private overLoadingThreshold(): boolean {
    // scroll, when distance of documentheight to bottom of window < threshold

    // browser window height
    const windowHeight = window.innerHeight

    // document height
    const documentHeight = this.document.documentElement.scrollHeight

    // scroll progress
    const scrollProg = window.scrollY

    const distanceDocEndWindowEnd = documentHeight - (scrollProg + windowHeight)

    return distanceDocEndWindowEnd < this.LOAD_MORE_SCROLL_THRESHOLD_PX
  }

  copyBankId(bank: BankShareViaDB) {
    this.shareBanksS.copyLinkToClipboard(bank.id, bank.name)
  }

  protected async importBank(bank: BankShareViaDB) {
    await this.shareBanksS.importOnlineBank(bank)
  }

  async changeLanguageMatch() {
    const result = await this._modalService.openComp(LanguageMatchSelectForm, {
      preset: {
        learning: this.params().learning,
        speaking: this.params().speaking
      }
    })
    if (result.type !== 'confirm') return

    this.updateParams({ ...result.value, sortBy: 'top' })
  }
}
