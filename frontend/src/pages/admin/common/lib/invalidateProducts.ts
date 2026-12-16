import type { QueryClient } from '@tanstack/react-query'

export async function invalidateProducts(client: QueryClient) {
  await Promise.all([
    client.invalidateQueries({ queryKey: ['admin', 'products'] }),
    client.invalidateQueries({ queryKey: ['products'] }),
  ])
}
