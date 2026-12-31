import { afterNextRender, afterRenderEffect, Directive, output, viewChild } from '@angular/core'
import { FieldTree, FormOptions } from '@angular/forms/signals'
import { BaseForm } from './base-form/base-form'
import { ModalResult } from './modal-types'

/**
 * Binds cancel of BaseForm automatically
 */
@Directive()
export abstract class BaseModalForm<ReturnT> {
  readonly resolve = output<ModalResult<ReturnT>>()
  abstract form: FieldTree<unknown> | null

  private readonly formComp = viewChild(BaseForm)

  constructor() {
    afterNextRender(() => {
      const formComp = this.formComp()
      if (!formComp) return

      formComp.cancel.subscribe(() => {
        this.resolve.emit({ type: 'cancel' })
      })
    })

    afterRenderEffect(() => {
      const formComp = this.formComp()
      const form = this.form
      if (!formComp || !form) return

      formComp.confirmDisabled.set(form().invalid())
    })
  }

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
