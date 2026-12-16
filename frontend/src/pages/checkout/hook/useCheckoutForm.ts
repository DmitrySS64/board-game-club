import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { shop, useCartLines, useShop, useStores, type Order, type User } from '@/entities/shop'
import { api, ApiError } from '@/shared/api'
import { checkoutSchema, clearDraft, initialFields, orderRequest } from '../model'
import { useCheckoutDraft } from './useCheckoutDraft'

export function useCheckoutForm(customer: User | null, onPlaced: (order: Order) => void) {
  const { city, cart: items } = useShop()
  const cart = useCartLines()
  const stores = useStores()
  const client = useQueryClient()
  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',
    defaultValues: initialFields(customer, city),
  })
  const { handleSubmit, watch, setValue, setError } = form
  const storeId = watch('storeId')
  const store = stores.data?.find((item) => item.id === storeId && item.address.city === city)
  const cityChanged = useCheckoutDraft(customer?.id, city, form)
  const retryProducts = () => client.invalidateQueries({ queryKey: ['products'] })

  const submit = handleSubmit(async (fields) => {
    if (!store || !items.length || cart.unavailable) return
    try {
      const order = await api<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(orderRequest(fields, city, items, customer?.id)),
      })
      clearDraft()
      onPlaced(order)
      shop.clearCart()
      void client.invalidateQueries({ queryKey: ['admin'] })
      window.scrollTo(0, 0)
    } catch (reason) {
      if (reason instanceof ApiError) {
        for (const field of ['name', 'email', 'phone'] as const) {
          const message = reason.fields?.['customer.' + field]
          if (message) setError(field, { message })
        }
        if (reason.fields?.storeId) {
          setValue('storeId', '')
          setError('storeId', { message: reason.fields.storeId })
          void stores.refetch()
        }
        if (reason.status === 409) void retryProducts()
      }
      setError('root', {
        message:
          reason instanceof Error ? reason.message : 'Не удалось сохранить заказ. Попробуйте ещё раз.',
      })
    }
  })

  return { form, submit, city, store, stores, cityChanged, empty: !items.length, cart, retryProducts }
}
