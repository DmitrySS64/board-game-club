import { useState } from 'react'
import { Breadcrumbs, Button } from '@/shared/ui'
import { sections } from '../const/sections'
import { PaletteSection } from './PaletteSection'
import { ActionsSection } from './ActionsSection'
import { FormsSection } from './FormsSection'
import { ProductsSection } from './ProductsSection'
import { StatesSection } from './StatesSection'

export function UiKitPage() {
  const [price, setPrice] = useState([1000, 3500])
  const [result, setResult] = useState('')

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
      <PaletteSection />
      <ActionsSection result={result} onResult={setResult} />
      <FormsSection price={price} onPriceChange={setPrice} />
      <ProductsSection />
      <StatesSection
        onResetPrice={() => setPrice([0, 5000])}
        onRetry={() => setResult('Повторный запрос')}
      />
    </div>
  )
}
