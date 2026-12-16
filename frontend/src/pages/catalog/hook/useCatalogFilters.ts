import { useSearchParams } from 'react-router-dom'
import type { Category, Product } from '@/entities/shop'
import { getFilterChips } from '../lib/getFilterChips'
import { getFilterGroups } from '../lib/getFilterGroups'
import { getRangeFilters } from '../lib/getRangeFilters'
import type { ChangeParams } from '../model/filters'

export function useCatalogFilters(games: Product[], categories: Category[]) {
  const [params, update] = useSearchParams()

  const change: ChangeParams = (edit) => {
    const next = new URLSearchParams(params)
    edit(next)
    update(next, { replace: true, preventScrollReset: true, flushSync: true })
  }

  const groups = getFilterGroups(games, categories, params, change)
  const ranges = getRangeFilters(games, params, change)
  const query = params.get('q')
  const search = query
    ? { label: '«' + query + '»', remove: () => change((next) => next.delete('q')) }
    : undefined
  const selected = params.getAll('category')
  const categoryName =
    selected.length === 1
      ? categories.find((category) => category.slug === selected[0])?.name
      : undefined

  return {
    params,
    groups,
    ranges,
    query,
    categoryName,
    chips: getFilterChips(groups, ranges, search),
    sort: params.get('sort') || 'price',
    setSort: (sort: string) => change((next) => next.set('sort', sort)),
    clear: () => update({}, { replace: true }),
  }
}
