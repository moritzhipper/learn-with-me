import { Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { LanguageConfig, PracticeConfig } from '@shared/types'

import { form, FormField, FormRoot } from '@angular/forms/signals'
import { learnLanguageIcon, speakLanguageIcon } from '../../../../icon-registry'
import { ConfidenceAggregate } from '../../../../utils/genaral-utils'
import { ConfidenceDots } from '../../confidence/confidence-dots/confidence-dots'
import { ConfidenceStats } from '../../confidence/confidence-stats/confidence-stats'
import { InfoCard } from '../../info-card/info-card'
import { RadioComp } from '../../radio-comp/radio-comp'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

export type StartPracticeFormResult = {
  guessableField: PracticeConfig['guessableField']
}

export type StartPracticeFormConfig = {
  hasActivePractice?: boolean
  confidence?: ConfidenceAggregate
  languageConfig: LanguageConfig
}

@Component({
  selector: 'app-practice-start-form',
  imports: [
    ReactiveFormsModule,
    RadioComp,
    InfoCard,
    ConfidenceDots,
    ConfidenceStats,
    BaseForm,
    FormField,
    FormRoot
  ],
  templateUrl: './practice-start-form.html',
  styleUrl: './practice-start-form.scss'
})
export class PracticeStartForm extends BaseModalForm<StartPracticeFormResult> {
  formModel = signal<StartPracticeFormResult>({
    guessableField: 'translation'
  })

  form = form(this.formModel, this.bindConfirm())

  understandIcon = learnLanguageIcon
  speakingIcon = speakLanguageIcon

  config = input.required<StartPracticeFormConfig>()
}
