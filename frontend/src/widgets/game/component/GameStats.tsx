import { Clock, UsersRound } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { plural } from '@/shared/lib'
import { cn } from '@/shared/ui'
import { rangeText } from '../lib/rangeText'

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
