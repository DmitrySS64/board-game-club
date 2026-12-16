import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useShop } from '@/entities/shop'
import { Button, Textarea } from '@/shared/ui'
import { usePostComment } from '../hook/usePostComment'
import { commentSchema } from '../schema/commentSchema'

export function CommentForm({ id }: { id: string }) {
  const { user } = useShop()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(commentSchema) })
  const post = usePostComment(id, reset)

  if (user?.role !== 'customer')
    return (
      <div className="space-y-3">
        <h3>Ваш комментарий</h3>
        <p className="text-slate-600">Войдите как покупатель, чтобы поделиться впечатлениями об игре.</p>
        <Button asChild>
          <Link to={'/login?returnTo=' + encodeURIComponent('/games/' + id + '#comments')}>
            Войти и написать
          </Link>
        </Button>
      </div>
    )
  return (
    <form className="space-y-3" onSubmit={handleSubmit((values) => post.mutate(values))}>
      <label className="block text-[15px] font-semibold" htmlFor="comment">
        Ваш комментарий
      </label>
      <Textarea
        id="comment"
        rows={4}
        {...register('text')}
        maxLength={2000}
        placeholder="Расскажите, как прошла партия"
        aria-invalid={!!errors.text}
      />
      {(errors.text || post.error) && (
        <p role="alert" className="error">
          {errors.text?.message || post.error?.message}
        </p>
      )}
      <div className="flex items-center justify-between gap-4">
        <span className="truncate text-slate-600">{user.name}</span>
        <Button type="submit" disabled={post.isPending}>
          {post.isPending ? 'Публикуем…' : 'Опубликовать'}
        </Button>
      </div>
    </form>
  )
}
