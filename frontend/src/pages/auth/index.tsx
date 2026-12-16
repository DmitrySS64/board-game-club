import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { shop, useShop, type Session } from '@/entities/shop'
import { nameSchema, emailSchema, phoneSchema } from '@/entities/shop/contact'
import { api, ApiError } from '@/shared/api'
import { Button, Input, Card } from '@/shared/ui'

const password = z.string().min(6, 'Не меньше 6 символов').max(128, 'Допустимо не больше 128 символов')

function AuthForm({ create }: { create: boolean }) {
  const { user } = useShop()
  const [params] = useSearchParams()
  const target = params.get('returnTo') ?? '/'
  const returnTo = /^\/(?![\/\\])/.test(target) && !/^\/(login|register)\b/.test(target) ? target : '/'
  const [showPassword, setShowPassword] = useState(false)
  const schema = z.object({
    email: emailSchema,
    password,
    name: create ? nameSchema : z.string().optional(),
    phone: create ? phoneSchema : z.string().optional(),
  })

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  })

  if (user?.role === 'customer') return <Navigate to={returnTo} replace />

  const submit = handleSubmit(async (values) => {
    try {
      const session = await api<Session>(create ? '/customer/register' : '/customer/login', {
        method: 'POST',
        body: JSON.stringify(values),
      })
      shop.setSession(session)
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError(
          'email',
          { message: 'Эта почта уже зарегистрирована. Войдите в аккаунт.' },
          { shouldFocus: true },
        )
      } else {
        setError('root', {
          message: error instanceof Error ? error.message : 'Не удалось войти. Попробуйте ещё раз.',
        })
      }
    }
  })

  return (
    <div className="grid min-h-[calc(100vh-240px)] place-items-center py-4">
      <Card className="w-full max-w-[480px] p-8">
        <h1 className="text-[28px] leading-9 font-bold">{create ? 'Регистрация' : 'Вход в аккаунт'}</h1>
        <p className="mt-2 text-sm leading-5 text-slate-600">
          {create
            ? 'Сохраним контакты для следующих заказов.'
            : 'Войдите, чтобы подставить контакты в заказ или оставить комментарий к игре.'}
        </p>
        <form className="mt-5 space-y-4" onSubmit={submit} noValidate>
          {create && (
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="account-name">
                Имя
              </label>
              <Input
                id="account-name"
                autoComplete="name"
                placeholder="Иван"
                {...register('name')}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name && 'account-name-error'}
              />
              {errors.name && (
                <p id="account-name-error" role="alert" className="mt-1 text-sm text-red-700">
                  {errors.name.message}
                </p>
              )}
            </div>
          )}
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="account-email">
              Электронная почта
            </label>
            <Input
              id="account-email"
              type="email"
              autoComplete="email"
              placeholder="ivan@example.com"
              {...register('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email && 'account-email-error'}
            />
            {errors.email && (
              <p id="account-email-error" role="alert" className="mt-1 text-sm text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>
          {create && (
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="account-phone">
                Телефон
              </label>
              <Input
                id="account-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+7 900 000-00-00"
                {...register('phone')}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone && 'account-phone-error'}
              />
              {errors.phone && (
                <p id="account-phone-error" role="alert" className="mt-1 text-sm text-red-700">
                  {errors.phone.message}
                </p>
              )}
            </div>
          )}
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
                {...register('password')}
                aria-invalid={!!errors.password}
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
              {errors.password ? (
                <span role="alert" className="text-red-700">
                  {errors.password.message}
                </span>
              ) : (
                create && 'Не меньше 6 символов'
              )}
            </p>
          </div>
          {errors.root && (
            <p role="alert" className="text-sm text-red-700">
              {errors.root.message}
            </p>
          )}
          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Проверяем…' : create ? 'Создать аккаунт' : 'Войти'}
          </Button>
        </form>
        <p className="mt-5 border-t border-slate-200 pt-5 text-center text-sm text-slate-600">
          {create ? 'Уже есть аккаунт? ' : 'Нет аккаунта? '}
          <Link
            className="font-semibold text-blue-700 hover:underline"
            replace
            to={{ pathname: create ? '/login' : '/register', search: params.toString() }}
          >
            {create ? 'Войти' : 'Зарегистрироваться'}
          </Link>
        </p>
      </Card>
    </div>
  )
}

export function LoginPage() {
  return <AuthForm create={false} />
}

export function RegisterPage() {
  return <AuthForm create />
}
