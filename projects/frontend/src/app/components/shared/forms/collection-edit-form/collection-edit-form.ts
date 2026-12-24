import { afterNextRender, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot, minLength, required } from '@angular/forms/signals'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

type RenameCollectionType = {
  name: string
}

@Component({
  selector: 'liz-collection-edit-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
  templateUrl: './collection-edit-form.html',
  styleUrl: './collection-edit-form.scss'
})
export class CollectionEditForm extends BaseModalForm<RenameCollectionType> {
  formModel = signal<RenameCollectionType>({
    name: ''
  })

  form = form(
    this.formModel,
    (shemaPath) => {
      required(shemaPath.name)
      minLength(shemaPath.name, 1)
    },
    this.bindConfirm()
  )

  name = input<string>()

  constructor() {
    super()

    afterNextRender(() => {
      const name = this.name()
      if (!name) return
      this.formModel.set({ name })
    })
  }
}
