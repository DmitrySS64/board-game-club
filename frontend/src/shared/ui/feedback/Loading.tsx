import { LoaderCircle } from 'lucide-react'

export function Loading() {
  return (
    <div className="flex justify-center gap-3 p-14 text-slate-600" role="status">
      <LoaderCircle className="animate-spin" size={20} />
      Загрузка…
    </div>
  )
}
