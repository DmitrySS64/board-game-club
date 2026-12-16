import type { ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'
import { Input } from '@/shared/ui'
import { labelStyle } from '../const/fieldStyles'
import type { CheckoutFields } from '../model'
import { FieldMessage } from './FieldMessage'

type ContactFieldProps = {
  name: 'name' | 'phone' | 'email'
  label: ReactNode
  type?: 'tel' | 'email'
  placeholder: string
}

export function ContactField({ name, label, type, placeholder }: ContactFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFields>()
  const id = 'order-' + name
  const error = errors[name]
  const errorId = name + '-error'

  return (
    <div>
      <label htmlFor={id} className={labelStyle}>
        {label}
      </label>
      <Input
        id={id}
        type={type}
        autoComplete={type ?? 'name'}
        placeholder={placeholder}
        {...register(name)}
        aria-invalid={!!error}
        aria-describedby={error && errorId}
      />
      <FieldMessage id={errorId} message={error?.message} />
    </div>
  )
}
