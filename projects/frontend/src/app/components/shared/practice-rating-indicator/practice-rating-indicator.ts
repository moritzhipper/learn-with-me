import { booleanAttribute, Component, input } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import {
  emptyStarRatingIcon,
  favoriteIcon,
  meteorRatingIcon,
  starRatingIcon
} from '../../../icon-registry'
import { PracticeRating } from '../../../utils/genaral-utils'

@Component({
  selector: 'liz-practice-rating-indicator',
  imports: [NgIcon],
  templateUrl: './practice-rating-indicator.html',
  styleUrl: './practice-rating-indicator.scss'
})
export class PracticeRatingIndicator {
  protected readonly icons = {
    emptyStarRatingIcon,
    favoriteIcon,
    meteorRatingIcon,
    starRatingIcon
  }

  readonly rating = input.required<PracticeRating>()

  showNotEven = input(false, { transform: booleanAttribute })
}
