import { api } from '@/shared/api'
import type { CartItem } from '../../types'
import { shopStore } from '../state'
import { saveCart } from './cartStorage'
import { withQuantity } from './withQuantity'

function updateCart(cart: CartItem[]) {
  saveCart(cart, shopStore.state.user)
  shopStore.setState((s) => ({ ...s, cart }))
}

export function setQuantity(productId: string, quantity: number) {
  const old = shopStore.state.cart.find((i) => i.productId === productId)?.quantity ?? 0
  updateCart(withQuantity(shopStore.state.cart, productId, quantity))
  if (quantity > old && old < 99)
    void api('/events', {
      method: 'POST',
      body: JSON.stringify({ action: 'cart_item_added', productId }),
    }).catch(() => console.warn('Событие корзины не записано'))
}

export function clearCart() {
  updateCart([])
}
