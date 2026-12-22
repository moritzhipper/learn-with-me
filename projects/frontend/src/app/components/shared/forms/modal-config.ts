import { Type } from '@angular/core'
import { BaseModalDirectiveNew } from './base-modal-directive-signal'
import { BulkEditComp } from './bulk-add-comp/bulk-edit-comp'
import { CollectionAddComp } from './collection-add-comp/collection-add-comp'
import { ConfirmFormComp } from './confirm-form-comp/confirm-form-comp'
import { DeleteCollectionComp } from './delete-collection-comp/delete-collection-comp'
import { EditBankComp } from './edit-bank-comp/edit-bank-comp'
import { EditCollectionComp } from './edit-collection-comp/edit-collection-comp'
import { ExportBankLocalForm } from './export-bank-local-form/export-bank-local-form'
import { ImportFormComp } from './import-form-comp/import-form-comp'
import { SelectLanguageMatchComp } from './select-language-match-comp/select-language-match-comp'
import { SetToneForm } from './set-tone-form/set-tone-form'
import { ShareFormComp } from './share-form-comp/share-form-comp'
import { StartPracticeForm } from './start-practice-form/start-practice-form'

export type ModalType =
  | 'bulk-edit'
  | 'confirm'
  | 'collection-add'
  | 'collection-rename'
  | 'collection-delete'
  | 'bank-import'
  | 'bank-share'
  | 'edit-bank'
  | 'change-language-match'
  | 'start-practice'
  | 'text-input'
  | 'export-bank-local'

export type OpenModalConfig = {
  type: ModalType
  config?: unknown
}
export type ModalComponent<T> = Type<BaseModalDirectiveNew<T>>
export type ModalConfigNew<T> = {
  component: ModalComponent<T>
  inputs?: Record<string, unknown>
}

export type ModalResult<T> = { type: 'confirm'; value: T } | { type: 'cancel' }

export const modalConfig: Record<ModalType, Type<unknown>> = {
  'bulk-edit': BulkEditComp,
  confirm: ConfirmFormComp,
  'collection-add': CollectionAddComp,
  'collection-rename': EditCollectionComp,
  'collection-delete': DeleteCollectionComp,
  'bank-import': ImportFormComp,
  'bank-share': ShareFormComp,
  'edit-bank': EditBankComp,
  'change-language-match': SelectLanguageMatchComp,
  'start-practice': StartPracticeForm,
  'text-input': SetToneForm,
  'export-bank-local': ExportBankLocalForm
}

export const getModalComponent = (type: ModalType): Type<unknown> => {
  if (!modalConfig[type]) throw new Error(`Modal type "${type}" is not defined in modalConfig`)

  return modalConfig[type]
}
