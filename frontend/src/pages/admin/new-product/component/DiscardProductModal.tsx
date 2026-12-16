import { Button, Modal } from '@/shared/ui'

type DiscardProductModalProps = {
  open: boolean
  onClose: () => void
  onDiscard: () => void
}

export function DiscardProductModal({ open, onClose, onDiscard }: DiscardProductModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Выйти без сохранения?">
      <p className="text-slate-600">Введённые данные и выбранные файлы не сохранятся.</p>
      <div className="mt-5 flex justify-end gap-3">
        <Button autoFocus variant="secondary" onClick={onClose}>
          Продолжить ввод
        </Button>
        <Button variant="danger" onClick={onDiscard}>
          Выйти без сохранения
        </Button>
      </div>
    </Modal>
  )
}
