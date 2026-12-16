import { useState } from 'react'
import { Plus, ShoppingCart, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, Modal } from '@/shared/ui'

type ActionsSectionProps = {
  result: string
  onResult: (value: string) => void
}

export function ActionsSection({ result, onResult }: ActionsSectionProps) {
  const [open, setOpen] = useState(false)
  const [tag, setTag] = useState(true)

  return (
    <Card id="actions" className="space-y-5">
      <h2>Кнопки и статусы</h2>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="lg" onClick={() => onResult('Основное действие')}>
          <ShoppingCart size={18} />В корзину
        </Button>
        <Button variant="secondary" onClick={() => onResult('Вторичное действие')}>
          Продолжить
        </Button>
        <Button variant="soft" onClick={() => setTag(true)}>
          Вернуть метку
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onResult('')}>
          Сбросить
        </Button>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Удалить
        </Button>
        <Button size="icon" aria-label="Добавить" onClick={() => onResult('Добавлено')}>
          <Plus size={18} />
        </Button>
        <Button disabled>Недоступно</Button>
        <Link to="/catalog" className="link">
          Каталог
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="success">В наличии</Badge>
        <Badge>Скрыт</Badge>
        <Badge variant="warning">Проверьте адрес</Badge>
        <Badge variant="danger">Ошибка</Badge>
        {tag && (
          <Badge variant="info">
            4 игрока
            <button onClick={() => setTag(false)} aria-label="Снять фильтр">
              <X size={14} />
            </button>
          </Badge>
        )}
        <span role="status">{result}</span>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Удалить пример?">
        <p>Это демонстрация. Каталог останется без изменений.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Отмена
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onResult('Подтверждение получено')
              setOpen(false)
            }}
          >
            Удалить
          </Button>
        </div>
      </Modal>
    </Card>
  )
}
