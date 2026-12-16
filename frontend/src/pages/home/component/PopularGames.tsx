import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { GameCard } from '@/widgets/game'

export function PopularGames({ games }: { games: Product[] }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2>Популярные игры</h2>
        <Link to="/catalog" className="link flex items-center gap-2">
          Все игры <ArrowRight size={18} />
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {games.slice(0, 3).map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  )
}
