import { Minus, Plus } from 'lucide-react'
import { shop, type CartItem } from '@/entities/shop'
import { Button } from '@/shared/ui'

type QuantityControlProps = CartItem & { name: string }

export function QuantityControl({ productId, quantity, name }: QuantityControlProps) {
  return (
    <div className="flex items-center" role="group" aria-label={'Количество · ' + name}>
      <Button
        variant="secondary"
        size="icon"
        aria-label={'Уменьшить количество · ' + name}
        disabled={quantity <= 1}
        onClick={() => shop.setQuantity(productId, quantity - 1)}
      >
        <Minus size={16} />
      </Button>
      <span className="w-10 text-center tabular-nums">{quantity}</span>
      <Button
        variant="secondary"
        size="icon"
        aria-label={'Увеличить количество · ' + name}
        disabled={quantity >= 99}
        onClick={() => shop.setQuantity(productId, quantity + 1)}
      >
        <Plus size={16} />
      </Button>
    </div>
  )
}
