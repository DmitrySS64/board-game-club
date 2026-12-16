import { Link } from 'react-router-dom'
import type { Order } from '@/entities/shop'
import { money, paymentLabels } from '@/shared/lib'
import { Badge, Button, Card } from '@/shared/ui'

export function Confirmation({ order }: { order: Order }) {
  return (
    <Card className="mx-auto my-12 max-w-[620px] space-y-4 p-7">
      <Badge variant="success">Заказ принят</Badge>
      <h1>Заказ № {order.id.replace(/^o/, '')} оформлен</h1>
      <p className="text-slate-600 [overflow-wrap:anywhere]">
        Учебный заказ сохранён. Почта для связи — {order.customer.email}.
      </p>
      <ul className="space-y-3 border-y border-slate-200 py-4">
        {order.items.map((item) => (
          <li key={item.productId} className="flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold [overflow-wrap:anywhere]">{item.productName}</p>
              <p className="mt-1 text-sm text-slate-600">
                {item.quantity} × {money(item.unitPriceRub)}
              </p>
            </div>
            <strong className="shrink-0">{money(item.lineTotalRub)}</strong>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-[auto_1fr] items-center gap-3 text-slate-600">
        <dt>Самовывоз</dt>
        <dd className="text-right font-semibold text-slate-900">{order.pickupAddress}</dd>
        <dt>Оплата</dt>
        <dd className="text-right font-semibold text-slate-900">
          {order.paymentMethod && paymentLabels[order.paymentMethod]}
        </dd>
        <dt>Итого</dt>
        <dd className="text-right text-lg font-bold text-slate-900">{money(order.totalRub)}</dd>
      </dl>
      <Button asChild>
        <Link to="/catalog">Вернуться в каталог</Link>
      </Button>
    </Card>
  )
}
