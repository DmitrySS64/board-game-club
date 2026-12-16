import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useShop } from '@/entities/shop'

export function AdminGuard() {
  const { user } = useShop()
  const { pathname } = useLocation()
  return user?.role === 'admin' ? (
    <Outlet />
  ) : (
    <Navigate to={'/admin/login?returnTo=' + encodeURIComponent(pathname)} replace />
  )
}
