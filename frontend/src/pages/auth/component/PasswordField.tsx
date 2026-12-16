import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { Input } from '@/shared/ui'

type PasswordFieldProps = {
  create: boolean
  field: UseFormRegisterReturn<'password'>
  error?: FieldError
}

export function PasswordField({ create, field, error }: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor="account-password">
        Пароль
      </label>
      <div className="relative">
        <Input
          className="pr-12"
          id="account-password"
          type={showPassword ? 'text' : 'password'}
          autoComplete={create ? 'new-password' : 'current-password'}
          {...field}
          aria-invalid={!!error}
          aria-describedby="account-password-help"
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-lg text-slate-600 hover:text-blue-700"
          aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      <p id="account-password-help" className="mt-1 text-sm text-slate-600">
        {error ? (
          <span role="alert" className="text-red-700">
            {error.message}
          </span>
        ) : (
          create && 'Не меньше 6 символов'
        )}
      </p>
    </div>
  )
}
