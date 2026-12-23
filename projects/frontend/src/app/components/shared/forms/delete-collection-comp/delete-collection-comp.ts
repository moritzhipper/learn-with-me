import { Component, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { RadioComp } from '../../../shared/radio-comp/radio-comp'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

export type ConfirmCollectionDeletionType = {
  deletionType: 'dissolve' | 'remove'
}

@Component({
  selector: 'app-delete-collection-comp',
  imports: [ReactiveFormsModule, RadioComp, BaseForm, FormRoot, FormField],
  templateUrl: './delete-collection-comp.html',
  styleUrl: './delete-collection-comp.scss'
})
export class DeleteCollectionComp extends BaseModalDirectiveNew<ConfirmCollectionDeletionType> {
  formModel = signal<ConfirmCollectionDeletionType>({
    deletionType: 'dissolve'
  })

  form = form(this.formModel, this.bindConfirm())
}
