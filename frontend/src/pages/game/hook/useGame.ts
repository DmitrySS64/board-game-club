import { useQuery } from '@tanstack/react-query'
import type { Product } from '@/entities/shop'
import { api } from '@/shared/api'

export function useGame(id: string) {
  return useQuery({
    queryKey: ['products', 'detail', id],
    queryFn: ({ signal }) => api<Product>('/products/' + encodeURIComponent(id), { signal }),
    retry: false,
  })
}
