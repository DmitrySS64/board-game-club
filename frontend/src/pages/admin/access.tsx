import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, LogOut } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, NavLink, Outlet, useNavigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { shop, useShop, type Session } from '@/entities/shop'
import { api } from '@/shared/api'
import { Button, Card, Input, buttonVariants } from '@/shared/ui'
import { adminProductsPath, FormError } from './common'

const pages = [
  { to: adminProductsPath, label: 'Товары' },
  { to: '/admin/orders', label: 'Заказы' },
  { to: '/admin/audit', label: 'Журнал' },
]

export function AdminLayout() {
  const navigate = useNavigate()
  const client = useQueryClient()

  async function logout() {
    await shop.logout()
    client.removeQueries({ queryKey: ['admin'] })
    navigate('/admin/login', { replace: true })
  }

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-8">
          <Link to="/" className="text-lg font-bold">
            Клуб настолок <span className="font-semibold text-slate-500">/ Админ</span>
          </Link>
          <nav aria-label="Управление магазином" className="flex gap-2">
            {pages.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => buttonVariants({ variant: isActive ? 'soft' : 'ghost' })}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost">
              <Link to="/ui-kit">UI-кит</Link>
            </Button>
            <Button variant="secondary" onClick={logout}>
              <LogOut size={16} aria-hidden /> Выйти
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1200px] space-y-5 px-8 py-6">
        <Outlet />
      </main>
    </>
  )
}

const loginSchema = z.object({ password: z.string().min(1, 'Введите пароль') })

export function AdminLoginPage() {
  const [params] = useSearchParams()
  const { user } = useShop()
  const client = useQueryClient()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: '' },
  })

  if (user?.role === 'admin') {
    const target = params.get('returnTo')
    const allowed = [...pages.map((page) => page.to), '/admin/products/new']
    return <Navigate replace to={target && allowed.includes(target) ? target : adminProductsPath} />
  }

  const submit = handleSubmit(async (values) => {
    try {
      const session = await api<Session>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(values),
      })
      client.removeQueries({ queryKey: ['admin'] })
      shop.setSession(session)
    } catch (error) {
      setError(
        'password',
        {
          message: error instanceof Error ? error.message : 'Не удалось войти. Повторите попытку.',
        },
        { shouldFocus: true },
      )
    }
  })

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
