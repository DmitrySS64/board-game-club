import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { Input } from '@/shared/ui'

type AuthFieldProps = {
  field: UseFormRegisterReturn<'name' | 'email' | 'phone'>
  label: string
  type?: 'email' | 'tel'
  placeholder: string
  error?: FieldError
}

export function AuthField({ field, label, type, placeholder, error }: AuthFieldProps) {
  const id = 'account-' + field.name
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>
      <Input
        id={id}
        type={type}
        autoComplete={type ?? 'name'}
        placeholder={placeholder}
        {...field}
        aria-invalid={!!error}
        aria-describedby={error && id + '-error'}
      />
      {error && (
        <p id={id + '-error'} role="alert" className="mt-1 text-sm text-red-700">
          {error.message}
        </p>
      )}
    </div>
  )
}
