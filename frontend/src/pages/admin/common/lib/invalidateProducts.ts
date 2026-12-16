import type { QueryClient } from '@tanstack/react-query'
import { adminQueries, productQueries } from '@/entities/shop/api'

export async function invalidateProducts(client: QueryClient) {
  await Promise.all([
    client.invalidateQueries({ queryKey: adminQueries.products().queryKey, exact: true }),
    client.invalidateQueries({ queryKey: productQueries.all() }),
  ])
}
