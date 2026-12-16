import { Link } from 'react-router-dom'
import { Box, ChevronRight } from 'lucide-react'
import type { Category } from '@/entities/shop'
import { categoriesMeta } from '../const/categoriesMeta'

export function CategoryCard({ category }: { category: Category }) {
  const [Icon, detail] = categoriesMeta[category.slug] ?? [Box, 'Смотреть игры']
  return (
    <Link
      to={'/catalog?category=' + category.slug}
      className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-200 hover:shadow-sm"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
        <Icon size={23} />
      </span>
      <div className="grow">
        <h3 className="text-base group-hover:text-blue-700">{category.name}</h3>
        <p className="mt-0.5 text-[13px] text-slate-600">{detail}</p>
      </div>
      <ChevronRight className="shrink-0 text-slate-500" size={16} />
    </Link>
  )
}
