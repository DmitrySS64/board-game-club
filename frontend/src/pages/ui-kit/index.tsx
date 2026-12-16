import { useState } from 'react'
import {
  Check,
  ChevronDown,
  Download,
  FileText,
  LayoutGrid,
  MapPin,
  Plus,
  Search,
  ShoppingCart,
  Store,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Failure,
  Input,
  Loading,
  Modal,
  Range,
  Select,
  Textarea,
} from '@/shared/ui'
import { Cover, GameCard, GameStats } from '@/widgets/game'
import { useProducts } from '@/entities/shop'

const colors = [
  ['slate-50', 'bg-slate-50'],
  ['slate-200', 'bg-slate-200'],
  ['slate-600', 'bg-slate-600'],
  ['slate-900', 'bg-slate-900'],
  ['blue-50', 'bg-blue-50'],
  ['blue-700', 'bg-blue-700'],
  ['emerald-700', 'bg-emerald-700'],
  ['amber-800', 'bg-amber-800'],
  ['red-700', 'bg-red-700'],
]
const sections = [
  ['tokens', 'Палитра и текст'],
  ['actions', 'Действия'],
  ['forms', 'Формы'],
  ['data', 'Товары и таблицы'],
  ['states', 'Состояния'],
]
export function UiKitPage() {
  const [price, setPrice] = useState([1000, 3500])
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState('')
  const [tag, setTag] = useState(true)
  const [disabled, setDisabled] = useState(false)
  const [inCart, setInCart] = useState(false)
  const demoButton = (
    <Button
      variant={inCart ? 'soft' : 'primary'}
      aria-pressed={inCart}
      onClick={() => setInCart(!inCart)}
    >
      {inCart ? 'В корзине · 1' : 'В корзину'}
    </Button>
  )
  const { data: games = [], isPending, error, refetch } = useProducts()
  const game = games[0]
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'UI-кит' }]} />
      <div className="space-y-2">
        <h1>UI-кит магазина</h1>
        <p className="text-slate-600">
          Здесь можно проверить компоненты. Действия с примерами не меняют корзину и каталог.
        </p>
      </div>
      <nav className="flex flex-wrap gap-2">
        {sections.map(([key, title]) => (
          <Button asChild key={key} variant="secondary">
            <a href={'#' + key}>{title}</a>
          </Button>
        ))}
      </nav>
      <Card id="tokens" className="space-y-5">
        <h2>Палитра и типографика</h2>
        <div className="grid grid-cols-9 gap-3">
          {colors.map(([name, color]) => (
            <div key={name}>
              <div className={'mb-2 h-16 rounded-lg ring-1 ring-slate-200 ' + color} />
              <span className="text-xs font-medium">{name}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 pt-5">
          <span className="text-[32px] font-bold">Заголовок страницы</span>
          <h2>Раздел</h2>
          <h3>Карточка</h3>
          <span>Основной текст</span>
          <span className="text-[13px] text-slate-600">Подпись</span>
        </div>
        <div className="flex gap-6 text-slate-700">
          {[
            LayoutGrid,
            MapPin,
            Search,
            ChevronDown,
            ShoppingCart,
            Store,
            UserRound,
            FileText,
            Download,
            Trash2,
            Check,
            X,
          ].map((Icon, i) => (
            <Icon size={22} key={i} />
          ))}
        </div>
      </Card>
      <Card id="actions" className="space-y-5">
        <h2>Кнопки и статусы</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={() => setResult('Основное действие')}>
            <ShoppingCart size={18} />В корзину
          </Button>
          <Button variant="secondary" onClick={() => setResult('Вторичное действие')}>
            Продолжить
          </Button>
          <Button variant="soft" onClick={() => setTag(true)}>
            Вернуть метку
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setResult('')}>
            Сбросить
          </Button>
          <Button variant="danger" onClick={() => setOpen(true)}>
            Удалить
          </Button>
          <Button size="icon" aria-label="Добавить" onClick={() => setResult('Добавлено')}>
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
                setResult('Подтверждение получено')
                setOpen(false)
              }}
            >
              Удалить
            </Button>
          </div>
        </Modal>
      </Card>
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
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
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
            <Range label="Цена" value={price} onChange={setPrice} step={10} max={5000} unit="₽" />
            {['Картой онлайн', 'СБП', 'На месте'].map((s, i) => (
              <label className="flex items-center gap-2" key={s}>
                <input type="radio" name="kit-payment" defaultChecked={!i} />
                {s}
              </label>
            ))}
          </div>
        </div>
      </Card>
      <section className="space-y-4" id="data">
        <h2>Карточки товаров</h2>
        {isPending ? (
          <Loading />
        ) : error ? (
          <Failure error={error} retry={refetch} />
        ) : game ? (
          <div className="grid grid-cols-[32%_minmax(0,1fr)] items-start gap-5">
            <GameCard game={game} action={demoButton} />
            <div className="space-y-4">
              <GameCard game={game} action={demoButton} horizontal />
              <Card className="p-0 overflow-hidden">
                <table className="w-full text-left [&_th]:p-3 [&_td]:p-3">
                  <thead className="bg-slate-100">
                    <tr>
                      <th>Название</th>
                      <th>Параметры</th>
                      <th>Статус</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{game.name}</td>
                      <td>
                        <GameStats game={game} />
                      </td>
                      <td>
                        <Badge variant="success">Опубликован</Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Card>
            </div>
          </div>
        ) : (
          <Card>Нет доступных игр</Card>
        )}
      </section>
      <section id="states" className="space-y-4">
        <h2>Состояния интерфейса</h2>
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <Loading />
          </Card>
          <Card className="flex items-center gap-4">
            <Cover alt="Пример" className="size-24" />
            Нет фотографии
          </Card>
          <Card className="space-y-3">
            <h3>Подходящих игр нет</h3>
            <Button onClick={() => setPrice([0, 5000])} variant="secondary">
              Сбросить цену
            </Button>
          </Card>
        </div>
        <Failure
          error={new Error('Пример сообщения об ошибке запроса')}
          retry={() => setResult('Повторный запрос')}
        />
      </section>
    </div>
  )
}
