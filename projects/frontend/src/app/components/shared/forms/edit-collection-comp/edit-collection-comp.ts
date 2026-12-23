import { afterNextRender, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot, minLength, required } from '@angular/forms/signals'
import { BaseForm } from '../base-form/base-form'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

type RenameCollectionType = {
  name: string
}

@Component({
  selector: 'app-edit-collection-comp',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField],
  templateUrl: './edit-collection-comp.html',
  styleUrl: './edit-collection-comp.scss'
})
export class EditCollectionComp extends BaseModalDirectiveNew<RenameCollectionType> {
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
