import { CommonModule } from '@angular/common'
import { afterRenderEffect, Component, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { applyEach, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals'
import { NgIcon } from '@ng-icons/core'
import {
  LearnableBase,
  LearnableBaseWithID,
  UserLearnable,
  UserLearnablePartial
} from '@shared/types'
import { AnimDelayWrapper } from '../../../../directives/anim-delay-wrapper'
import { addIcon, removeIcon } from '../../../../icon-registry'
import { RadioComp } from '../../../shared/radio-comp/radio-comp'
import { BaseModalDirectiveNew } from '../base-modal-directive-signal'

export type ConfirmationType = {
  update: UserLearnablePartial[]
  add: LearnableBase[]
  deleteIDs: string[]
}

export type LearneblesFormType = {
  learnables: LearnableBaseWithID[]
}

@Component({
  selector: 'app-bulk-edit-comp',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    RadioComp,
    NgIcon,
    AnimDelayWrapper,
    FormField,
    FormRoot
  ],
  templateUrl: './bulk-edit-comp.html',
  styleUrl: './bulk-edit-comp.scss'
})
export class BulkEditComp extends BaseModalDirectiveNew<ConfirmationType> {
  private readonly PLACEHOLDER_ID = 'placeholderId'

  protected readonly icons = {
    addIcon,
    removeIcon
  }

  learnables = input<UserLearnable[]>()
  singleEdit = input<boolean>(false)
  deletedLIDs = signal<string[]>([])

  formModel = signal<LearneblesFormType>({
    learnables: []
  })

  form = form(
    this.formModel,
    (schemaPath) => {
      minLength(schemaPath.learnables, 1)

      applyEach(schemaPath.learnables, (item) => {
        required(item.lexeme)
        required(item.translation)
        required(item.type)
      })
    },
    {
      submission: {
        action: this.confirmForm
      }
    }
  )

  constructor() {
    super()
    afterRenderEffect(() => {
      const preset = this.learnables()
      if (!preset || preset.length === 0) {
        this.formModel.set({
          learnables: [this.newEmptyLearnable()]
        })
      } else {
        this.formModel.set({
          learnables: preset
        })
      }
    })
  }

  addLearnable(): void {
    this.formModel.update((v) => ({
      learnables: [...v.learnables, this.newEmptyLearnable()]
    }))
  }

  removeLearnable(index: number): void {
    // const removedLId = this.learnablesFormArray.at(index).value.id
    // if (removedLId) this.deletedLIDs.update((ids) => [...ids, removedLId])
    // this.learnablesFormArray.removeAt(index)

    this.form
  }

  private newEmptyLearnable(): LearnableBaseWithID {
    // placeholder ID will be remapped in store aciton
    // needed here for template track func

    return {
      lexeme: '',
      translation: '',
      type: 'word',
      notes: '',
      createdAt: new Date(),
      id: this.PLACEHOLDER_ID
    }
  }

  async confirmForm() {
    const learnables = this.form().value().learnables

    // learnables which came from preset, that the user wants to update
    const update = learnables.filter((v) => v.id)

    // learnables which came not from preset, that the user wants to add
    const add = learnables.filter((v) => !v.id)

    const presetIDs = this.learnables()?.map((l) => l.id) || []
    const formIDs = learnables.map((l) => l.id)
    const deleteIDs = presetIDs.filter((id) => !formIDs.includes(id))

    this.confirm({
      deleteIDs,
      update,
      add
    })
  }
}
