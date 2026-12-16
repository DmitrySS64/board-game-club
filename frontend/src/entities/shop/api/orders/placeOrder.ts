import { api } from '@/shared/api'
import type { CartItem, Order, PaymentMethod } from '../../types'

type OrderInput = {
  requestId: string
  customer: Order['customer']
  city: string
  storeId: string
  paymentMethod: PaymentMethod
  items: CartItem[]
}

export function placeOrder(order: OrderInput) {
  return api<Order>('/orders', { method: 'POST', body: JSON.stringify(order) })
}
