import type { CartLine } from '@/entities/shop'
import { money } from '@/shared/lib'
import { ProductThumbnail } from '@/widgets/game'

export function SummaryItem({ line }: { line: CartLine }) {
  const { product, quantity, lineTotalRub } = line
  if (!product) return null

  return (
    <li className="flex items-center gap-3">
      <ProductThumbnail game={product} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold [overflow-wrap:anywhere]">{product.name}</p>
        <p className="mt-1 flex justify-between gap-2">
          <span className="text-slate-600">
            {quantity} × {money(product.priceRub)}
          </span>
          <span className="font-semibold">{money(lineTotalRub)}</span>
        </p>
      </div>
    </li>
  )
}
