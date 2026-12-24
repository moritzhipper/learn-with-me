import { Component, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { Radio } from '../../../shared/radio/radio'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

export type ConfirmCollectionDeletionType = {
  deletionType: 'dissolve' | 'remove'
}

@Component({
  selector: 'liz-collection-delete-form',
  imports: [ReactiveFormsModule, Radio, BaseForm, FormRoot, FormField],
  templateUrl: './collection-delete-form.html',
  styleUrl: './collection-delete-form.scss'
})
export class CollectionDeleteForm extends BaseModalForm<ConfirmCollectionDeletionType> {
  formModel = signal<ConfirmCollectionDeletionType>({
    deletionType: 'dissolve'
  })

  form = form(this.formModel, this.bindConfirm())
}
