import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useCallback, useState, type ReactNode } from 'react'
import { FormProvider, useFieldArray, useForm, useFormContext } from 'react-hook-form'
import { useBeforeUnload, useNavigate } from 'react-router-dom'
import { useCategories } from '@/entities/shop'
import { ApiError } from '@/shared/api'
import { Badge, Breadcrumbs, Button, Card, Input, Modal, Select, Textarea } from '@/shared/ui'
import { adminProductsPath, FormError, PageTitle } from './common'
import { LanguageOptions, ProductMedia } from './media'
import { productSchema, saveProduct, type ProductForm } from './product-form'

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="block text-sm font-semibold">{label}</span>
      {children}
      <FormError message={error} />
    </label>
  )
}

const attributes = [
  ['minPlayers', 'Игроков от'],
  ['maxPlayers', 'Игроков до'],
  ['minDurationMinutes', 'Минут от'],
  ['maxDurationMinutes', 'Минут до'],
  ['minAge', 'Возраст от'],
] as const

function ProductFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()
  const categories = useCategories()
  return (
    <>
      <Field label="Название" error={errors.name?.message}>
        <Input {...register('name')} aria-invalid={Boolean(errors.name)} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Категория" error={errors.categoryId?.message}>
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
        </Field>
        <Field label="Цена, ₽" error={errors.priceRub?.message}>
          <Input
            type="number"
            min={1}
            {...register('priceRub', { valueAsNumber: true })}
            aria-invalid={Boolean(errors.priceRub)}
          />
        </Field>
        <Field label="Производитель" error={errors.manufacturer?.message}>
          <Input {...register('manufacturer')} aria-invalid={Boolean(errors.manufacturer)} />
        </Field>
        <Field label="Язык игры" error={errors.language?.message}>
          <Select {...register('language')}>
            <LanguageOptions />
          </Select>
        </Field>
      </div>
      {categories.error && (
        <div className="flex items-center justify-between gap-3">
          <FormError message="Не удалось загрузить категории." />
          <Button variant="secondary" onClick={() => categories.refetch()}>
            Повторить
          </Button>
        </div>
      )}
      <div className="grid grid-cols-5 gap-2.5">
        {attributes.map(([name, label]) => (
          <Field key={name} label={label} error={errors[name]?.message}>
            <Input
              type="number"
              min={name === 'minAge' ? 0 : 1}
              {...register(name, { valueAsNumber: true })}
              aria-invalid={Boolean(errors[name])}
            />
          </Field>
        ))}
      </div>
      <Field label="Описание" error={errors.description?.message}>
        <Textarea rows={6} {...register('description')} aria-invalid={Boolean(errors.description)} />
      </Field>
    </>
  )
}

function ProductContents() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()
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
      {fields.map((field, index) => {
        const error = errors.contents?.[index]
        return (
          <div key={field.id} className="grid grid-cols-[1fr_7rem_5.5rem] items-start gap-3">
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
            <Button variant="ghost" onClick={() => remove(index)}>
              Убрать
            </Button>
          </div>
        )
      })}
    </section>
  )
}

export function AdminNewProductPage() {
  const client = useQueryClient()
  const navigate = useNavigate()
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [uploaded] = useState(() => new WeakMap<File, string>())
  const form = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      categoryId: '',
      manufacturer: '',
      description: '',
      language: 'ru',
      contents: [],
      photos: [],
      attachments: [],
    },
  })
  const { isDirty, isSubmitting, errors } = form.formState

  useBeforeUnload(
    useCallback(
      (event) => {
        if (isDirty) event.preventDefault()
      },
      [isDirty],
    ),
  )

  const submit = form.handleSubmit(async (data) => {
    try {
      await saveProduct(data, uploaded)
      await Promise.all([
        client.invalidateQueries({ queryKey: ['admin', 'products'] }),
        client.invalidateQueries({ queryKey: ['products'] }),
      ])
      navigate(adminProductsPath, { replace: true })
    } catch (error) {
      const field = error instanceof ApiError ? Object.values(error.fields ?? {})[0] : null
      form.setError('root', {
        message: field || (error instanceof Error ? error.message : 'Не удалось сохранить игру.'),
      })
    }
  })

  return (
    <>
      <Breadcrumbs items={[{ label: 'Товары', to: adminProductsPath }, { label: 'Добавление' }]} />
      <PageTitle>Добавить настольную игру</PageTitle>
      <FormProvider {...form}>
        <form noValidate onSubmit={submit}>
          <fieldset
            disabled={isSubmitting}
            className="grid min-w-0 grid-cols-[minmax(0,7fr)_minmax(320px,4fr)] items-start gap-6"
          >
            <Card className="space-y-4">
              <ProductFields />
              <ProductContents />
              <FormError message={errors.root?.message} />
              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Сохраняем…' : 'Сохранить товар'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => (isDirty ? setConfirmCancel(true) : navigate(adminProductsPath))}
                >
                  Отмена
                </Button>
                <Badge variant="muted">Скрыт</Badge>
              </div>
              <p className="text-sm text-slate-600">
                Новая игра будет скрыта. Для публикации нажмите «Показать» в списке товаров.
              </p>
            </Card>
            <ProductMedia />
          </fieldset>
        </form>
      </FormProvider>
      <Modal open={confirmCancel} onClose={() => setConfirmCancel(false)} title="Выйти без сохранения?">
        <p className="text-slate-600">Введённые данные и выбранные файлы не сохранятся.</p>
        <div className="mt-5 flex justify-end gap-3">
          <Button autoFocus variant="secondary" onClick={() => setConfirmCancel(false)}>
            Продолжить ввод
          </Button>
          <Button variant="danger" onClick={() => navigate(adminProductsPath)}>
            Выйти без сохранения
          </Button>
        </div>
      </Modal>
    </>
  )
}
