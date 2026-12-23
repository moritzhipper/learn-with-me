import { Directive, output } from '@angular/core'
import { FieldTree, FormOptions } from '@angular/forms/signals'
import { ModalResult } from './modal-config'

@Directive()
export abstract class BaseModalDirectiveNew<T> {
  readonly resolve = output<ModalResult<T>>()
  abstract form: FieldTree<T>

  cancel(): void {
    this.resolve.emit({ type: 'cancel' })
  }

  bindConfirm(): FormOptions<T> {
    return {
      submission: {
        action: async (field) => {
          this.resolve.emit({ type: 'confirm', value: field().value() })
        }
      }
    }
  }
}
