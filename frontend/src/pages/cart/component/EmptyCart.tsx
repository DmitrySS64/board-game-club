import { Link } from 'react-router-dom'
import { Button, Card } from '@/shared/ui'

export function EmptyCart() {
  return (
    <Card className="space-y-3 p-10">
      <h2 className="text-xl font-semibold">В корзине пока пусто</h2>
      <p className="text-slate-600">Выберите игру в каталоге, чтобы оформить заказ.</p>
      <Button asChild>
        <Link to="/catalog">Открыть каталог</Link>
      </Button>
    </Card>
  )
}
