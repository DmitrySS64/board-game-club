import { useState } from 'react'
import { useShop, type Order } from '@/entities/shop'
import { Breadcrumbs } from '@/shared/ui'
import { CheckoutForm } from './CheckoutForm'
import { Confirmation } from './Confirmation'

export function CheckoutPage() {
  const { user } = useShop()
  const customer = user?.role === 'customer' ? user : null
  const [placed, setPlaced] = useState<Order>()

  if (placed) return <Confirmation order={placed} />

  return (
    <div className="space-y-5">
      <Breadcrumbs
        items={[
          { label: 'Главная', to: '/' },
          { label: 'Корзина', to: '/cart' },
          { label: 'Оформление' },
        ]}
      />
      <h1>Оформление заказа</h1>
      <CheckoutForm key={customer?.id ?? 'guest'} customer={customer} onPlaced={setPlaced} />
    </div>
  )
}
