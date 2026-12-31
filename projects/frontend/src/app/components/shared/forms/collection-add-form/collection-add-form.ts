import { Component, computed, inject, input, signal } from '@angular/core'
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms'
import { form, FormField, FormRoot } from '@angular/forms/signals'
import { Collection } from '@shared/types'
import { Input } from '../../inputs/input/input'
import { BaseForm } from '../base-form/base-form'
import { BaseModalForm } from '../base-modal-form'

export type ConfirmCollectionAddType = {
  createName: string
  addToId: string
}

type CollectionVM = Collection & {
  cardsWillBeAddedCount: number
}

@Component({
  selector: 'liz-collection-add-form',
  imports: [ReactiveFormsModule, BaseForm, FormRoot, FormField, Input],
  templateUrl: './collection-add-form.html',
  styleUrl: './collection-add-form.scss'
})
export class CollectionAddForm extends BaseModalForm<ConfirmCollectionAddType> {
  private readonly _fb = inject(NonNullableFormBuilder)

  formModel = signal<ConfirmCollectionAddType>({
    createName: '',
    addToId: ''
  })

  form = form(this.formModel, this.bindConfirm())

  collections = input.required<Collection[]>()
  cardIds = input.required<string[]>()

  collectionsVM = computed<CollectionVM[]>(() => {
    const cardIds = this.cardIds()
    const vm = this.collections().map((c) => ({
      ...c,
      cardsWillBeAddedCount: cardIds.filter((id) => !c.cardIds.includes(id)).length
    }))

    return vm
  })

  resetCollectionSelection() {
    this.formModel.update((v) => ({ ...v, addToId: '' }))
  }
}
