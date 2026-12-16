import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav
      aria-label="Хлебные крошки"
      className="flex items-center gap-2 text-[13px] font-medium text-slate-600"
    >
      {items.map(({ label, to }, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <ChevronRight size={14} aria-hidden />}
          {to ? (
            <Link className="hover:text-blue-700" to={to}>
              {label}
            </Link>
          ) : (
            <span aria-current="page" className="text-slate-500">
              {label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
