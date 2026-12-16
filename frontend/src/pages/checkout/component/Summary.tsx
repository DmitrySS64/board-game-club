import { Link } from 'react-router-dom'
import { useFormContext } from 'react-hook-form'
import type { CartLine, Store } from '@/entities/shop'
import { address, money, paymentLabels } from '@/shared/lib'
import { Button, Card } from '@/shared/ui'
import type { CheckoutFields } from '../model'
import { SummaryItem } from './SummaryItem'

type SummaryProps = {
  lines: CartLine[]
  totalRub: number
  store?: Store
}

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
        {lines.map((line) => (
          <SummaryItem key={line.productId} line={line} />
        ))}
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
