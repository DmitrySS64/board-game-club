import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import { Router } from 'express'
import type { Auth } from './auth.ts'
import { publishedProduct } from './catalog.ts'
import { ApiError } from './errors.ts'
import { newEvent, newOrder } from './model.ts'
import type { Order } from './model.ts'
import type { Storage } from './storage.ts'

// При повторе запроса восстанавливаем событие, даже если процесс остановился
// после записи заказа и до обновления журнала.
function recordOrder(storage: Storage, order: Order) {
  const events = storage.audit.all()
  const id = 'order-' + order.id
  if (events.some(event => event.id === id)) return
  storage.audit.save([
    { id, action: 'order_created', occurredAt: order.createdAt, orderId: order.id },
    ...events,
  ])
}

export function createOrders(storage: Storage, auth: Auth) {
  const router = Router()
  router.post('/events', (req, res) => {
    const input = newEvent.parse(req.body)
    const product = publishedProduct(storage, input.productId)
    const event = {
      ...input, id: randomUUID(), productName: product.name, occurredAt: new Date().toISOString(),
    }
    storage.audit.prepend(event)
    res.status(201).json(event)
  })

  router.post('/orders', (req, res) => {
    const user = req.get('authorization') ? auth.currentUser(req) : undefined
    const input = newOrder.parse(req.body)
    const orders = storage.orders.all()
    const previous = orders.find(o => o.requestId === input.requestId)
    if (previous) {
      // Сравниваем только поля запроса, без цен и контактов из других источников.
      if (previous.userId !== user?.id || !isDeepStrictEqual(input, newOrder.parse(previous))) {
        throw new ApiError(409, 'Под этим номером заявки уже оформлен другой заказ')
      }
      recordOrder(storage, previous)
      res.json(previous)
      return
    }

    let pickupAddress: string | undefined
    if (input.storeId) {
      const store = storage.stores.all().find(s => s.id === input.storeId && s.address.city === input.city)
      if (!store) {
        throw new ApiError(400, 'Выберите магазин в указанном городе', { storeId: 'Неверный магазин' })
      }
      const { city, street, building } = store.address
      pickupAddress = [city, street, building].join(', ')
    }

    const products = storage.products.all()
    const items = input.items.map(({ productId, quantity }) => {
      const product = products.find(p => p.id === productId && p.status === 'published')
      if (!product) throw new ApiError(409, 'Игра недоступна. Проверьте состав корзины.')
      return {
        productId, productName: product.name, quantity,
        unitPriceRub: product.priceRub, lineTotalRub: product.priceRub * quantity,
      }
    })
    const order: Order = {
      ...input,
      id: 'o' + (204 + orders.length),
      createdAt: new Date().toISOString(),
      userId: user?.id,
      pickupAddress,
      items,
      totalRub: items.reduce((sum, item) => sum + item.lineTotalRub, 0),
    }
    storage.orders.save([order, ...orders])
    recordOrder(storage, order)
    res.status(201).json(order)
  })

  router.get('/admin/orders', (_req, res) => {
    res.json({ items: storage.orders.all() })
  })
  router.get('/admin/audit', (_req, res) => {
    res.json({ items: storage.audit.all() })
  })
  return router
}
