import { useFormContext } from 'react-hook-form'
import { Input } from '@/shared/ui'
import { productAttributes } from '../const/productAttributes'
import type { ProductForm } from '../model/ProductForm'
import { LabeledField } from './LabeledField'

export function ProductAttributes() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()

  return (
    <div className="grid grid-cols-5 gap-2.5">
      {productAttributes.map(([name, label]) => (
        <LabeledField key={name} label={label} error={errors[name]?.message}>
          <Input
            type="number"
            min={name === 'minAge' ? 0 : 1}
            {...register(name, { valueAsNumber: true })}
            aria-invalid={Boolean(errors[name])}
          />
        </LabeledField>
      ))}
    </div>
  )
}
