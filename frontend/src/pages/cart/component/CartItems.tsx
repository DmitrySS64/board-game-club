import { Link } from 'react-router-dom'
import type { CartLine } from '@/entities/shop'
import { Button, Card } from '@/shared/ui'
import type { RemovedItem } from '../model/RemovedItem'
import { CartRow } from './CartRow'

type CartItemsProps = {
  count: number
  lines: CartLine[]
  onRemove: (item: RemovedItem) => void
}

export function CartItems({ count, lines, onRemove }: CartItemsProps) {
  return (
    <Card className="divide-y divide-slate-200">
      <h2 className="pb-4 text-xl font-semibold">Товары · {count} шт.</h2>
      <ul className="divide-y divide-slate-200">
        {lines.map((line) => (
          <CartRow key={line.productId} line={line} onRemove={onRemove} />
        ))}
      </ul>
      <div className="pt-4">
        <Button variant="secondary" asChild>
          <Link to="/catalog">Продолжить покупки</Link>
        </Button>
      </div>
    </Card>
  )
}
