import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Badge, Breadcrumbs, Button, Card } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'
import { PageTitle } from '../../common/component/PageTitle'
import { adminProductsPath } from '../../common/const/adminRoutes'
import { useNewProductForm } from '../hook/useNewProductForm'
import { DiscardProductModal } from './DiscardProductModal'
import { ProductContents } from './ProductContents'
import { ProductFields } from './ProductFields'
import { ProductMedia } from './ProductMedia'

export function AdminNewProductPage() {
  const navigate = useNavigate()
  const [confirmCancel, setConfirmCancel] = useState(false)
  const { form, submit } = useNewProductForm()
  const { isDirty, isSubmitting, errors } = form.formState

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
      <DiscardProductModal
        open={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onDiscard={() => navigate(adminProductsPath)}
      />
    </>
  )
}
