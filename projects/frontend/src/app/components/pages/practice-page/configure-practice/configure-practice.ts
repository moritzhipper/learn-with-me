import { Component, computed, inject, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { PracticeConfig, UserLearnable } from '@shared/types'
import { learnLanguageIcon, speakLanguageIcon } from '../../../../icon-registry'
import { LearnablesStore } from '../../../../store/learnables-store'
import { aggregateConfidence, ConfidenceAggregate } from '../../../../utils/genaral-utils'
import { filterLearnables } from '../../../../utils/learnables-filter'
import { ConfidenceDots } from '../../../shared/confidence/confidence-dots/confidence-dots'
import { Button } from '../../../shared/inputs/button/button'
import { LizInputOption } from '../../../shared/inputs/input-types'
import { Radio } from '../../../shared/inputs/radio/radio'
import { Select } from '../../../shared/inputs/select/select'
import { SwiperPageLayout } from '../practice/swiper-page-layout/swiper-page-layout'

type ConfigForm = {
  filter: {
    confidence: 'medium' | 'low' | null
    type: 'phrase' | 'word' | null
  }
  practice: Pick<PracticeConfig, 'guessableField'>
  collectionId: string | null
}

@Component({
  selector: 'liz-configure-practice',
  imports: [
    Radio,
    ReactiveFormsModule,
    ConfidenceDots,
    SwiperPageLayout,
    Select,
    FormField,
    Button,
    FormRoot
  ],
  templateUrl: './configure-practice.html',
  styleUrls: ['./configure-practice.scss']
})
export class ConfigurePractice {
  private readonly ls = inject(LearnablesStore)
  protected bank = this.ls.activeBank

  icons = {
    learnLanguageIcon,
    speakLanguageIcon
  }

  protected collections = this.ls.collections
  protected learnables = this.ls.learnables

  protected formModel = signal<ConfigForm>({
    filter: {
      confidence: null,
      type: null
    },
    practice: {
      guessableField: 'translation'
    },
    collectionId: null
  })

  protected form = form(this.formModel, {
    submission: {
      action: async (field) => {
        const config = this.mapToPracticeConfg(field().value())

        this.ls.startPractice(config)
      }
    }
  })

  private mapToPracticeConfg(form: ConfigForm): PracticeConfig {
    let learnableIDs = this.filterSelectedLearnables(form).map((l) => l.id)

    return {
      type: 'custom',
      learnableIDs,
      guessableField: form.practice.guessableField
    }
  }

  private filterSelectedLearnables(form: ConfigForm): UserLearnable[] {
    let learnables = filterLearnables(this.learnables(), form.filter)

    if (form.collectionId) {
      const collection = this.ls.collections().find((c) => c.id === form.collectionId)

      learnables = learnables.filter((l) => {
        if (!collection) return true

        return collection.cardIds.includes(l.id)
      })
    }

    return learnables
  }

  protected readonly infoVM = computed<{ count: number; confidence: ConfidenceAggregate }>(() => {
    const form = this.form().value()
    const cards = this.filterSelectedLearnables(form)

    return {
      count: cards.length,
      confidence: aggregateConfidence(cards)
    }
  })

  protected collectionOptions = computed<LizInputOption[]>(() => {
    const { collections, learnables } = this.bank()

    const allOption: LizInputOption = {
      label: `All Cards (${aggregateConfidence(learnables).all}%)`,
      value: null
    }

    const collectionOptions: LizInputOption[] = collections.map((c) => {
      const cards = learnables.filter((l) => c.cardIds.includes(l.id))
      const confidence = aggregateConfidence(cards).all

      return { label: `${c.name} (${confidence}%)`, value: c.id }
    })

    return [allOption].concat(collectionOptions)
  })
}
