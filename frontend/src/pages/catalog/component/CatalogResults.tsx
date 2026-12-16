import type { UseQueryResult } from '@tanstack/react-query'
import type { Product } from '@/entities/shop'
import { Failure, Loading } from '@/shared/ui'
import { GameCard } from '@/widgets/game'
import type { FilterChip } from '../model/filters'
import { ActiveFilters } from './ActiveFilters'
import { EmptyResults } from './EmptyResults'

type CatalogResultsProps = {
  results: UseQueryResult<Product[]>
  games: Product[]
  alternatives?: Product[]
  chips: FilterChip[]
  onClear: () => void
}

export function CatalogResults({ results, games, alternatives, chips, onClear }: CatalogResultsProps) {
  return (
    <section aria-label="Игры" aria-busy={results.isFetching} className="space-y-4">
      <ActiveFilters chips={chips} />
      {results.isPending ? (
        <Loading />
      ) : results.error ? (
        <Failure error={results.error} retry={results.refetch} />
      ) : games.length ? (
        games.map((game) => <GameCard key={game.id} game={game} horizontal />)
      ) : (
        <EmptyResults chips={chips} onClear={onClear} alternatives={alternatives} />
      )}
    </section>
  )
}
