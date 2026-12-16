import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { shop, useShop } from '@/entities/shop'
import { Button } from '@/shared/ui'

export function AddToCart({ productId, large = false }: { productId: string; large?: boolean }) {
  const { cart } = useShop()
  const quantity = cart.find((i) => i.productId === productId)?.quantity
  const size = large ? 'lg' : 'md'
  const className = large ? 'min-w-48' : undefined
  return quantity ? (
    <Button asChild variant="soft" size={size} className={className}>
      <Link to="/cart">В корзине · {quantity}</Link>
    </Button>
  ) : (
    <Button size={size} className={className} onClick={() => shop.setQuantity(productId, 1)}>
      {large && <ShoppingCart size={19} />}В корзину
    </Button>
  )
}
