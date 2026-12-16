import type { AuditEvent } from '@/entities/shop'
import { orderNumber } from '../../common/lib/orderNumber'

export function describeAuditEvent(event: AuditEvent) {
  if (event.action === 'order_created') {
    return event.orderId ? 'Оформлен заказ ' + orderNumber(event.orderId) : 'Оформлен заказ'
  }
  const game = event.productName ? '«' + event.productName + '»' : event.productId
  return game ? 'В корзину добавлена игра ' + game : 'Игра добавлена в корзину'
}
