import { queryOptions } from '@tanstack/react-query'
import type { AuditEvent, Order, Product } from '../../types'
import { getList } from '../getList'

export const adminQueries = {
  all: () => ['admin'] as const,
  products: () =>
    queryOptions({
      queryKey: [...adminQueries.all(), 'products'] as const,
      queryFn: ({ signal }) => getList<Product>('/admin/products', signal),
    }),
  orders: () =>
    queryOptions({
      queryKey: [...adminQueries.all(), 'orders'] as const,
      queryFn: ({ signal }) => getList<Order>('/admin/orders', signal),
    }),
  audit: () =>
    queryOptions({
      queryKey: [...adminQueries.all(), 'audit'] as const,
      queryFn: ({ signal }) => getList<AuditEvent>('/admin/audit', signal),
    }),
}
