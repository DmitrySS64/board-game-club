import { useFormContext } from 'react-hook-form'
import { shop, type Store } from '@/entities/shop'
import { Card, Select } from '@/shared/ui'
import { inputStyle, labelStyle, radioStyle } from '../const/fieldStyles'
import type { CheckoutFields } from '../model'
import { FieldMessage } from './FieldMessage'

export function Pickup({ city, stores, changed }: { city: string; stores: Store[]; changed: boolean }) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFields>()
  const cities = Array.from(new Set([city, ...stores.map((store) => store.address.city)]))
  const options = stores.filter((store) => store.address.city === city)
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">2. Самовывоз из магазина</h2>
        <span className="text-sm font-semibold text-emerald-700">Бесплатно</span>
      </div>
      <div>
        <label htmlFor="order-city" className={labelStyle}>
          Город
        </label>
        <Select id="order-city" value={city} onChange={(event) => shop.setCity(event.target.value)}>
          {cities.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
      </div>
      <fieldset className="space-y-2.5">
        <legend className="mb-2 text-sm font-semibold">
          {changed ? 'Выберите магазин в новом городе' : 'Выберите магазин'}
        </legend>
        {options.map((store) => (
          <label className={radioStyle} key={store.id}>
            <input type="radio" className={inputStyle} value={store.id} {...register('storeId')} />
            <span className="flex-1 text-[15px] font-semibold">
              {store.address.street}, {store.address.building}
              {store.address.details && (
                <span className="block text-xs font-normal text-slate-600">{store.address.details}</span>
              )}
            </span>
            <span className="text-sm text-slate-600">{store.hours}</span>
          </label>
        ))}
        {!options.length && (
          <p role="status" className="text-sm text-amber-800">
            В этом городе нет магазинов. Выберите другой город.
          </p>
        )}
        <FieldMessage id="store-error" message={errors.storeId?.message} />
      </fieldset>
    </Card>
  )
}
