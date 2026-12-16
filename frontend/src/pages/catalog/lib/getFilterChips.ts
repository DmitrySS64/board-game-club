import { plural } from '@/shared/lib'
import type { FilterChip, FilterGroup, RangeFilter } from '../model/filters'

export function getFilterChips(groups: FilterGroup[], ranges: RangeFilter[], search?: FilterChip) {
  const chips: FilterChip[] = search ? [search] : []

  for (const group of groups) {
    for (const id of group.selected) {
      let label = group.values.find((option) => option.id === id)?.label ?? id
      if (group.key === 'players') label += ' ' + plural(Number(id), ['игрок', 'игрока', 'игроков'])
      chips.push({ label, remove: () => group.toggle(id) })
    }
  }
  for (const range of ranges) {
    if (range.chip) chips.push(range.chip)
  }
  return chips
}
