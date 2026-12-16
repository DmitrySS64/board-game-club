import { RotateCcw } from 'lucide-react'
import { Button } from '@/shared/ui'
import type { RemovedItem } from '../model/RemovedItem'

type RemovedItemsProps = {
  items: RemovedItem[]
  onRestore: (item: RemovedItem) => void
}

export function RemovedItems({ items, onRestore }: RemovedItemsProps) {
  return (
    <div aria-live="polite" className="space-y-2 empty:hidden">
      {items.map((item) => (
        <div
          key={item.productId}
          className="flex items-center justify-between gap-4 rounded-lg bg-blue-50 px-4 py-2 text-sm"
        >
          <span>
            «{item.name}» убрали из корзины · {item.quantity} шт.
          </span>
          <Button variant="ghost" size="sm" onClick={() => onRestore(item)}>
            <RotateCcw size={16} /> Вернуть
          </Button>
        </div>
      ))}
    </div>
  )
}
