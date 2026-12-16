import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { ShopHeader } from './ShopHeader'
import { ShopFooter } from './ShopFooter'
import { StoreDialog } from './StoreDialog'
import type { StorePanel } from '../model/StorePanel'

export function ShopLayout() {
  const [panel, setPanel] = useState<StorePanel>(null)
  const showStores = () => setPanel('stores')
  const showCities = () => setPanel('city')

  return (
    <div className="flex min-h-screen flex-col">
      <ShopHeader showStores={showStores} showCities={showCities} />
      <main className="wrap grow py-6">
        <Outlet />
      </main>
      <ShopFooter showStores={showStores} />
      <StoreDialog panel={panel} showCities={showCities} onClose={() => setPanel(null)} />
    </div>
  )
}
