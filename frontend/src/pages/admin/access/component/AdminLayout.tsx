import { LogOut } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Button, buttonVariants } from '@/shared/ui'
import { adminPages } from '../../common/const/adminRoutes'
import { useAdminLogout } from '../hook/useAdminLogout'

export function AdminLayout() {
  const logout = useAdminLogout()

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-8">
          <Link to="/" className="text-lg font-bold">
            Клуб настолок <span className="font-semibold text-slate-500">/ Админ</span>
          </Link>
          <nav aria-label="Управление магазином" className="flex gap-2">
            {adminPages.map(({ to, label }) => (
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
