import { Plus } from 'lucide-react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { Button } from '@/shared/ui'
import type { ProductForm } from '../model/ProductForm'
import { ContentItemFields } from './ContentItemFields'

export function ProductContents() {
  const { control } = useFormContext<ProductForm>()
  const { fields, append, remove } = useFieldArray({ control, name: 'contents' })
  return (
    <section className="space-y-3 border-t border-slate-200 pt-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Комплектация</h2>
        <Button
          variant="ghost"
          className="text-blue-700"
          disabled={fields.length >= 100}
          onClick={() => append({ name: '', quantity: 1 })}
        >
          <Plus aria-hidden size={16} /> Добавить предмет
        </Button>
      </div>
      {fields.length > 0 && (
        <div className="grid grid-cols-[1fr_7rem_5.5rem] gap-3 text-sm text-slate-600">
          <span>Предмет</span>
          <span>Кол-во, шт.</span>
        </div>
      )}
      {fields.map((field, index) => (
        <ContentItemFields key={field.id} index={index} onRemove={() => remove(index)} />
      ))}
    </section>
  )
}
