import { computed, inject, Injectable, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { Router } from '@angular/router'
import {
  ModalComponent,
  ModalConfigNew,
  ModalResult
} from '../components/shared/forms/modal-config'

type Resolver = { resolve(result: ModalResult<any>): void }

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private readonly router = inject(Router)

  private _openModalConfig = signal<ModalConfigNew<any> | null>(null)
  readonly currentlyOpenModalConfig = computed(() => this._openModalConfig())
  resolver: Resolver | null = null

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(() => {
      if (this._openModalConfig()) {
        this.resolveModal({ type: 'cancel' })
      }
    })
  }

  async openComp<T>(
    component: ModalComponent<T>,
    inputs?: Record<string, unknown>
  ): Promise<ModalResult<T>> {
    this._openModalConfig.set({ component, inputs })

    return new Promise<ModalResult<T>>((resolve) => {
      this.resolver = { resolve }
    })
  }

  resolveModal<T>(result: ModalResult<unknown>): void {
    if (this.resolver === null) return
    this._openModalConfig.set(null)
    this.resolver.resolve(result)
    this.resolver = null
  }
}
