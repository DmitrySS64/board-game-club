import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { List, Product } from '@/entities/shop'
import { api } from '@/shared/api'

export function useFilteredProducts(parameters: URLSearchParams, enabled: boolean) {
  const query = new URLSearchParams(parameters)
  query.delete('sort')
  return useQuery({
    queryKey: ['products', query.toString()],
    queryFn: async ({ signal }) => (await api<List<Product>>('/products?' + query, { signal })).items,
    enabled,
    placeholderData: keepPreviousData,
  })
}
