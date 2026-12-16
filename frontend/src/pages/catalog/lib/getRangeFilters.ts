import type { Product } from '@/entities/shop'
import type { ChangeParams, RangeFilter } from '../model/filters'

export function getRangeFilters(
  games: Product[],
  params: URLSearchParams,
  change: ChangeParams,
): RangeFilter[] {
  const ranges = [
    {
      key: 'price',
      label: 'Цена, ₽',
      unit: '₽',
      step: 10,
      max: Math.ceil(Math.max(5000, ...games.map((game) => game.priceRub)) / 100) * 100,
    },
    {
      key: 'duration',
      label: 'Время партии',
      unit: 'мин',
      step: 1,
      max: Math.max(120, ...games.map((game) => game.maxDurationMinutes)),
    },
  ]

  return ranges.map((range) => {
    const { key, max, unit } = range
    const minKey = key + 'Min'
    const maxKey = key + 'Max'
    const bounds = [Number(params.get(minKey) ?? 0), Number(params.get(maxKey) ?? max)]
    const active = params.has(minKey) || params.has(maxKey)

    const onChange = ([from, to]: number[]) =>
      change((next) => {
        if (from) next.set(minKey, String(from))
        else next.delete(minKey)
        if (to !== max) next.set(maxKey, String(to))
        else next.delete(maxKey)
      })

    return {
      ...range,
      value: bounds.map((n) => (Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : 0)),
      onChange,
      chip: active
        ? { label: bounds.join('–') + ' ' + unit, remove: () => onChange([0, max]) }
        : undefined,
    }
  })
}
