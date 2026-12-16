import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { shop, useCartLines, useShop, useStores, type Order, type User } from '@/entities/shop'
import { api, ApiError } from '@/shared/api'
import { Breadcrumbs, Button, Card, Failure, Loading } from '@/shared/ui'
import { checkoutSchema, clearDraft, initialFields, orderRequest, rememberDraft } from './model'
import { Contacts, Payment, Pickup } from './sections'
import { Confirmation, Summary } from './summary'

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

function CheckoutForm({
  customer,
  onPlaced,
}: {
  customer: User | null
  onPlaced: (order: Order) => void
}) {
  const { city, cart } = useShop()
  const { lines, totalRub, unavailable, isPending, error } = useCartLines()
  const stores = useStores()
  const client = useQueryClient()
  const previousCity = useRef(city)
  const [cityChanged, setCityChanged] = useState(false)
  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',
    defaultValues: initialFields(customer, city),
  })
  const { handleSubmit, watch, setValue, setError, getValues } = form
  const storeId = watch('storeId')
  const store = stores.data?.find((item) => item.id === storeId && item.address.city === city)

  useEffect(() => {
    if (previousCity.current !== city) {
      previousCity.current = city
      setCityChanged(true)
      setValue('storeId', '')
    }
    const save = () => rememberDraft(customer?.id, city, getValues())
    save()
    const subscription = watch(save)
    return () => subscription.unsubscribe()
  }, [city, customer?.id, getValues, setValue, watch])

  const submit = handleSubmit(async (fields) => {
    if (!store || !cart.length || unavailable) return
    try {
      const order = await api<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(orderRequest(fields, city, cart, customer?.id)),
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
        if (reason.status === 409) void client.invalidateQueries({ queryKey: ['products'] })
      }
      setError('root', {
        message:
          reason instanceof Error ? reason.message : 'Не удалось сохранить заказ. Попробуйте ещё раз.',
      })
    }
  })

  if (cart.length && (isPending || stores.isPending)) return <Loading />
  if (cart.length && error)
    return <Failure error={error} retry={() => client.invalidateQueries({ queryKey: ['products'] })} />
  if (cart.length && stores.error) return <Failure error={stores.error} retry={() => stores.refetch()} />
  if (!cart.length || unavailable) {
    return (
      <Card className="space-y-4">
        <h2>{!cart.length ? 'В корзине пока пусто' : 'Некоторые игры в корзине недоступны'}</h2>
        <Button asChild>
          {!cart.length ? (
            <Link to="/catalog">Открыть каталог</Link>
          ) : (
            <Link to="/cart">Проверить корзину</Link>
          )}
        </Button>
      </Card>
    )
  }

  return (
    <FormProvider {...form}>
      <form
        className="grid grid-cols-[minmax(0,1fr)_36%] items-start gap-6"
        onSubmit={submit}
        noValidate
      >
        <fieldset className="min-w-0 space-y-4" disabled={form.formState.isSubmitting}>
          <Contacts signedIn={!!customer} />
          <Pickup city={city} stores={stores.data ?? []} changed={cityChanged && !store} />
          <Payment />
        </fieldset>
        <Summary store={store} lines={lines} totalRub={totalRub} />
      </form>
    </FormProvider>
  )
}
