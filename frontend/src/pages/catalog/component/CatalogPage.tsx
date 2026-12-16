import { useQuery } from '@tanstack/react-query'
import { productQueries, categoryQueries } from '@/entities/shop/api'
import { Failure, Loading } from '@/shared/ui'
import { useCatalogFilters } from '../hook/useCatalogFilters'
import { useCatalogResults } from '../hook/useCatalogResults'
import { sortGames } from '../lib/sortGames'
import { CatalogFilters } from './CatalogFilters'
import { CatalogHeader } from './CatalogHeader'
import { CatalogResults } from './CatalogResults'

export function CatalogPage() {
  const products = useQuery(productQueries.list())
  const categories = useQuery(categoryQueries.list())
  const filters = useCatalogFilters(products.data ?? [], categories.data ?? [])
  const { results, alternatives } = useCatalogResults(filters.params)
  const games = sortGames(results.data ?? [], filters.sort)

  if (products.isPending || categories.isPending) return <Loading />
  const error = products.error || categories.error
  if (error)
    return (
      <Failure
        error={error}
        retry={() => {
          void products.refetch()
          void categories.refetch()
        }}
      />
    )

  return (
    <div className="space-y-5">
      <CatalogHeader
        query={filters.query}
        categoryName={filters.categoryName}
        count={games.length}
        sort={filters.sort}
        onSort={filters.setSort}
      />
      <div className="grid grid-cols-[276px_minmax(0,1fr)] items-start gap-6">
        <CatalogFilters groups={filters.groups} ranges={filters.ranges} onClear={filters.clear} />
        <CatalogResults
          results={results}
          games={games}
          alternatives={alternatives}
          chips={filters.chips}
          onClear={filters.clear}
        />
      </div>
    </div>
  )
}
