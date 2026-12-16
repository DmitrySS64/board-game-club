import { useEffect, useRef, useState } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { rememberDraft, type CheckoutFields } from '../model'

export function useCheckoutDraft(
  owner: string | undefined,
  city: string,
  form: UseFormReturn<CheckoutFields>,
) {
  const { getValues, setValue, watch } = form
  const previousCity = useRef(city)
  const [cityChanged, setCityChanged] = useState(false)

  useEffect(() => {
    if (previousCity.current !== city) {
      previousCity.current = city
      setCityChanged(true)
      setValue('storeId', '')
    }
    const save = () => rememberDraft(owner, city, getValues())
    save()
    const subscription = watch(save)
    return () => subscription.unsubscribe()
  }, [city, owner, getValues, setValue, watch])

  return cityChanged
}
