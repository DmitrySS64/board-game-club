import { useQuery } from '@tanstack/react-query'
import { categoryQueries } from '@/entities/shop/api'
import { useFormContext } from 'react-hook-form'
import { Button, Input, Select, Textarea } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'
import type { ProductForm } from '../model/ProductForm'
import { LanguageOptions } from './LanguageOptions'
import { ProductAttributes } from './ProductAttributes'
import { LabeledField } from './LabeledField'

export function ProductFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()
  const categories = useQuery(categoryQueries.list())
  return (
    <>
      <LabeledField label="Название" error={errors.name?.message}>
        <Input {...register('name')} aria-invalid={Boolean(errors.name)} />
      </LabeledField>
      <div className="grid grid-cols-2 gap-4">
        <LabeledField label="Категория" error={errors.categoryId?.message}>
          <Select
            {...register('categoryId')}
            disabled={categories.isPending}
            aria-invalid={Boolean(errors.categoryId)}
          >
            <option value="">{categories.isPending ? 'Загрузка…' : 'Выберите категорию'}</option>
            {categories.data?.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
        </LabeledField>
        <LabeledField label="Цена, ₽" error={errors.priceRub?.message}>
          <Input
            type="number"
            min={1}
            {...register('priceRub', { valueAsNumber: true })}
            aria-invalid={Boolean(errors.priceRub)}
          />
        </LabeledField>
        <LabeledField label="Производитель" error={errors.manufacturer?.message}>
          <Input {...register('manufacturer')} aria-invalid={Boolean(errors.manufacturer)} />
        </LabeledField>
        <LabeledField label="Язык игры" error={errors.language?.message}>
          <Select {...register('language')}>
            <LanguageOptions />
          </Select>
        </LabeledField>
      </div>
      {categories.error && (
        <div className="flex items-center justify-between gap-3">
          <FormError message="Не удалось загрузить категории." />
          <Button variant="secondary" onClick={() => categories.refetch()}>
            Повторить
          </Button>
        </div>
      )}
      <ProductAttributes />
      <LabeledField label="Описание" error={errors.description?.message}>
        <Textarea rows={6} {...register('description')} aria-invalid={Boolean(errors.description)} />
      </LabeledField>
    </>
  )
}
