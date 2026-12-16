import { MessageSquare } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { AddToCart } from '@/features/add-to-cart'
import { money, plural } from '@/shared/lib'
import { Badge, Card } from '@/shared/ui'
import { GameGallery } from './GameGallery'
import { GameFacts } from './GameFacts'

type GameSummaryProps = {
  id: string
  game: Product
  commentCount: number
}

export function GameSummary({ id, game, commentCount }: GameSummaryProps) {
  return (
    <Card className="grid grid-cols-[47.5%_minmax(0,1fr)] items-center gap-8">
      <GameGallery key={game.id} game={game} />
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <Badge variant="success">В наличии</Badge>
          <span className="truncate text-[13px] text-slate-500">Артикул {game.id}</span>
        </div>
        <h1 className="break-words">{game.name}</h1>
        <GameFacts game={game} />
        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <strong className="text-3xl">{money(game.priceRub)}</strong>
          <AddToCart productId={id} large />
        </div>
        <a href="#comments" className="link inline-flex items-center gap-2">
          <MessageSquare size={17} />
          {commentCount
            ? commentCount + ' ' + plural(commentCount, ['комментарий', 'комментария', 'комментариев'])
            : 'К комментариям'}
        </a>
      </div>
    </Card>
  )
}
