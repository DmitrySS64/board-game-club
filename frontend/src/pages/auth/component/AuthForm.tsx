import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useShop } from '@/entities/shop'
import { Button, Card } from '@/shared/ui'
import { useAuthForm } from '../hook/useAuthForm'
import { getReturnPath } from '../lib/getReturnPath'
import { AuthField } from './AuthField'
import { PasswordField } from './PasswordField'

export function AuthForm({ create }: { create: boolean }) {
  const { user } = useShop()
  const [params] = useSearchParams()
  const { register, errors, isSubmitting, submit } = useAuthForm(create)

  if (user?.role === 'customer') return <Navigate to={getReturnPath(params.get('returnTo'))} replace />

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
            <AuthField field={register('name')} label="Имя" placeholder="Иван" error={errors.name} />
          )}
          <AuthField
            field={register('email')}
            label="Электронная почта"
            type="email"
            placeholder="ivan@example.com"
            error={errors.email}
          />
          {create && (
            <AuthField
              field={register('phone')}
              label="Телефон"
              type="tel"
              placeholder="+7 900 000-00-00"
              error={errors.phone}
            />
          )}
          <PasswordField create={create} field={register('password')} error={errors.password} />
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
