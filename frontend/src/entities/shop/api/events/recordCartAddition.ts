import { api } from '@/shared/api'

export function recordCartAddition(productId: string) {
  return api('/events', {
    method: 'POST',
    body: JSON.stringify({ action: 'cart_item_added', productId }),
  })
}
