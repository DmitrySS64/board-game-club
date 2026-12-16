import type { CartItem } from '../../types'
import { withQuantity } from './withQuantity'

export function mergeCart(account: CartItem[], guest: CartItem[]) {
  return guest.reduce(
    (cart, item) =>
      withQuantity(
        cart,
        item.productId,
        Math.max(item.quantity, cart.find((row) => row.productId === item.productId)?.quantity ?? 0),
      ),
    account,
  )
}
