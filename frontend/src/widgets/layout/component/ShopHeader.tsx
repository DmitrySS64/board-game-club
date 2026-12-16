import { useQuery } from '@tanstack/react-query'
import { categoryQueries } from '@/entities/shop/api'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, LayoutGrid, MapPin, ShoppingCart, Store } from 'lucide-react'
import { useShop } from '@/entities/shop'
import { Button } from '@/shared/ui'
import { SearchBar } from './SearchBar'
import { AccountMenu } from './AccountMenu'

type ShopHeaderProps = {
  showCities: () => void
  showStores: () => void
}

export function ShopHeader({ showCities, showStores }: ShopHeaderProps) {
  const { city, cart } = useShop()
  const { data: categories = [] } = useQuery(categoryQueries.list())
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  const location = useLocation()

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="wrap flex h-9 items-center justify-between text-[13px] font-medium text-slate-600">
          <button
            className="flex items-center gap-1.5 font-semibold text-slate-900 hover:text-blue-700"
            onClick={showCities}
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
        <AccountMenu />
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
  )
}
