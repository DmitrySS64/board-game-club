import { Search } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { Button, Card } from '@/shared/ui'
import { GameCard } from '@/widgets/game'
import type { FilterChip } from '../model/filters'

type EmptyResultsProps = {
  chips: FilterChip[]
  onClear: () => void
  alternatives?: Product[]
}

export function EmptyResults({ chips, onClear, alternatives }: EmptyResultsProps) {
  const lastFilter = chips.length > 1 ? chips.at(-1) : undefined
  return (
    <>
      <Card className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-blue-50 text-blue-700">
          <Search size={27} />
        </div>
        <h2>Подходящих игр нет</h2>
        <p className="text-base text-slate-600">Попробуйте изменить запрос или снять одно из условий.</p>
        <div className="flex gap-3">
          {lastFilter && <Button onClick={lastFilter.remove}>Убрать «{lastFilter.label}»</Button>}
          <Button variant="secondary" onClick={onClear}>
            Сбросить все фильтры
          </Button>
        </div>
      </Card>
      {!!alternatives?.length && (
        <>
          <h3 className="pt-3">В других категориях</h3>
          {alternatives.slice(0, 3).map((game) => (
            <GameCard key={game.id} game={game} horizontal />
          ))}
        </>
      )}
    </>
  )
}
