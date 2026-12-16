import type { Order } from '@/entities/shop'
import { money } from '@/shared/lib'
import { Button } from '@/shared/ui'
import { orderCreatedAt } from '../../common/const/dateFormats'
import { orderNumber } from '../../common/lib/orderNumber'
import { OrderDetails } from './OrderDetails'

type OrderRowProps = {
  order: Order
  open: boolean
  onToggle: () => void
}

export function OrderRow({ order, open, onToggle }: OrderRowProps) {
  return (
    <>
      <tr>
        <td className="whitespace-nowrap">{orderNumber(order.id)}</td>
        <td className="whitespace-nowrap">{orderCreatedAt.format(new Date(order.createdAt))}</td>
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
            onClick={onToggle}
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
    </>
  )
}
