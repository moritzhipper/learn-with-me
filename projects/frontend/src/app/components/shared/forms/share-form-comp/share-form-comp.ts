import { Component, computed, inject, input, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormRoot } from '@angular/forms/signals'
import { BankShareConfig, BankUser } from '@shared/types'
import { RadioComp } from '../../radio-comp/radio-comp'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

@Component({
  selector: 'app-share-form-comp',
  imports: [ReactiveFormsModule, RadioComp, BaseForm, FormRoot],
  templateUrl: './share-form-comp.html'
})
export class ShareFormComp extends BaseModalDirectiveNew<BankShareConfig> {
  private readonly _fb = inject(NonNullableFormBuilder)
  formModel = signal<BankShareConfig>({
    ttlMinutes: 5,
    isCommunityBank: true
  })

  form = form(this.formModel, this.bindConfirm())

  bank = input.required<BankUser>()

  title = computed(() => {
    const bank = this.bank()
    return bank.collections.length === 1 ? bank.collections[0].name : bank.name
  })
}
