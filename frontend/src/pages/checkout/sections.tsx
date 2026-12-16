import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFormContext } from 'react-hook-form'
import { shop, type PaymentMethod, type Store } from '@/entities/shop'
import { paymentLabels } from '@/shared/lib'
import { Card, Input, Select } from '@/shared/ui'
import type { CheckoutFields } from './model'

const radioStyle =
  'flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 has-checked:border-blue-700 has-checked:bg-blue-50 hover:border-blue-400'
const inputStyle = 'size-4 shrink-0 accent-blue-700'
const labelStyle = 'mb-1.5 block text-sm font-semibold'

function FieldMessage({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p role="alert" id={id} className="mt-1 text-sm text-red-700">
      {message}
    </p>
  ) : null
}

export function Contacts({ signedIn }: { signedIn: boolean }) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFields>()
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">1. Контактные данные</h2>
        {signedIn ? (
          <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
            <Check size={17} /> Заполнено из аккаунта
          </span>
        ) : (
          <Link
            className="text-sm font-semibold text-blue-700 hover:underline"
            to="/login?returnTo=%2Fcheckout"
          >
            Войти и заполнить автоматически
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="order-name" className={labelStyle}>
            Имя
          </label>
          <Input
            id="order-name"
            autoComplete="name"
            {...register('name')}
            placeholder="Иван"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name && 'name-error'}
          />
          <FieldMessage id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="order-phone" className={labelStyle}>
            Телефон <span className="font-normal text-slate-500">· необязательно</span>
          </label>
          <Input
            id="order-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+7 900 000-00-00"
            {...register('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone && 'phone-error'}
          />
          <FieldMessage id="phone-error" message={errors.phone?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="order-email" className={labelStyle}>
          Электронная почта
        </label>
        <Input
          id="order-email"
          type="email"
          autoComplete="email"
          placeholder="ivan@example.com"
          {...register('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email && 'email-error'}
        />
        <FieldMessage id="email-error" message={errors.email?.message} />
      </div>
      {signedIn && (
        <p className="text-sm text-slate-600">Изменения контактов сохранятся только в этом заказе.</p>
      )}
    </Card>
  )
}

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

export function Payment() {
  const { register, watch } = useFormContext<CheckoutFields>()
  const methods: PaymentMethod[] = ['card', 'sbp', 'on_site']
  return (
    <Card>
      <fieldset>
        <legend className="mb-4 text-xl font-bold">3. Способ оплаты</legend>
        <div className="grid grid-cols-3 gap-2.5">
          {methods.map((method) => (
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
