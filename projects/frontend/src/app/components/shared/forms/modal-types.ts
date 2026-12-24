import { Type } from '@angular/core'
import { BaseModalDirective } from './base-modal-directive'

/**
 * Modal Components need to implement this class to register the open / close / resolve logic of the modal outlet
 */
export type ModalComponent<T> = Type<BaseModalDirective<T>>

export type ModalConfigNew<T> = {
  component: ModalComponent<T>
  inputs?: Record<string, unknown>
}

export type ModalResult<T> = { type: 'confirm'; value: T } | { type: 'cancel' }
