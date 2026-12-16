import { PackageOpen } from 'lucide-react'
import type { Product } from '@/entities/shop'

export function ProductThumbnail({ game }: { game: Product }) {
  return game.imageUrl ? (
    <img src={game.imageUrl} alt="" className="h-16 w-20 shrink-0 rounded-lg object-contain" />
  ) : (
    <span className="grid h-16 w-20 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500">
      <PackageOpen aria-hidden />
    </span>
  )
}
