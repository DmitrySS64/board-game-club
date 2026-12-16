import { Fragment, useState } from 'react'
import type { Order, AuditEvent } from '@/entities/shop'
import { money, paymentLabels } from '@/shared/lib'
import { Button } from '@/shared/ui'
import { DataTable, PageTitle, useAdminList } from './common'

const zone = 'Asia/Tomsk'
const date = new Intl.DateTimeFormat('ru-RU', { timeZone: zone, dateStyle: 'short' })
const time = new Intl.DateTimeFormat('ru-RU', { timeZone: zone, timeStyle: 'medium' })
const created = new Intl.DateTimeFormat('ru-RU', {
  timeZone: zone,
  dateStyle: 'medium',
  timeStyle: 'short',
})

const orderNumber = (id: string) => '№ ' + id.replace(/^o(?=\d)/, '')

function OrderDetails({ order }: { order: Order }) {
  return (
    <section id={`details-${order.id}`} className="space-y-4 py-2">
      <h2 className="text-lg font-semibold">Состав заказа {orderNumber(order.id)}</h2>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full [&_th]:px-5 [&_th]:py-3 [&_th]:font-medium">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th scope="col">Игра</th>
              <th scope="col">Цена за шт.</th>
              <th scope="col">Кол-во</th>
              <th scope="col">Сумма</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {order.items.map((item) => (
              <tr key={item.productId}>
                <td className="max-w-80 wrap-anywhere">{item.productName}</td>
                <td>{money(item.unitPriceRub)}</td>
                <td>{item.quantity}</td>
                <td>{money(item.lineTotalRub)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap justify-between gap-4 text-slate-600">
        {order.pickupAddress && <span>Самовывоз · {order.pickupAddress}</span>}
        {order.customer.phone && <span>{order.customer.phone}</span>}
        {order.paymentMethod && <span>Оплата · {paymentLabels[order.paymentMethod]}</span>}
      </div>
    </section>
  )
}

export function AdminOrdersPage() {
  const query = useAdminList<Order>('orders')
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <>
      <PageTitle>Заказы</PageTitle>
      <DataTable
        query={query}
        headings={['Номер', 'Создан', 'Покупатель', 'Позиций', 'Сумма', 'Детали']}
        emptyText="Заказов пока нет."
      >
        {query.data?.map((order) => {
          const open = expanded === order.id
          return (
            <Fragment key={order.id}>
              <tr>
                <td className="whitespace-nowrap">{orderNumber(order.id)}</td>
                <td className="whitespace-nowrap">{created.format(new Date(order.createdAt))}</td>
                <td className="max-w-72 wrap-anywhere">
                  {order.customer.name} · {order.customer.email}
                </td>
                <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)} шт.</td>
                <td className="whitespace-nowrap">{money(order.totalRub)}</td>
                <td className="w-40">
                  <Button
                    variant={open ? 'soft' : 'secondary'}
                    aria-expanded={open}
                    aria-controls={open ? `details-${order.id}` : undefined}
                    onClick={() => setExpanded(open ? null : order.id)}
                  >
                    {open ? 'Свернуть' : 'Посмотреть'}
                  </Button>
                </td>
              </tr>
              {open && (
                <tr className="bg-slate-50">
                  <td colSpan={6}>
                    <OrderDetails order={order} />
                  </td>
                </tr>
              )}
            </Fragment>
          )
        })}
      </DataTable>
    </>
  )
}

function describe(event: AuditEvent) {
  if (event.action === 'order_created') {
    return event.orderId ? 'Оформлен заказ ' + orderNumber(event.orderId) : 'Оформлен заказ'
  }
  const game = event.productName ? '«' + event.productName + '»' : event.productId
  return game ? 'В корзину добавлена игра ' + game : 'Игра добавлена в корзину'
}

export function AdminAuditPage() {
  const query = useAdminList<AuditEvent>('audit')
  return (
    <>
      <div className="flex items-center justify-between">
        <PageTitle>Журнал действий</PageTitle>
        <span className="text-sm text-slate-600">Томское время</span>
      </div>
      <DataTable query={query} headings={['Дата', 'Время', 'Действие']} emptyText="Записей пока нет.">
        {query.data?.map((event) => {
          const timestamp = new Date(event.occurredAt)
          return (
            <tr key={event.id}>
              <td className="w-44">{date.format(timestamp)}</td>
              <td className="w-44">{time.format(timestamp)}</td>
              <td className="wrap-anywhere">{describe(event)}</td>
            </tr>
          )
        })}
      </DataTable>
    </>
  )
}
