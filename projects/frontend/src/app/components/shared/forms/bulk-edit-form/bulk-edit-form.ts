import { CommonModule } from '@angular/common'
import { afterRenderEffect, Component, computed, input, signal } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { applyEach, form, FormField, FormRoot, required } from '@angular/forms/signals'
import { NgIcon } from '@ng-icons/core'
import {
  LearnableBase,
  LearnableBaseWithID,
  UserLearnable,
  UserLearnablePartial
} from '@shared/types'
import { AnimDelayWrapper } from '../../../../directives/anim-delay-wrapper'
import { addIcon, removeIcon } from '../../../../icon-registry'
import { Radio } from '../../../shared/radio/radio'
import { Button } from '../../inputs/button/button'
import { BaseModalForm } from '../base-modal-form'

export type ChangeSummary = {
  update: UserLearnablePartial[]
  add: LearnableBase[]
  deleteIDs: string[]
}

export type LearneblesFormType = {
  learnables: LearnableBaseWithID[]
}

@Component({
  selector: 'liz-bulk-edit-form',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    Radio,
    NgIcon,
    AnimDelayWrapper,
    FormField,
    FormRoot,
    Button
  ],
  templateUrl: './bulk-edit-form.html',
  styleUrl: './bulk-edit-form.scss'
})
export class BulkEditForm extends BaseModalForm<ChangeSummary> {
  protected readonly icons = {
    addIcon,
    removeIcon
  }

  learnables = input<UserLearnable[]>()
  singleEdit = input<boolean>(false)

  protected readonly changes = computed<ChangeSummary>(() => {
    return this.summarizeChanges(this.formModel().learnables)
  })

  formModel = signal<LearneblesFormType>({
    learnables: []
  })

  form = form(
    this.formModel,
    (schemaPath) => {
      applyEach(schemaPath.learnables, (item) => {
        required(item.lexeme)
        required(item.translation)
        required(item.type)
      })
    },
    {
      submission: {
        action: async (field) => {
          const changes = this.summarizeChanges(field().value().learnables)
          this.confirm(changes)
        }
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

  removeLearnable(id: string): void {
    this.formModel.update((v) => ({
      learnables: v.learnables.filter((l) => l.id != id)
    }))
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
      id: crypto.randomUUID()
    }
  }

  private summarizeChanges(learnables: LearnableBaseWithID[]): ChangeSummary {
    // learnables which came from preset, that the user wants to update
    const update = learnables.filter((v) => v.id)

    // learnables which came not from preset, that the user wants to add
    const add = learnables.filter((v) => !v.id)

    const presetIDs = this.learnables()?.map((l) => l.id) || []
    const formIDs = learnables.map((l) => l.id)
    const deleteIDs = presetIDs.filter((id) => !formIDs.includes(id))

    return {
      deleteIDs,
      update,
      add
    }
  }
}
