import { useFormContext } from 'react-hook-form'
import { Button, Input } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'
import type { ProductForm } from '../model/ProductForm'

type ContentItemFieldsProps = {
  index: number
  onRemove: () => void
}

export function ContentItemFields({ index, onRemove }: ContentItemFieldsProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()
  const error = errors.contents?.[index]

  return (
    <div className="grid grid-cols-[1fr_7rem_5.5rem] items-start gap-3">
      <div className="min-w-0 space-y-1">
        <Input
          aria-label={`Предмет ${index + 1}`}
          {...register(`contents.${index}.name`)}
          aria-invalid={Boolean(error?.name)}
        />
        <FormError message={error?.name?.message} />
      </div>
      <div className="space-y-1">
        <Input
          type="number"
          min={1}
          aria-label={`Количество для предмета ${index + 1}`}
          {...register(`contents.${index}.quantity`, { valueAsNumber: true })}
          aria-invalid={Boolean(error?.quantity)}
        />
        <FormError message={error?.quantity?.message} />
      </div>
      <Button variant="ghost" onClick={onRemove}>
        Убрать
      </Button>
    </div>
  )
}
