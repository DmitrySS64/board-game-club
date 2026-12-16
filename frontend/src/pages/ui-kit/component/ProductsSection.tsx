import { useQuery } from '@tanstack/react-query'
import { productQueries } from '@/entities/shop/api'
import { useState } from 'react'
import { Badge, Button, Card, Failure, Loading } from '@/shared/ui'
import { GameCard, GameStats } from '@/widgets/game'

export function ProductsSection() {
  const [inCart, setInCart] = useState(false)
  const demoButton = (
    <Button
      variant={inCart ? 'soft' : 'primary'}
      aria-pressed={inCart}
      onClick={() => setInCart(!inCart)}
    >
      {inCart ? 'В корзине · 1' : 'В корзину'}
    </Button>
  )
  const { data: games = [], isPending, error, refetch } = useQuery(productQueries.list())
  const game = games[0]
  return (
    <section className="space-y-4" id="data">
      <h2>Карточки товаров</h2>
      {isPending ? (
        <Loading />
      ) : error ? (
        <Failure error={error} retry={refetch} />
      ) : game ? (
        <div className="grid grid-cols-[32%_minmax(0,1fr)] items-start gap-5">
          <GameCard game={game} action={demoButton} />
          <div className="space-y-4">
            <GameCard game={game} action={demoButton} horizontal />
            <Card className="p-0 overflow-hidden">
              <table className="w-full text-left [&_th]:p-3 [&_td]:p-3">
                <thead className="bg-slate-100">
                  <tr>
                    <th>Название</th>
                    <th>Параметры</th>
                    <th>Статус</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{game.name}</td>
                    <td>
                      <GameStats game={game} />
                    </td>
                    <td>
                      <Badge variant="success">Опубликован</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      ) : (
        <Card>Нет доступных игр</Card>
      )}
    </section>
  )
}
