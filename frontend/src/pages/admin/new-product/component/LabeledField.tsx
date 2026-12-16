import type { ReactNode } from 'react'
import { FormError } from '../../common/component/FormError'

export function LabeledField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="block text-sm font-semibold">{label}</span>
      {children}
      <FormError message={error} />
    </label>
  )
}
