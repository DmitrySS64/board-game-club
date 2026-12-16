import {
  Check,
  ChevronDown,
  Download,
  FileText,
  LayoutGrid,
  MapPin,
  Search,
  ShoppingCart,
  Store,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'
import { Card } from '@/shared/ui'
import { colors } from '../const/colors'

export function PaletteSection() {
  return (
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
  )
}
