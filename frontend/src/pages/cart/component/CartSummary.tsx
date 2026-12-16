import { Link } from 'react-router-dom'
import { money } from '@/shared/lib'
import { Button, Card } from '@/shared/ui'

type CartSummaryProps = {
  count: number
  totalRub: number
  unavailable: boolean
  signedIn: boolean
}

export function CartSummary({ count, totalRub, unavailable, signedIn }: CartSummaryProps) {
  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-semibold">Итого</h2>
      <p className="flex items-center justify-between border-b border-slate-200 pb-4" aria-live="polite">
        <span className="text-sm text-slate-600">Товары · {count} шт.</span>
        <strong className="text-xl tabular-nums">{money(totalRub)}</strong>
      </p>
      {unavailable ? (
        <>
          <p role="alert" className="text-sm text-red-700">
            Уберите недоступные игры, чтобы продолжить.
          </p>
          <Button className="w-full" disabled>
            Перейти к оформлению
          </Button>
        </>
      ) : (
        <Button asChild className="w-full">
          <Link to="/checkout">Перейти к оформлению</Link>
        </Button>
      )}
      {!signedIn && (
        <p className="text-center text-sm text-slate-600">
          <Link to="/login?returnTo=%2Fcheckout" className="font-semibold text-blue-700 hover:underline">
            Войти
          </Link>{' '}
          для автозаполнения
        </p>
      )}
    </Card>
  )
}
