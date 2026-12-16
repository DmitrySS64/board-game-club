import { Card, Range } from '@/shared/ui'
import type { FilterGroup, RangeFilter } from '../model/filters'
import { FilterCheckboxes } from './FilterCheckboxes'

type CatalogFiltersProps = {
  groups: FilterGroup[]
  ranges: RangeFilter[]
  onClear: () => void
}

export function CatalogFilters({ groups, ranges, onClear }: CatalogFiltersProps) {
  const [category, ...rest] = groups
  return (
    <Card className="space-y-4 p-5 [&>*+*]:border-t [&>*+*]:border-slate-200 [&>*+*]:pt-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg">Фильтры</h2>
        <button className="link text-[13px]" onClick={onClear}>
          Сбросить
        </button>
      </div>
      <div>
        <FilterCheckboxes group={category} />
      </div>
      {ranges.map(({ key, label, unit, max, step, value, onChange }) => (
        <Range
          key={key}
          label={label}
          unit={unit}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
        />
      ))}
      {rest.map((group) => (
        <div key={group.key}>
          <FilterCheckboxes group={group} />
        </div>
      ))}
    </Card>
  )
}
