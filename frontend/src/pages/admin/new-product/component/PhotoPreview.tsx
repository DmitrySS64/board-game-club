import { useEffect, useState } from 'react'
import { cn } from '@/shared/ui'

export function PhotoPreview({ file, first }: { file: File; first: boolean }) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    const source = URL.createObjectURL(file)
    setUrl(source)
    return () => URL.revokeObjectURL(source)
  }, [file])

  return (
    <img
      alt={file.name}
      src={url}
      className={cn(
        'rounded-lg bg-white object-contain',
        first ? 'aspect-5/3 w-full' : 'size-16 shrink-0',
      )}
    />
  )
}
