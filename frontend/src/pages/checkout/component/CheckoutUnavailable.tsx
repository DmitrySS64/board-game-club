import { Link } from 'react-router-dom'
import { Button, Card } from '@/shared/ui'

export function CheckoutUnavailable({ empty }: { empty: boolean }) {
  return (
    <Card className="space-y-4">
      <h2>{empty ? 'В корзине пока пусто' : 'Некоторые игры в корзине недоступны'}</h2>
      <Button asChild>
        {empty ? <Link to="/catalog">Открыть каталог</Link> : <Link to="/cart">Проверить корзину</Link>}
      </Button>
    </Card>
  )
}
