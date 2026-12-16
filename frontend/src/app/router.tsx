import { useEffect } from 'react'
import {
  createBrowserRouter,
  Link,
  Navigate,
  Outlet,
  useLocation,
  ScrollRestoration,
} from 'react-router-dom'
import { ShopLayout } from '@/widgets/layout'
import { HomePage } from '@/pages/home'
import { CatalogPage } from '@/pages/catalog'
import { GamePage } from '@/pages/game'
import { useShop } from '@/entities/shop'
import { Card, Button } from '@/shared/ui'

function AdminGuard() {
  const { user } = useShop()
  const { pathname } = useLocation()
  return user?.role === 'admin' ? (
    <Outlet />
  ) : (
    <Navigate to={'/admin/login?returnTo=' + encodeURIComponent(pathname)} replace />
  )
}
function NotFound() {
  return (
    <Card className="space-y-4">
      <h1>Страница не найдена</h1>
      <Button asChild>
        <Link to="/catalog">Открыть каталог</Link>
      </Button>
    </Card>
  )
}
function Root() {
  const { pathname } = useLocation()
  useEffect(() => {
    const title = document.querySelector('h1')?.textContent
    document.title =
      pathname === '/'
        ? 'Клуб настолок — магазин настольных игр'
        : (title ? title + ' · ' : '') + 'Клуб настолок'
  }, [pathname])
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
const admin = () => import('@/pages/admin')
export const router = createBrowserRouter([
  {
    Component: Root,
    children: [
      {
        Component: ShopLayout,
        children: [
          { index: true, Component: HomePage },
          { path: 'catalog', Component: CatalogPage },
          { path: 'games/:id', Component: GamePage },
          { path: 'login', lazy: async () => ({ Component: (await import('@/pages/auth')).LoginPage }) },
          {
            path: 'register',
            lazy: async () => ({ Component: (await import('@/pages/auth')).RegisterPage }),
          },
          { path: 'cart', lazy: async () => ({ Component: (await import('@/pages/cart')).CartPage }) },
          {
            path: 'checkout',
            lazy: async () => ({ Component: (await import('@/pages/checkout')).CheckoutPage }),
          },
          {
            path: 'ui-kit',
            lazy: async () => ({ Component: (await import('@/pages/ui-kit')).UiKitPage }),
          },
          { path: '*', Component: NotFound },
        ],
      },
      { path: 'admin/login', lazy: async () => ({ Component: (await admin()).AdminLoginPage }) },
      {
        Component: AdminGuard,
        children: [
          {
            path: 'admin',
            lazy: async () => ({ Component: (await admin()).AdminLayout }),
            children: [
              { index: true, element: <Navigate to="/admin/products" replace /> },
              { path: 'products', lazy: async () => ({ Component: (await admin()).AdminProductsPage }) },
              {
                path: 'products/new',
                lazy: async () => ({ Component: (await admin()).AdminNewProductPage }),
              },
              { path: 'orders', lazy: async () => ({ Component: (await admin()).AdminOrdersPage }) },
              { path: 'audit', lazy: async () => ({ Component: (await admin()).AdminAuditPage }) },
            ],
          },
        ],
      },
    ],
  },
])
