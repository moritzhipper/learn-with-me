import { Component, inject } from '@angular/core'
import { NgIcon } from '@ng-icons/core'
import { infoIcon, warningIcon } from '../../../icon-registry'
import { ToastService } from '../../../services/toast-service'

@Component({
  selector: 'liz-toast-outlet',
  imports: [NgIcon],
  templateUrl: './toast-outlet.html',
  styleUrl: './toast-outlet.scss'
})
export class ToastOutlet {
  private readonly _toastService = inject(ToastService)
  protected toasts = this._toastService.toasts

  protected readonly icons = {
    infoIcon,
    warningIcon
  }
}
