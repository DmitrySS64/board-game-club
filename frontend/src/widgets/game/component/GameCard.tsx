import { useQuery } from '@tanstack/react-query'
import { categoryQueries } from '@/entities/shop/api'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { type Product } from '@/entities/shop'
import { AddToCart } from '@/features/add-to-cart'
import { money } from '@/shared/lib'
import { Card, cn } from '@/shared/ui'
import { Cover } from './Cover'
import { GameStats } from './GameStats'

export function GameCard({
  game,
  horizontal = false,
  action,
}: {
  game: Product
  horizontal?: boolean
  action?: ReactNode
}) {
  const { data: categories } = useQuery(categoryQueries.list())
  const category = categories?.find((c) => c.id === game.categoryId)
  const link = '/games/' + game.id
  return (
    <Card
      className={cn(
        'group flex min-w-0 flex-col gap-3 p-4 transition-shadow hover:shadow-sm',
        horizontal && 'flex-row items-center gap-6 p-5',
      )}
    >
      <Link
        to={link}
        className={cn('block overflow-hidden rounded-lg', horizontal && 'w-[37%] shrink-0')}
        tabIndex={-1}
        aria-hidden="true"
      >
        <Cover
          src={game.imageUrl}
          alt={game.name}
          className={cn(
            'h-[198px] motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]',
            horizontal && 'h-[222px]',
          )}
        />
      </Link>
      <div className="flex min-w-0 grow flex-col gap-3">
        <div className="flex items-center justify-between text-[13px] text-slate-600">
          {category ? (
            <Link to={'/catalog?category=' + category.slug} className="hover:text-blue-700">
              {category.name}
            </Link>
          ) : (
            <span>Настольные игры</span>
          )}
          {horizontal && <span className="font-semibold text-emerald-700">В наличии</span>}
        </div>
        <h3
          className={cn(
            'font-semibold break-words leading-tight',
            horizontal ? 'text-[21px] font-bold' : '-mt-1.5 text-lg',
          )}
        >
          <Link className="hover:text-blue-700" to={link}>
            {game.name}
          </Link>
        </h3>
        <GameStats game={game} className={horizontal ? 'text-sm' : ''} />
        {horizontal && (
          <p className="line-clamp-2 leading-[21px] break-words text-slate-600">
            {game.description.split('\n')[0]}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
          <strong className="text-[22px]">{money(game.priceRub)}</strong>
          {action ?? <AddToCart productId={game.id} />}
        </div>
      </div>
    </Card>
  )
}
