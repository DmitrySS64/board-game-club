import type { Product } from '@/entities/shop'
import { Card } from '@/shared/ui'

export function GameDescription({ game }: { game: Product }) {
  return (
    <Card className="space-y-4">
      <h2>Описание</h2>
      <p className="text-[15px] leading-6 break-words whitespace-pre-line text-slate-600">
        {game.description}
      </p>
      {!!game.contents.length && (
        <>
          <h3 className="border-t border-slate-200 pt-4">Комплектация</h3>
          <dl className="space-y-2">
            {game.contents.map((item, i) => (
              <div className="flex justify-between gap-6" key={i}>
                <dt className="break-all text-slate-600">{item.name}</dt>
                <dd className="shrink-0 font-semibold">{item.quantity} шт.</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </Card>
  )
}
