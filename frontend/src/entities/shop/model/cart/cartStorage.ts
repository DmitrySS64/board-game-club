import { z } from 'zod'
import type { CartItem, User } from '../../types'

const cartSchema = z.array(
  z.object({ productId: z.string(), quantity: z.number().int().min(1).max(99) }),
)
const cartKey = (user: User | null) => 'club.cart.' + (user?.role === 'customer' ? user.id : 'guest')
export function readCart(user: User | null): CartItem[] {
  try {
    return cartSchema.parse(JSON.parse(localStorage.getItem(cartKey(user)) || '[]'))
  } catch {
    return []
  }
}
export function saveCart(cart: CartItem[], user: User | null) {
  localStorage.setItem(cartKey(user), JSON.stringify(cart))
}
