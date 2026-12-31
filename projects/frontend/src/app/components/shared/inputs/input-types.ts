// Layout config

export type LizSize = 'small' | 'medium' | 'big'

export type LizVariantBase = 'primary' | 'secondary'

// Value config
export type LizInputValue = string | number | boolean | null

export type LizInputOption = {
  label?: string
  value: LizInputValue
}
