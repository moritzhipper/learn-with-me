import { Component, inject, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { BankExportOptions } from '../../../../utils/import-export-utils'
import { InfoCard } from '../../info-card/info-card'
import { RadioComp } from '../../radio-comp/radio-comp'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

export type ExportBankLocalFormResult = Pick<BankExportOptions, 'includeUserData'>

@Component({
  selector: 'liz-export-bank-local-form',
  imports: [ReactiveFormsModule, RadioComp, InfoCard, BaseForm, FormRoot, FormField],
  templateUrl: './export-bank-local-form.html',
  styleUrl: './export-bank-local-form.scss'
})
export class ExportBankLocalForm extends BaseModalDirectiveNew<ExportBankLocalFormResult> {
  private readonly _fb = inject(NonNullableFormBuilder)

  protected formModel = signal<ExportBankLocalFormResult>({
    includeUserData: false
  })

  form = form(this.formModel, this.bindConfirm())
}
