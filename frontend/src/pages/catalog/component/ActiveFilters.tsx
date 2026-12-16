import { X } from 'lucide-react'
import { Badge } from '@/shared/ui'
import type { FilterChip } from '../model/filters'

export function ActiveFilters({ chips }: { chips: FilterChip[] }) {
  if (!chips.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map(({ label, remove }, i) => (
        <button
          key={i}
          onClick={remove}
          className="max-w-full rounded-md text-left"
          aria-label={'Убрать ' + label}
        >
          <Badge variant="info" className="max-w-full break-all hover:bg-blue-100">
            {label}
            <X size={14} />
          </Badge>
        </button>
      ))}
    </div>
  )
}
