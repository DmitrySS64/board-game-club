import { queryOptions } from '@tanstack/react-query'
import { getProduct, getProducts } from './requests'

export const productQueries = {
  all: () => ['products'] as const,
  list(parameters?: URLSearchParams) {
    const filters = new URLSearchParams(parameters)
    filters.delete('sort')
    filters.sort()
    const search = filters.toString()
    return queryOptions({
      queryKey: [...productQueries.all(), 'list', search] as const,
      queryFn: ({ signal }) => getProducts(search, signal),
    })
  },
  detail: (id: string) =>
    queryOptions({
      queryKey: [...productQueries.all(), 'detail', id] as const,
      queryFn: ({ signal }) => getProduct(id, signal),
      retry: false,
    }),
}
