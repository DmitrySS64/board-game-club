import { Search } from 'lucide-react'
import { Button, Input, Select } from '@/shared/ui'

type ProductFiltersProps = {
  search: string
  filter: string
  onSearchChange: (value: string) => void
  onFilterChange: (value: string) => void
}

export function ProductFilters({ search, filter, onSearchChange, onFilterChange }: ProductFiltersProps) {
  return (
    <div className="flex gap-3">
      <div className="relative w-88">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
          size={18}
          aria-hidden
        />
        <Input
          className="pl-10"
          type="search"
          aria-label="Поиск по названию"
          placeholder="Поиск по названию"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <Select
        className="w-56"
        aria-label="Статус товара"
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
      >
        <option value="all">Все статусы</option>
        <option value="published">Опубликованные</option>
        <option value="hidden">Скрытые</option>
      </Select>
      {(search || filter !== 'all') && (
        <Button
          variant="ghost"
          onClick={() => {
            onSearchChange('')
            onFilterChange('all')
          }}
        >
          Сбросить фильтры
        </Button>
      )}
    </div>
  )
}
