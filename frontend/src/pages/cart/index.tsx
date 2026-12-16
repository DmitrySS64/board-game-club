import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Minus, PackageOpen, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { shop, useCartLines, useShop, type CartItem } from '@/entities/shop'
import { money } from '@/shared/lib'
import { Button, Card, Failure, Loading } from '@/shared/ui'

type RemovedItem = CartItem & { name: string }

export function CartPage() {
  const client = useQueryClient()
  const { user, cart } = useShop()
  const { lines, totalRub, unavailable, isPending, error } = useCartLines()
  const [removed, setRemoved] = useState<RemovedItem[]>([])
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  function remove(item: RemovedItem) {
    shop.setQuantity(item.productId, 0)
    setRemoved((previous) => [...previous, item])
  }

  function restore(item: RemovedItem) {
    shop.setQuantity(item.productId, item.quantity)
    setRemoved((previous) => previous.filter((entry) => entry.productId !== item.productId))
  }

  return (
    <div className="space-y-5">
      <h1 className="text-[32px] leading-10 font-bold">Корзина</h1>
      <div aria-live="polite" className="space-y-2 empty:hidden">
        {removed.map((item) => (
          <div
            key={item.productId}
            className="flex items-center justify-between gap-4 rounded-lg bg-blue-50 px-4 py-2 text-sm"
          >
            <span>
              «{item.name}» убрали из корзины · {item.quantity} шт.
            </span>
            <Button variant="ghost" size="sm" onClick={() => restore(item)}>
              <RotateCcw size={16} /> Вернуть
            </Button>
          </div>
        ))}
      </div>
      {!count ? (
        <Card className="space-y-3 p-10">
          <h2 className="text-xl font-semibold">В корзине пока пусто</h2>
          <p className="text-slate-600">Выберите игру в каталоге, чтобы оформить заказ.</p>
          <Button asChild>
            <Link to="/catalog">Открыть каталог</Link>
          </Button>
        </Card>
      ) : isPending ? (
        <Loading />
      ) : error ? (
        <Failure error={error} retry={() => client.invalidateQueries({ queryKey: ['products'] })} />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)_352px] items-start gap-6">
          <Card className="divide-y divide-slate-200">
            <h2 className="pb-4 text-xl font-semibold">Товары · {count} шт.</h2>
            <ul className="divide-y divide-slate-200">
              {lines.map(({ productId, quantity, product, lineTotalRub }) => {
                const name = product?.name ?? 'Игра ' + productId
                return (
                  <li key={productId} className="flex items-center gap-5 py-5">
                    <div className="min-w-0 flex-1">
                      {product ? (
                        <Link
                          className="flex items-center gap-3 hover:text-blue-700"
                          to={'/games/' + productId}
                        >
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
                          <span>
                            <span className="block font-semibold [overflow-wrap:anywhere]">{name}</span>
                            <span className="text-sm text-slate-600">
                              {money(product.priceRub)} за шт.
                            </span>
                          </span>
                        </Link>
                      ) : (
                        <p className="text-sm font-medium text-red-700">
                          {name} недоступна · {quantity} шт.
                        </p>
                      )}
                    </div>
                    {product && (
                      <>
                        <div
                          className="flex items-center"
                          role="group"
                          aria-label={'Количество · ' + name}
                        >
                          <Button
                            variant="secondary"
                            size="icon"
                            aria-label={'Уменьшить количество · ' + name}
                            disabled={quantity <= 1}
                            onClick={() => shop.setQuantity(productId, quantity - 1)}
                          >
                            <Minus size={16} />
                          </Button>
                          <span className="w-10 text-center tabular-nums">{quantity}</span>
                          <Button
                            variant="secondary"
                            size="icon"
                            aria-label={'Увеличить количество · ' + name}
                            disabled={quantity >= 99}
                            onClick={() => shop.setQuantity(productId, quantity + 1)}
                          >
                            <Plus size={16} />
                          </Button>
                        </div>
                        <strong className="min-w-24 text-right font-semibold tabular-nums">
                          {money(lineTotalRub)}
                        </strong>
                      </>
                    )}
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={'Убрать из корзины · ' + name}
                      title="Убрать из корзины"
                      className="text-slate-500 hover:bg-red-50 hover:text-red-700"
                      onClick={() => remove({ productId, quantity, name })}
                    >
                      <Trash2 size={18} />
                    </Button>
                  </li>
                )
              })}
            </ul>
            <div className="pt-4">
              <Button variant="secondary" asChild>
                <Link to="/catalog">Продолжить покупки</Link>
              </Button>
            </div>
          </Card>
          <Card className="space-y-4">
            <h2 className="text-xl font-semibold">Итого</h2>
            <p
              className="flex items-center justify-between border-b border-slate-200 pb-4"
              aria-live="polite"
            >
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
            {!user && (
              <p className="text-center text-sm text-slate-600">
                <Link
                  to="/login?returnTo=%2Fcheckout"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Войти
                </Link>{' '}
                для автозаполнения
              </p>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
