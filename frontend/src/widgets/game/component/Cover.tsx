import { useState } from 'react'
import { Dices } from 'lucide-react'
import { cn } from '@/shared/ui'

export function Cover({
  src,
  alt,
  className,
}: {
  src?: string | null
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState('')
  const style = cn('block w-full rounded-lg bg-white object-contain', className)
  return src && failed !== src ? (
    <img src={src} alt={alt} onError={() => setFailed(src)} className={style} />
  ) : (
    <div role="img" aria-label={alt} className={cn(style, 'grid place-items-center text-slate-400')}>
      <Dices size={52} />
    </div>
  )
}
