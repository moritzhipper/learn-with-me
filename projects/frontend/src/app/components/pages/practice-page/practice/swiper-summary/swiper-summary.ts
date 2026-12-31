import { Component, input, output } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import { PracticeActive } from '@shared/types'
import { AnimDelayWrapper } from '../../../../../directives/anim-delay-wrapper'
import {
  correctAnswerIcon,
  incorrectAnswerIcon,
  practiceFinishIcon,
  practiceSpeedIcon,
  unansweredAnswerIcon
} from '../../../../../icon-registry'
import {
  mapPracticeToSummaryDetailed,
  PracticeRating,
  PracticeSummaryDetailed
} from '../../../../../utils/genaral-utils'
import { InfoCard } from '../../../../shared/info-card/info-card'
import { Button } from '../../../../shared/inputs/button/button'
import { PracticeRatingIndicator } from '../../../../shared/practice-rating-indicator/practice-rating-indicator'
import { PracticeStats } from '../../../../shared/practice-stats/practice-stats'
import { SwiperPageLayout } from '../swiper-page-layout/swiper-page-layout'

@Component({
  selector: 'liz-swiper-summary',
  imports: [
    PracticeRatingIndicator,
    NgIcon,
    AnimDelayWrapper,
    InfoCard,
    SwiperPageLayout,
    PracticeStats,
    Button
  ],
  templateUrl: './swiper-summary.html',
  styleUrls: ['./swiper-summary.scss']
})
export class SwiperSummary {
  readonly summary = input.required<PracticeSummaryDetailed, PracticeActive>({
    transform: mapPracticeToSummaryDetailed,
    alias: 'practice'
  })

  icons = {
    practiceSpeedIcon,
    practiceFinishIcon,
    correctAnswerIcon,
    incorrectAnswerIcon,
    unansweredAnswerIcon
  }

  protected readonly subHeader: Record<PracticeRating, string> = {
    noteven: 'Believe in yourself!',
    atleast: 'Well, you showed up!',
    okay: 'Not Bad!',
    good: 'Well Done!',
    excellent: 'Impressive stuff!'
  }

  finish = output<void>()
  continue = output<void>()
}
