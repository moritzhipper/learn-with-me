import { NgTemplateOutlet } from '@angular/common'
import { Component, computed, input, model } from '@angular/core'
import { FormValueControl, ValidationError, WithOptionalFieldTree } from '@angular/forms/signals'
import { NgIcon } from '@ng-icons/core'
import { warningIcon } from '../../../../icon-registry'
import { LizSize, LizVariantBase } from '../input-types'

@Component({
  imports: [NgIcon, NgTemplateOutlet],
  selector: 'liz-input',
  styleUrl: './input.scss',
  templateUrl: './input.html'
})
export class Input implements FormValueControl<string> {
  warningIcon = warningIcon

  readonly label = input<string>('')
  readonly placeholder = input<string>('')
  readonly size = input<LizSize>('big')
  readonly variant = input<LizVariantBase>('primary')
  readonly type = input<string>()
  readonly icon = input<string | undefined>()

  required = input<boolean>(false)
  errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([])
  touched = input<boolean>(false)
  dirty = input<boolean>(false)

  readonly value = model<string>('')

  readonly showErrorI = computed<boolean>(
    () => this.errors().length !== 0 && (this.touched() || this.dirty())
  )
}
