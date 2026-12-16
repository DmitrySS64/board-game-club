import { useFormContext } from 'react-hook-form'
import { paymentLabels } from '@/shared/lib'
import { Card } from '@/shared/ui'
import { inputStyle, radioStyle } from '../const/fieldStyles'
import { paymentMethods } from '../const/paymentMethods'
import type { CheckoutFields } from '../model'

export function Payment() {
  const { register, watch } = useFormContext<CheckoutFields>()
  return (
    <Card>
      <fieldset>
        <legend className="mb-4 text-xl font-bold">3. Способ оплаты</legend>
        <div className="grid grid-cols-3 gap-2.5">
          {paymentMethods.map((method) => (
            <label key={method} className={radioStyle}>
              <input type="radio" className={inputStyle} value={method} {...register('paymentMethod')} />
              <span className="text-[15px] font-semibold">{paymentLabels[method]}</span>
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">
          {watch('paymentMethod') === 'on_site'
            ? 'Оплата при получении в магазине.'
            : 'Учебный заказ. Мы сохраним способ оплаты без списания денег.'}
        </p>
      </fieldset>
    </Card>
  )
}
