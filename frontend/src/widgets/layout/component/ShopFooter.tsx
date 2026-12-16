import { Link } from 'react-router-dom'

export function ShopFooter({ showStores }: { showStores: () => void }) {
  return (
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
  )
}
