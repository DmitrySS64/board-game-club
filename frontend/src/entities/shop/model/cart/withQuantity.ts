import type { CartItem } from '../../types'

export function withQuantity(cart: CartItem[], productId: string, quantity: number) {
  if (quantity <= 0) return cart.filter((item) => item.productId !== productId)
  const updated = { productId, quantity: Math.min(99, quantity) }
  return cart.some((item) => item.productId === productId)
    ? cart.map((item) => (item.productId === productId ? updated : item))
    : [...cart, updated]
}
