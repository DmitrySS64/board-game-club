import type { Product } from '@/entities/shop'
import { Button, Modal } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'

type DeleteProductModalProps = {
  product: Product | null
  isPending: boolean
  error?: string
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteProductModal({
  product,
  isPending,
  error,
  onCancel,
  onConfirm,
}: DeleteProductModalProps) {
  return (
    <Modal open={Boolean(product)} onClose={onCancel} title="Удалить игру?">
      {product && (
        <div className="space-y-5">
          <p className="wrap-anywhere text-slate-600">
            Игра «<strong className="text-slate-900">{product.name}</strong>» исчезнет из каталога без
            возможности восстановления. В прошлых заказах она останется.
          </p>
          {product.status === 'published' && (
            <p className="text-sm text-slate-600">Если игра временно недоступна, её можно скрыть.</p>
          )}
          <FormError message={error} />
          <div className="flex justify-end gap-3">
            <Button variant="secondary" autoFocus onClick={onCancel} disabled={isPending}>
              Отмена
            </Button>
            <Button variant="danger" disabled={isPending} onClick={onConfirm}>
              {isPending ? 'Удаляем…' : 'Удалить игру'}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
