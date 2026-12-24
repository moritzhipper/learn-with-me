import { Component, inject, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { BankExportOptions } from '../../../../utils/import-export-utils'
import { InfoCard } from '../../info-card/info-card'
import { RadioComp } from '../../radio-comp/radio-comp'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

export type ExportBankLocalFormResult = Pick<BankExportOptions, 'includeUserData'>

@Component({
  selector: 'liz-export-bank-local-form',
  imports: [ReactiveFormsModule, RadioComp, InfoCard, BaseForm, FormRoot, FormField],
  templateUrl: './bank-export-local-form.html',
  styleUrl: './bank-export-local-form.scss'
})
export class BankExportLocalForm extends BaseModalForm<ExportBankLocalFormResult> {
  private readonly _fb = inject(NonNullableFormBuilder)

  protected formModel = signal<ExportBankLocalFormResult>({
    includeUserData: false
  })

  form = form(this.formModel, this.bindConfirm())
}
