import type { UseQueryResult } from '@tanstack/react-query'
import type { ProductComment } from '@/entities/shop'
import { Badge, Card, Failure, Loading } from '@/shared/ui'
import { CommentForm } from './CommentForm'
import { CommentItem } from './CommentItem'

type GameCommentsProps = {
  id: string
  comments: UseQueryResult<ProductComment[]>
}

export function GameComments({ id, comments }: GameCommentsProps) {
  const count = comments.data?.length ?? 0
  return (
    <Card id="comments" className="scroll-mt-5 space-y-5">
      <div className="flex items-center gap-2">
        <h2>Комментарии</h2>
        <Badge>{count}</Badge>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_39%] gap-8">
        <div className="space-y-4" aria-live="polite">
          {comments.isPending ? (
            <Loading />
          ) : comments.error ? (
            <Failure error={comments.error} retry={comments.refetch} />
          ) : !count ? (
            <p className="text-slate-600">Будьте первым, кто расскажет об игре.</p>
          ) : (
            comments.data.map((comment, index) => (
              <CommentItem key={comment.id} comment={comment} index={index} />
            ))
          )}
        </div>
        <CommentForm key={id} id={encodeURIComponent(id)} />
      </div>
    </Card>
  )
}
