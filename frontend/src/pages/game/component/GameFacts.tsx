import type { Product } from '@/entities/shop'
import { languageName, plural } from '@/shared/lib'
import { rangeText } from '@/widgets/game'

export function GameFacts({ game }: { game: Product }) {
  const facts = [
    ['Количество игроков', rangeText(game.minPlayers, game.maxPlayers)],
    ['Время партии', rangeText(game.minDurationMinutes, game.maxDurationMinutes) + ' мин'],
    ['Возраст', 'от ' + game.minAge + ' ' + plural(game.minAge, ['года', 'лет', 'лет'])],
    ['Производитель', game.manufacturer],
    ['Язык игры', languageName(game.language)],
  ]

  return (
    <dl className="space-y-2.5 text-[15px]">
      {facts.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-4">
          <dt className="shrink-0 text-slate-600">{name}</dt>
          <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
