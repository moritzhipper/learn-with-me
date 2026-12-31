import { Component, computed, inject } from '@angular/core'
import { ReactiveFormsModule } from '@angular/forms'
import { Router } from '@angular/router'
import { NgIcon } from '@ng-icons/core'
import { BankUser } from '@shared/types'
import { environment } from '../../../../environments/environment'
import { addIcon, settingsPageIcon, uploadIcon } from '../../../icon-registry'
import { DebugHelper } from '../../../services/debug-helper/debug-helper'
import { ModalService } from '../../../services/modal-service'
import { ShareBanksService } from '../../../services/share-banks-service'
import { ToastOptions, ToastService } from '../../../services/toast-service'
import { LearnablesStore } from '../../../store/learnables-store'
import { SettingsStore } from '../../../store/settings-store'
import { BankSettings } from '../../shared/banks-and-collections/bank-settings/bank-settings'
import { CardsStack } from '../../shared/banks-and-collections/cards-stack/cards-stack'
import { BankEditForm } from '../../shared/forms/bank-edit-form/bank-edit-form'
import { BankExportLocalForm } from '../../shared/forms/bank-export-local-form/bank-export-local-form'
import { ConfirmForm } from '../../shared/forms/confirm-form/confirm-form'
import { Button } from '../../shared/inputs/button/button'
import { Input } from '../../shared/inputs/input/input'
import { PageHeader } from '../../shared/page-header/page-header'
import { PageWrapper } from '../page-wrapper/page-wrapper'
import { SettingsItem } from './settings-item/settings-item'

@Component({
  selector: 'liz-settings-page',
  imports: [
    ReactiveFormsModule,
    BankSettings,
    PageHeader,
    SettingsItem,
    PageWrapper,
    CardsStack,
    NgIcon,
    Button,
    Input
  ],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss'
})
export class SettingsPage {
  private readonly router = inject(Router)
  private readonly _settingsS = inject(SettingsStore)
  private readonly ls = inject(LearnablesStore)
  private readonly _modalService = inject(ModalService)
  private readonly _toastS = inject(ToastService)
  private readonly _sharedBankS = inject(ShareBanksService)
  private readonly debugHelper = inject(DebugHelper)

  protected readonly icons = {
    settingsPageIcon,
    addIcon,
    uploadIcon
  }

  protected isProduction = environment.isProd

  protected tokensUsed = this._settingsS.tokensUsed
  protected apiKey = this._settingsS.apiKey

  protected banks = this.ls.banks
  protected activeBankId = computed(() => this.ls.activeBank().id)

  triggerImportBankForm = this.debugHelper.triggerImportBankForm.bind(this.debugHelper)
  triggerExportBankForm = () => this.debugHelper.triggerExportBankForm()
  triggerToast(type: ToastOptions['type'], hasHeader = false) {
    if (hasHeader) {
      this.debugHelper.triggerToast({
        message: 'This is a toast with a header.',
        type,
        header: 'Header'
      })
    } else {
      this.debugHelper.triggerToast({
        message: 'This is a toast without a header.',
        type
      })
    }
  }

  async reset() {
    const result = await this._modalService.openComp(ConfirmForm, {
      message: 'Reset everything',
      warning: `All cards, banks, collections and cards will be removed from your device.`,
      label: 'Yup, do it!'
    })

    if (result.type !== 'confirm') return

    this.ls.reset()
    this._settingsS.reset()
    debugger

    this.router.navigate(['/'])
  }

  async createNewBank() {
    const result = await this._modalService.openComp(BankEditForm)
    if (result.type !== 'confirm') return

    const id = this.ls.createBank(result.value)
    this.setActiveBank(id)
  }

  setActiveBank(id: string) {
    this.ls.setActiveBank(id)
  }

  async editBank(bank: BankUser) {
    const result = await this._modalService.openComp(BankEditForm, {
      preset: bank
    })
    if (result.type !== 'confirm') return

    this.ls.updateBank(result.value, bank.id)
  }

  async shareBank(bank: BankUser) {
    const result = await this._sharedBankS.shareBank(bank)
  }

  async deleteBank(id: string) {
    const result = await this._modalService.openComp(ConfirmForm, {
      message: `Delete this Bank?`
    })

    if (result.type !== 'confirm') return

    try {
      this.ls.deleteBank(id)
    } catch (error) {
      this._toastS.showToast({
        message: (error as Error).message || 'Failed to delete Bank.',
        type: 'error'
      })
    }
  }

  async downloadBank(bank: BankUser) {
    const result = await this._modalService.openComp(BankExportLocalForm)
    if (result.type !== 'confirm') return

    this._sharedBankS.saveBankToDevice(bank, result.value)
  }

  protected updateKey(apiKey: string) {
    this._settingsS.updateSettings({ apiKey })
  }
}
