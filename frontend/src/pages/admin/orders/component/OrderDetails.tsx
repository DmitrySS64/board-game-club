import type { Order } from '@/entities/shop'
import { money, paymentLabels } from '@/shared/lib'
import { orderNumber } from '../../common/lib/orderNumber'

export function OrderDetails({ order }: { order: Order }) {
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
