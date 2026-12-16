import { useState, type FormEvent } from 'react'
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ChevronDown,
  LayoutGrid,
  MapPin,
  Search,
  ShoppingCart,
  Store,
  UserRound,
  Check,
  LogOut,
} from 'lucide-react'
import { shop, useShop, useStores, useCategories } from '@/entities/shop'
import { address } from '@/shared/lib'
import { Button, Card, Modal, Input, Failure, Loading } from '@/shared/ui'

function SearchBar() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  function search(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const value = String(new FormData(e.currentTarget).get('q') ?? '').trim()
    navigate(value ? '/catalog?' + new URLSearchParams({ q: value }) : '/catalog')
  }
  return (
    <form role="search" className="relative flex-1 max-w-[472px]" onSubmit={search}>
      <button
        type="submit"
        className="absolute inset-y-0 left-0 grid w-11 place-items-center text-slate-500 hover:text-blue-700"
        aria-label="Найти"
      >
        <Search size={20} />
      </button>
      <Input
        key={q}
        className="pl-11 bg-slate-50"
        defaultValue={q}
        type="search"
        name="q"
        placeholder="Поиск настольных игр"
        aria-label="Поиск настольных игр"
        maxLength={120}
      />
    </form>
  )
}

function Account() {
  const { user } = useShop()
  const [open, setOpen] = useState(false)
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const to = ['/login', '/register'].includes(pathname)
    ? '/login' + search
    : '/login?returnTo=' + encodeURIComponent(pathname + search)
  if (!user)
    return (
      <Link className="flex items-center gap-2 font-semibold hover:text-blue-700" to={to}>
        <UserRound size={21} />
        Войти
      </Link>
    )
  return (
    <>
      <button
        className="flex items-center gap-2 font-semibold hover:text-blue-700"
        onClick={() => setOpen(true)}
      >
        <UserRound size={21} />
        <span className="max-w-28 truncate">{user.name}</span>
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={user.role === 'customer' ? 'Мой аккаунт' : 'Администратор'}
      >
        <div className="space-y-4">
          <div className="space-y-1 break-words">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </div>
          {user.role === 'admin' && (
            <Button
              onClick={() => {
                setOpen(false)
                navigate('/admin')
              }}
            >
              Панель администратора
            </Button>
          )}
          <Button
            className="w-full"
            variant="secondary"
            onClick={async () => {
              await shop.logout()
              setOpen(false)
              navigate('/')
            }}
          >
            <LogOut size={18} />
            Выйти
          </Button>
        </div>
      </Modal>
    </>
  )
}
export function ShopLayout() {
  const { city, cart } = useShop()
  const [panel, setPanel] = useState<'city' | 'stores' | null>(null)
  const { data: stores = [], isPending, error, refetch } = useStores()
  const { data: categories = [] } = useCategories()
  const count = cart.reduce((sum, i) => sum + i.quantity, 0)
  const cities = [...new Set(stores.map((s) => s.address.city))]
  const available = stores.filter((s) => s.address.city === city)
  const showStores = () => setPanel('stores')
  const location = useLocation()
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="wrap flex h-9 items-center justify-between text-[13px] font-medium text-slate-600">
            <button
              className="flex items-center gap-1.5 font-semibold text-slate-900 hover:text-blue-700"
              onClick={() => setPanel('city')}
            >
              <MapPin size={16} className="text-blue-700" />
              {city}
              <ChevronDown size={14} />
            </button>
            <nav className="flex gap-7" aria-label="Категории">
              {categories
                .filter((c) => !c.parentId)
                .map((c) => (
                  <Link className="hover:text-blue-700" key={c.id} to={'/catalog?category=' + c.slug}>
                    {c.name}
                  </Link>
                ))}
            </nav>
            <button className="flex items-center gap-1.5 hover:text-blue-700" onClick={showStores}>
              <Store size={16} />
              Магазины
            </button>
          </div>
        </div>
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 text-xl font-bold">
            <img width={34} height={34} src="/dice.svg" alt="" />
            Клуб настолок
          </Link>
          <Button asChild className="h-[42px]">
            <Link to="/catalog">
              <LayoutGrid size={18} />
              Каталог
            </Link>
          </Button>
          <SearchBar key={location.pathname} />
          <Account />
          <Link to="/cart" className="flex items-center gap-2 font-semibold hover:text-blue-700">
            <ShoppingCart size={21} />
            Корзина{' '}
            <span
              className="inline-grid h-[22px] min-w-[22px] place-items-center rounded-full bg-blue-700 px-1 text-xs text-white"
              aria-live="polite"
            >
              {count}
            </span>
          </Link>
        </div>
      </header>
      <main className="wrap grow py-6">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="wrap flex h-[74px] items-center justify-between text-sm font-medium text-slate-600">
          <Link className="text-base font-bold text-slate-900" to="/">
            Клуб настолок
          </Link>
          <div className="flex gap-6 [&>*:hover]:text-blue-700">
            <Link to="/catalog">Каталог игр</Link>
            <button onClick={showStores}>Магазины</button>
            <Link to="/cart">Корзина</Link>
            <Link to="/ui-kit">UI-кит</Link>
            <Link to="/admin">Админка</Link>
          </div>
          <a href="mailto:club@example.com" className="text-blue-700">
            club@example.com
          </a>
        </div>
      </footer>
      <Modal
        open={!!panel}
        onClose={() => setPanel(null)}
        title={panel === 'city' ? 'Ваш город' : 'Магазины · ' + city}
      >
        {isPending ? (
          <Loading />
        ) : error ? (
          <Failure error={error} retry={refetch} />
        ) : panel === 'city' ? (
          <div className="space-y-2">
            {cities.map((c) => (
              <Button
                className="w-full justify-between"
                variant={city === c ? 'soft' : 'secondary'}
                key={c}
                onClick={() => {
                  shop.setCity(c)
                  setPanel(null)
                }}
              >
                {c}
                {city === c && <Check size={18} />}
              </Button>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {available.map((s) => (
              <Card className="space-y-2 p-4" key={s.id}>
                <h3 className="text-base">{address(s)}</h3>
                <p>Ежедневно, {s.hours}</p>
                <p>{s.phone}</p>
                <a className="link" href={'mailto:' + s.email}>
                  {s.email}
                </a>
              </Card>
            ))}
            {!available.length && <p>В этом городе пока нет магазинов.</p>}
            <Button variant="secondary" onClick={() => setPanel('city')}>
              Изменить город
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
