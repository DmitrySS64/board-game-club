import { useQuery } from '@tanstack/react-query'
import { productQueries, categoryQueries } from '@/entities/shop/api'
import { Card, Failure, Loading } from '@/shared/ui'
import { FeaturedGame } from './FeaturedGame'
import { HomeCategories } from './HomeCategories'
import { PopularGames } from './PopularGames'

export function HomePage() {
  const { data: games = [], error, isPending, refetch } = useQuery(productQueries.list())
  const categories = useQuery(categoryQueries.list())
  const featuredGame = games.find((game) => game.id === 'ticket-to-ride-europe') || games[0]

  if (isPending) return <Loading />
  if (error) return <Failure error={error} retry={refetch} />
  if (!featuredGame) return <Card>В каталоге пока нет игр.</Card>
  return (
    <div className="space-y-8 py-1">
      <FeaturedGame game={featuredGame} />
      <HomeCategories categories={categories.data ?? []} />
      <PopularGames games={games} />
    </div>
  )
}
