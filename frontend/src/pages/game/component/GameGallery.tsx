import { useState } from 'react'
import type { Product } from '@/entities/shop'
import { cn } from '@/shared/ui'
import { Cover } from '@/widgets/game'

export function GameGallery({ game }: { game: Product }) {
  const [active, setActive] = useState(0)
  const photo = game.photos[active]
  return (
    <div className="space-y-3">
      <Cover
        className="h-[362px] rounded-[10px]"
        src={photo?.url || game.imageUrl}
        alt={photo?.alt || game.name}
      />
      {game.photos.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {game.photos.map((image, index) => (
            <button
              key={image.id}
              type="button"
              className={cn('rounded-lg', index === active && 'ring-2 ring-blue-700 ring-offset-2')}
              aria-label={'Фото ' + (index + 1)}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <Cover className="h-14 w-20" src={image.url} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
