export type ChangeParams = (edit: (next: URLSearchParams) => void) => void

export type FilterChip = {
  label: string
  remove: () => void
}

export type FilterGroup = {
  key: string
  title: string
  compact?: boolean
  values: { id: string; label: string }[]
  selected: string[]
  toggle: (id: string) => void
}

export type RangeFilter = {
  key: string
  label: string
  unit: string
  step: number
  max: number
  value: number[]
  onChange: (value: number[]) => void
  chip?: FilterChip
}
