import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Clock, UsersRound, Dices } from 'lucide-react'
import { useCategories, type Product } from '@/entities/shop'
import { AddToCart } from '@/features/add-to-cart'
import { money, plural } from '@/shared/lib'
import { Card, cn } from '@/shared/ui'

export function Cover({
  src,
  alt,
  className,
}: {
  src?: string | null
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState('')
  const style = cn('block w-full rounded-lg bg-slate-100 object-cover', className)
  return src && failed !== src ? (
    <img src={src} alt={alt} onError={() => setFailed(src)} className={style} />
  ) : (
    <div role="img" aria-label={alt} className={cn(style, 'grid place-items-center text-slate-400')}>
      <Dices size={52} />
    </div>
  )
}
export const rangeText = (low: number, high: number) => (low === high ? String(low) : low + '–' + high)
export function GameStats({ game, className }: { game: Product; className?: string }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-4 text-[13px] font-medium text-slate-600',
        className,
      )}
    >
      <span className="flex items-center gap-1.5">
        <UsersRound size={16} />
        {rangeText(game.minPlayers, game.maxPlayers)}{' '}
        {plural(game.maxPlayers, ['игрок', 'игрока', 'игроков'])}
      </span>
      <span className="flex items-center gap-1.5">
        <Clock size={16} />
        {rangeText(game.minDurationMinutes, game.maxDurationMinutes)} мин
      </span>
      <span>{game.minAge}+</span>
    </div>
  )
}
export function GameCard({
  game,
  horizontal = false,
  action,
}: {
  game: Product
  horizontal?: boolean
  action?: ReactNode
}) {
  const { data: categories } = useCategories()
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
