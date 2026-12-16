import type { UseQueryResult } from '@tanstack/react-query'
import type { Product } from '@/entities/shop'
import { useFilteredProducts } from './useFilteredProducts'

export function useCatalogResults(params: URLSearchParams, products: UseQueryResult<Product[]>) {
  const hasFilters = params.size > Number(params.has('sort'))
  const matches = useFilteredProducts(params, hasFilters)
  const results = hasFilters ? matches : products

  const otherCategories = new URLSearchParams(params)
  otherCategories.delete('category')
  const suggest = params.has('category') && results.data?.length === 0 && !results.isFetching
  const alternatives = useFilteredProducts(otherCategories, suggest)

  return { results, alternatives: suggest ? alternatives.data : undefined }
}
