import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useShop } from '@/entities/shop'
import { Button, Card, Input } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'
import { useAdminLogin } from '../hook/useAdminLogin'
import { getAdminReturnPath } from '../lib/getAdminReturnPath'

export function AdminLoginPage() {
  const [params] = useSearchParams()
  const { user } = useShop()
  const { register, submit, errors, isSubmitting } = useAdminLogin()

  if (user?.role === 'admin') {
    return <Navigate replace to={getAdminReturnPath(params.get('returnTo'))} />
  }

  return (
    <main className="mx-auto mt-20 max-w-[480px] space-y-5 px-4">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-700">
        <ArrowLeft size={16} aria-hidden /> На витрину
      </Link>
      <Card>
        <form onSubmit={submit} className="space-y-5" noValidate>
          <h1 className="text-2xl font-bold">Вход администратора</h1>
          <div className="space-y-2">
            <label htmlFor="admin-password" className="text-sm font-semibold">
              Пароль
            </label>
            <Input
              {...register('password')}
              id="admin-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
            />
            <FormError message={errors.password?.message} />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Проверяем…' : 'Войти'}
          </Button>
        </form>
      </Card>
    </main>
  )
}
