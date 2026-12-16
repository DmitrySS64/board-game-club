import { FormProvider } from 'react-hook-form'
import type { Order, User } from '@/entities/shop'
import { Failure, Loading } from '@/shared/ui'
import { useCheckoutForm } from '../hook/useCheckoutForm'
import { CheckoutUnavailable } from './CheckoutUnavailable'
import { Contacts } from './Contacts'
import { Payment } from './Payment'
import { Pickup } from './Pickup'
import { Summary } from './Summary'

type CheckoutFormProps = {
  customer: User | null
  onPlaced: (order: Order) => void
}

export function CheckoutForm({ customer, onPlaced }: CheckoutFormProps) {
  const { form, submit, city, store, stores, cityChanged, empty, cart, retryProducts } = useCheckoutForm(
    customer,
    onPlaced,
  )

  if (empty) return <CheckoutUnavailable empty />
  if (cart.isPending || stores.isPending) return <Loading />
  if (cart.error) return <Failure error={cart.error} retry={retryProducts} />
  if (stores.error) return <Failure error={stores.error} retry={() => stores.refetch()} />
  if (cart.unavailable) return <CheckoutUnavailable empty={false} />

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
        <Summary store={store} lines={cart.lines} totalRub={cart.totalRub} />
      </form>
    </FormProvider>
  )
}
