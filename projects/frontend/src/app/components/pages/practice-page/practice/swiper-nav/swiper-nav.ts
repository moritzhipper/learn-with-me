import { Component, computed, inject, linkedSignal, output } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import { PracticeActive } from '@shared/types'
import { collapseIcon } from '../../../../../icon-registry'
import { LearnablesStore } from '../../../../../store/learnables-store'
import { Button } from '../../../../shared/inputs/button/button'

@Component({
  selector: 'liz-swiper-nav',
  imports: [NgIcon, Button],
  templateUrl: './swiper-nav.html',
  styleUrl: './swiper-nav.scss'
})
export class SwiperNav {
  private ls = inject(LearnablesStore)
  protected collapseIcon = collapseIcon

  isOpen = linkedSignal<PracticeActive | null, boolean>({
    source: computed(() => this.ls.activeBank().practice.active),
    computation: () => false
  })

  edit = output<void>()
  quit = output<void>()
}
