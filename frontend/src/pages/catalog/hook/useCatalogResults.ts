import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { productQueries } from '@/entities/shop/api'

export function useCatalogResults(params: URLSearchParams) {
  const hasFilters = params.size > Number(params.has('sort'))
  const results = useQuery({
    ...productQueries.list(params),
    placeholderData: hasFilters ? keepPreviousData : undefined,
  })

  const otherCategories = new URLSearchParams(params)
  otherCategories.delete('category')
  const suggest = params.has('category') && results.data?.length === 0 && !results.isFetching
  const alternatives = useQuery({
    ...productQueries.list(otherCategories),
    enabled: suggest,
    placeholderData: keepPreviousData,
  })

  return { results, alternatives: suggest ? alternatives.data : undefined }
}
