import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { money } from '@/shared/lib'
import { Button } from '@/shared/ui'
import { Cover, GameStats } from '@/widgets/game'

export function FeaturedGame({ game }: { game: Product }) {
  return (
    <section className="grid min-h-[368px] grid-cols-[49%_51%] overflow-hidden rounded-2xl bg-slate-900 text-white">
      <div className="flex flex-col items-start justify-center gap-4 px-10 py-8">
        <p className="flex items-center gap-2.5 text-[13px] font-bold text-blue-200">
          <span className="h-0.5 w-6 bg-blue-200" />
          ИГРА НЕДЕЛИ
        </p>
        <h1 className="text-[clamp(34px,3.3vw,40px)] leading-tight font-bold tracking-tight break-words max-w-full">
          {game.name}
        </h1>
        <p className="max-w-md text-base leading-[25px] text-slate-200 line-clamp-3 break-words">
          {game.description.split('\n')[0]}
        </p>
        <GameStats game={game} className="gap-6 text-sm text-white [&_svg]:text-blue-200" />
        <div className="mt-1 flex items-center gap-5">
          <Button asChild variant="secondary" size="lg" className="gap-3 text-[15px]">
            <Link to={'/games/' + game.id}>
              Смотреть игру <ArrowRight size={18} />
            </Link>
          </Button>
          <strong className="text-[22px]">{money(game.priceRub)}</strong>
        </div>
      </div>
      <div className="relative bg-white">
        <Cover
          src={game.photos[1]?.url ?? game.imageUrl}
          alt={game.photos[1]?.alt ?? game.name}
          className="absolute inset-0 h-full rounded-none p-5"
        />
      </div>
    </section>
  )
}
