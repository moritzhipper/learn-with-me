import { DOCUMENT, inject, Injectable } from '@angular/core'
import { BankShareBase, BankShareViaDB, BankUser } from '@shared/types'
import { config } from '../../config'
import { BankImportOptions } from '../components/shared/forms/import-form-comp/import-form-comp'
import { ShareFormComp } from '../components/shared/forms/share-form-comp/share-form-comp'
import { LearnablesStore } from '../store/learnables-store'
import {
  BankExportOptions,
  mapBankToExportable,
  parseBankImportString,
  verifiyImportedFileValidity
} from '../utils/import-export-utils'
import { ApiService } from './api-service'
import { ModalService } from './modal-service'
import { ToastService } from './toast-service'

@Injectable({
  providedIn: 'root'
})
export class ShareBanksService {
  private readonly toastService = inject(ToastService)
  private readonly modalService = inject(ModalService)
  private apiService = inject(ApiService)
  private store = inject(LearnablesStore)
  private _blobUrl = ''
  private readonly document = inject(DOCUMENT)

  // use service for this to handle revoking last blob for better memory management
  saveBankToDevice(bank: BankUser | BankShareViaDB, options?: BankExportOptions): void {
    const bankExport = mapBankToExportable(bank, options)

    URL.revokeObjectURL(this._blobUrl)

    const jsonString = JSON.stringify(bankExport)

    // use application/octet-stream to force download as *.suffix and not as *.suffix.json in browsers
    const blob = new Blob([jsonString], { type: 'application/octet-stream' })
    const blobUrl = URL.createObjectURL(blob)

    const fileName = `${config.fileExportName} - ${bank.name} - ${new Date().toDateString()}.${
      config.fileExportSuffix
    }`

    this._blobUrl = blobUrl

    // create click and remove download link element
    const anchor = this.document.createElement('a')
    anchor.href = blobUrl
    anchor.download = fileName
    anchor.click()
    anchor.remove()
  }

  private async readFile(file: File): Promise<BankShareBase> {
    // Verify file validity first
    verifiyImportedFileValidity(file)

    return new Promise((resolve, reject) => {
      const fileReader = new FileReader()

      fileReader.onload = (e: ProgressEvent<FileReader>) => {
        try {
          const content = e.target?.result as string
          const imported = parseBankImportString(content)
          if (imported.learnables.length === 0) throw new Error('File contains no learnables')

          resolve(imported)
        } catch (error) {
          reject(error)
        }
      }

      fileReader.onerror = () => {
        reject(new Error('Failed to read file'))
      }

      fileReader.readAsText(file)
    })
  }

  async copyLinkToClipboard(bankId: string, bankName: string): Promise<void> {
    try {
      const sharedBankPath = `${this.document.location.origin}/community/bank/${bankId}`

      await navigator.clipboard.writeText(sharedBankPath)
      this.toastService.showToast({
        header: bankName,
        message: `Link copied to clipboard.`,
        type: 'info'
      })
    } catch {
      this.toastService.showToast({
        message: 'Failed to copy Bank ID to clipboard.',
        type: 'error'
      })
    }
  }

  async shareBank(bank: BankUser, onlyForCollectionIds?: string[]): Promise<void> {
    const mappedBank = mapBankToExportable(bank, { onlyForCollectionIds, includeUserData: false })
    const result = await this.modalService.openComp(ShareFormComp, { bank: mappedBank })

    if (result.type !== 'confirm') return

    try {
      const response = await this.apiService.shareBank({ bank: mappedBank, config: result.value })
      this.toastService.showToast({
        header: 'Success',
        message: `Check community page to see.`,
        type: 'info'
      })
      await this.copyLinkToClipboard(response.id, mappedBank.name)
    } catch {
      this.toastService.showToast({
        header: 'Error',
        message: 'Failed to share Bank.',
        type: 'error'
      })
    }
  }

  async importOnlineBank(bank: BankShareViaDB): Promise<void> {
    const activeBankLanguage = this.store.activeBank().language
    const result = await this.modalService.open<BankImportOptions>('bank-import', {
      activeBankLanguage,
      bank
    })

    if (result.type !== 'confirm') return
    this.finalizeImport(bank, result.value)
    // dont await
    this.apiService.increaseBankDownloadCount(bank.id)
  }

  async importBankFromFile(file: File): Promise<void> {
    try {
      const bank = await this.readFile(file)
      const activeBankLanguage = this.store.activeBank().language
      const result = await this.modalService.open<BankImportOptions>('bank-import', {
        activeBankLanguage,
        bank
      })

      if (result.type !== 'confirm') return
      this.finalizeImport(bank, result.value)
    } catch (error) {
      this.toastService.showToast({
        header: 'Error',
        message: (error as Error).message || 'Failed to import Bank from file.',
        type: 'error'
      })
    }
  }

  async finalizeImport(bank: BankShareBase, options: BankImportOptions): Promise<void> {
    const invertDirection = options.invertLanguageDirection
    if (options.strategy === 'new') {
      this.store.importBankAsNew(bank, invertDirection)

      this.toastService.showToast({
        header: 'Imported Bank',
        message: `Select it from your settings to start learning.`,
        type: 'info'
      })
    } else {
      const result = this.store.mergeBankIntoActive(bank, invertDirection)
      console.log('merge result', result)

      this.toastService.showToast('Merged Bank into active Bank.')
    }
  }
}
