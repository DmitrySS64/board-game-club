import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import type { CartLine } from '@/entities/shop'
import { money } from '@/shared/lib'
import { Button } from '@/shared/ui'
import { ProductThumbnail } from '@/widgets/game'
import type { RemovedItem } from '../model/RemovedItem'
import { QuantityControl } from './QuantityControl'

type CartRowProps = {
  line: CartLine
  onRemove: (item: RemovedItem) => void
}

export function CartRow({ line, onRemove }: CartRowProps) {
  const { productId, quantity, product, lineTotalRub } = line
  const name = product?.name ?? 'Игра ' + productId
  return (
    <li className="flex items-center gap-5 py-5">
      <div className="min-w-0 flex-1">
        {product ? (
          <Link className="flex items-center gap-3 hover:text-blue-700" to={'/games/' + productId}>
            <ProductThumbnail game={product} />
            <span>
              <span className="block font-semibold [overflow-wrap:anywhere]">{name}</span>
              <span className="text-sm text-slate-600">{money(product.priceRub)} за шт.</span>
            </span>
          </Link>
        ) : (
          <p className="text-sm font-medium text-red-700">
            {name} недоступна · {quantity} шт.
          </p>
        )}
      </div>
      {product && (
        <>
          <QuantityControl productId={productId} quantity={quantity} name={name} />
          <strong className="min-w-24 text-right font-semibold tabular-nums">
            {money(lineTotalRub)}
          </strong>
        </>
      )}
      <Button
        size="icon"
        variant="ghost"
        aria-label={'Убрать из корзины · ' + name}
        title="Убрать из корзины"
        className="text-slate-500 hover:bg-red-50 hover:text-red-700"
        onClick={() => onRemove({ productId, quantity, name })}
      >
        <Trash2 size={18} />
      </Button>
    </li>
  )
}
