import type { ProductComment } from '@/entities/shop'
import { cn } from '@/shared/ui'

type CommentItemProps = {
  comment: ProductComment
  index: number
}

export function CommentItem({ comment, index }: CommentItemProps) {
  return (
    <article className="flex gap-3 border-b border-slate-200 pb-4 last:border-none">
      <span
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-full font-semibold',
          index % 2 ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700',
        )}
      >
        {comment.authorName[0]?.toUpperCase()}
      </span>
      <div className="min-w-0 space-y-1.5 break-words">
        <span className="mr-3 font-semibold">{comment.authorName}</span>
        <time dateTime={comment.createdAt} className="text-[13px] text-slate-500">
          {new Date(comment.createdAt).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
        <p className="leading-[22px] whitespace-pre-line text-slate-600">{comment.text}</p>
      </div>
    </article>
  )
}
