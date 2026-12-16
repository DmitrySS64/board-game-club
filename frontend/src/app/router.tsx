import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ShopLayout } from '@/widgets/layout'
import { HomePage } from '@/pages/home'
import { CatalogPage } from '@/pages/catalog'
import { GamePage } from '@/pages/game'
import { NotFoundPage } from '@/pages/not-found'
import { AdminGuard } from './component/AdminGuard'
import { Root } from './component/Root'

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
          { path: '*', Component: NotFoundPage },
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
