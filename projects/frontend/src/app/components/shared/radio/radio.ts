import { Component, forwardRef, input, signal } from '@angular/core'
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms'
import { IconType, NgIcon } from '@ng-icons/core'

type RadioCompValueType = string | number | boolean | null
export type RadioCompInputConfig = {
  label?: string
  icon?: IconType
  value: RadioCompValueType
}[]

@Component({
  selector: 'liz-radio',
  imports: [NgIcon],
  templateUrl: './radio.html',
  styleUrl: './radio.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Radio),
      multi: true
    }
  ],
  host: {
    '[class.disabled]': 'isDisabled()',
    '[class]': 'size()'
  }
})
export class Radio implements ControlValueAccessor {
  config = input.required<RadioCompInputConfig>()
  label = input<string>()
  isDisabled = signal(false)
  size = input<'small' | 'medium'>('small')

  value: RadioCompValueType = null

  onChange = (value: RadioCompValueType) => {}
  onTouched = () => {}

  writeValue(value: RadioCompValueType): void {
    // Treat undefined like null for easier optional handling
    this.value = value ?? null
  }

  registerOnChange(fn: any): void {
    this.onChange = fn
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }

  setValue(selected: RadioCompValueType) {
    const normalized = selected ?? null
    this.writeValue(normalized)
    this.onChange(normalized)
    this.onTouched()
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled)
  }
}
