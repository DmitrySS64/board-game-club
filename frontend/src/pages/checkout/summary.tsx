import { PackageOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFormContext } from 'react-hook-form'
import type { Order, Store, useCartLines } from '@/entities/shop'
import { address, money, paymentLabels } from '@/shared/lib'
import { Badge, Button, Card } from '@/shared/ui'
import type { CheckoutFields } from './model'

type SummaryProps = Pick<ReturnType<typeof useCartLines>, 'lines' | 'totalRub'> & { store?: Store }

export function Summary({ lines, totalRub, store }: SummaryProps) {
  const {
    watch,
    formState: { isSubmitting, errors },
  } = useFormContext<CheckoutFields>()
  return (
    <Card className="sticky top-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Ваш заказ</h2>
        <Link className="link" to="/cart">
          В корзину
        </Link>
      </div>
      <ul className="max-h-72 space-y-4 overflow-auto">
        {lines.map(
          ({ productId, product, quantity, lineTotalRub }) =>
            product && (
              <li key={productId} className="flex items-center gap-3">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt=""
                    className="h-16 w-20 shrink-0 rounded-lg object-cover"
                  />
                ) : (
                  <span className="grid h-16 w-20 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500">
                    <PackageOpen aria-hidden />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold [overflow-wrap:anywhere]">{product.name}</p>
                  <p className="mt-1 flex justify-between gap-2">
                    <span className="text-slate-600">
                      {quantity} × {money(product.priceRub)}
                    </span>
                    <span className="font-semibold">{money(lineTotalRub)}</span>
                  </p>
                </div>
              </li>
            ),
        )}
      </ul>
      <dl className="space-y-3 border-y border-slate-200 py-5">
        <div>
          <dt className="mb-1 text-slate-600">Самовывоз</dt>
          <dd aria-live="polite" className="font-semibold">
            {store ? address(store) : <span className="text-amber-800">Выберите магазин</span>}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-slate-600">Оплата</dt>
          <dd className="font-semibold">{paymentLabels[watch('paymentMethod')]}</dd>
        </div>
      </dl>
      <p className="flex items-center justify-between gap-3">
        <span className="text-xl font-semibold">Итого</span>
        <strong className="text-2xl tabular-nums">{money(totalRub)}</strong>
      </p>
      <div className="space-y-2">
        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting || !store}>
          {isSubmitting ? 'Отправляем…' : 'Оформить заказ'}
        </Button>
        {!store && <p className="text-sm text-slate-600">Для продолжения выберите магазин.</p>}
        {errors.root && (
          <p className="error" role="alert">
            {errors.root.message}
          </p>
        )}
      </div>
    </Card>
  )
}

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
