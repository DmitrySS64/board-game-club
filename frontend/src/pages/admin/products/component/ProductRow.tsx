import { Trash2 } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { money } from '@/shared/lib'
import { Badge, Button } from '@/shared/ui'

type ProductRowProps = {
  product: Product
  isPending: boolean
  onToggleStatus: (product: Product) => void
  onDelete: (product: Product) => void
}

export function ProductRow({ product, isPending, onToggleStatus, onDelete }: ProductRowProps) {
  const published = product.status === 'published'
  return (
    <tr>
      <td className="text-slate-500">{product.id}</td>
      <td className="max-w-80 font-semibold wrap-anywhere">{product.name}</td>
      <td className="whitespace-nowrap">{money(product.priceRub)}</td>
      <td>
        <Badge variant={published ? 'success' : 'muted'}>{published ? 'Опубликован' : 'Скрыт'}</Badge>
      </td>
      <td className="w-72">
        <div className="flex items-center gap-6">
          <Button variant="secondary" disabled={isPending} onClick={() => onToggleStatus(product)}>
            {published ? 'Скрыть' : 'Показать'}
          </Button>
          <Button
            variant="ghost"
            disabled={isPending}
            className="hover:text-red-700"
            onClick={() => onDelete(product)}
          >
            <Trash2 size={16} aria-hidden /> Удалить
          </Button>
        </div>
      </td>
    </tr>
  )
}
