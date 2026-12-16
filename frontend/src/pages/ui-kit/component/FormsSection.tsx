import { useState } from 'react'
import { Card, Input, Range, Select, Textarea } from '@/shared/ui'
import { paymentLabels } from '@/shared/lib'

type FormsSectionProps = {
  price: number[]
  onPriceChange: (price: number[]) => void
}

export function FormsSection({ price, onPriceChange }: FormsSectionProps) {
  const [disabled, setDisabled] = useState(false)

  return (
    <Card id="forms" className="space-y-5">
      <h2>Поля и фильтры</h2>
      <div className="grid grid-cols-3 gap-6">
        <div className="space-y-4">
          <label className="block space-y-1.5">
            Имя
            <Input placeholder="Иван" disabled={disabled} />
          </label>
          <label className="block space-y-1.5">
            Электронная почта
            <Input aria-invalid defaultValue="ivan.example.com" />
            <span className="error">Укажите адрес с символом @.</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
            Отключить поле имени
          </label>
        </div>
        <div className="space-y-4">
          <label className="block space-y-1.5">
            Город
            <Select>
              <option>Томск</option>
              <option>Новосибирск</option>
            </Select>
          </label>
          <label className="block space-y-1.5">
            Комментарий
            <Textarea placeholder="Ваши впечатления" />
          </label>
        </div>
        <div className="space-y-4">
          <Range label="Цена" value={price} onChange={onPriceChange} step={10} max={5000} unit="₽" />
          {Object.values(paymentLabels).map((s, i) => (
            <label className="flex items-center gap-2" key={s}>
              <input type="radio" name="kit-payment" defaultChecked={!i} />
              {s}
            </label>
          ))}
        </div>
      </div>
    </Card>
  )
}
