import type { CartItem } from '@/entities/shop'
import type { CheckoutFields } from '../schema/checkoutSchema'

let submitted: { fingerprint: string; requestId: string } | undefined

export function resetOrderRequest() {
  submitted = undefined
}

export function orderRequest(fields: CheckoutFields, city: string, items: CartItem[], owner?: string) {
  const { name, email, phone, storeId, paymentMethod } = fields
  const body = {
    customer: { name, email, phone: phone || undefined },
    city,
    storeId,
    paymentMethod,
    items,
  }
  const fingerprint = JSON.stringify([owner, body])
  // Если ответ потерялся, повтор той же заявки не должен создать второй заказ.
  if (submitted?.fingerprint !== fingerprint) {
    const requestId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
      n.toString(16).padStart(2, '0'),
    ).join('')
    submitted = { fingerprint, requestId }
  }
  return { ...body, requestId: submitted.requestId }
}
