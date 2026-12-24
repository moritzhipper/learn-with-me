import { Directive, output } from '@angular/core'
import { FormOptions } from '@angular/forms/signals'
import { ModalResult } from './modal-config'

@Directive()
export abstract class BaseModalDirectiveNew<ReturnT> {
  readonly resolve = output<ModalResult<ReturnT>>()

  cancel(): void {
    this.resolve.emit({ type: 'cancel' })
  }

  confirm(value: ReturnT): void {
    this.resolve.emit({
      type: 'confirm',
      value
    })
  }

  bindConfirm(): FormOptions<ReturnT> {
    return {
      submission: {
        action: async (field) => {
          this.resolve.emit({ type: 'confirm', value: field().value() })
        }
      }
    }
  }
}
