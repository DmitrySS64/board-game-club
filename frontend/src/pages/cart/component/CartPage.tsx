import { useQueryClient } from '@tanstack/react-query'
import { useCartLines, useShop } from '@/entities/shop'
import { Failure, Loading } from '@/shared/ui'
import { useRemovedItems } from '../hook/useRemovedItems'
import { CartItems } from './CartItems'
import { CartSummary } from './CartSummary'
import { EmptyCart } from './EmptyCart'
import { RemovedItems } from './RemovedItems'

export function CartPage() {
  const client = useQueryClient()
  const { user, cart } = useShop()
  const { lines, totalRub, unavailable, isPending, error } = useCartLines()
  const { removed, remove, restore } = useRemovedItems()
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-5">
      <h1 className="text-[32px] leading-10 font-bold">Корзина</h1>
      <RemovedItems items={removed} onRestore={restore} />
      {!count ? (
        <EmptyCart />
      ) : isPending ? (
        <Loading />
      ) : error ? (
        <Failure error={error} retry={() => client.invalidateQueries({ queryKey: ['products'] })} />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)_352px] items-start gap-6">
          <CartItems count={count} lines={lines} onRemove={remove} />
          <CartSummary count={count} totalRub={totalRub} unavailable={unavailable} signedIn={!!user} />
        </div>
      )}
    </div>
  )
}
