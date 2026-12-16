import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { Download, FileText, MessageSquare } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { api, ApiError } from '@/shared/api'
import { Badge, Breadcrumbs, Button, Card, Failure, Loading, Textarea, cn } from '@/shared/ui'
import { languageName, money, plural } from '@/shared/lib'
import { useCategories, useShop, type List, type Product, type ProductComment } from '@/entities/shop'
import { AddToCart } from '@/features/add-to-cart'
import { Cover, rangeText } from '@/widgets/game'

function Gallery({ game }: { game: Product }) {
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
          {game.photos.map((f, i) => (
            <button
              key={f.id}
              type="button"
              className={cn('rounded-lg', i === active && 'ring-2 ring-blue-700 ring-offset-2')}
              aria-label={'Фото ' + (i + 1)}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Cover className="h-14 w-20" src={f.url} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
const commentSchema = z.object({
  text: z.string().trim().min(1, 'Введите комментарий').max(2000, 'Не больше 2 000 символов'),
})
function CommentBox({ id }: { id: string }) {
  const { user } = useShop()
  const client = useQueryClient()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(commentSchema) })
  const post = useMutation({
    mutationFn: (values: z.infer<typeof commentSchema>) =>
      api<ProductComment>('/products/' + id + '/comments', {
        method: 'POST',
        body: JSON.stringify(values),
      }),
    onSuccess: async () => {
      reset()
      await client.invalidateQueries({ queryKey: ['comments', id] })
    },
  })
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

export function GamePage() {
  const { id = '' } = useParams()
  const key = encodeURIComponent(id)
  const {
    data: game,
    isPending,
    error,
    refetch,
  } = useQuery({
    queryKey: ['products', 'detail', id],
    queryFn: ({ signal }) => api<Product>('/products/' + key, { signal }),
    retry: false,
  })
  const categories = useCategories()
  const comments = useQuery({
    queryKey: ['comments', id],
    queryFn: async ({ signal }) =>
      (await api<List<ProductComment>>('/products/' + key + '/comments', { signal })).items,
    enabled: !!game,
  })
  if (isPending) return <Loading />
  if (error instanceof ApiError && error.status === 404)
    return (
      <Card className="space-y-4">
        <h1>Игра недоступна</h1>
        <Button asChild>
          <Link to="/catalog">Вернуться в каталог</Link>
        </Button>
      </Card>
    )
  if (error) return <Failure error={error} retry={refetch} />
  const category = categories.data?.find((c) => c.id === game.categoryId)
  const facts = [
    ['Количество игроков', rangeText(game.minPlayers, game.maxPlayers)],
    ['Время партии', rangeText(game.minDurationMinutes, game.maxDurationMinutes) + ' мин'],
    ['Возраст', 'от ' + game.minAge + ' ' + plural(game.minAge, ['года', 'лет', 'лет'])],
    ['Производитель', game.manufacturer],
    ['Язык игры', languageName(game.language)],
  ]
  const count = comments.data?.length ?? 0
  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Главная', to: '/' },
          { label: 'Каталог', to: '/catalog' },
          ...(category ? [{ label: category.name, to: '/catalog?category=' + category.slug }] : []),
          { label: game.name },
        ]}
      />
      <Card className="grid grid-cols-[47.5%_minmax(0,1fr)] items-center gap-8">
        <Gallery key={game.id} game={game} />
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <Badge variant="success">В наличии</Badge>
            <span className="truncate text-[13px] text-slate-500">Артикул {game.id}</span>
          </div>
          <h1 className="break-words">{game.name}</h1>
          <dl className="space-y-2.5 text-[15px]">
            {facts.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-600">{name}</dt>
                <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-between border-t border-slate-200 pt-4">
            <strong className="text-3xl">{money(game.priceRub)}</strong>
            <AddToCart productId={id} large />
          </div>
          <a href="#comments" className="link inline-flex items-center gap-2">
            <MessageSquare size={17} />
            {count
              ? count + ' ' + plural(count, ['комментарий', 'комментария', 'комментариев'])
              : 'К комментариям'}
          </a>
        </div>
      </Card>
      <div className="grid grid-cols-[minmax(0,1fr)_37%] items-start gap-6">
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
        <Card>
          <h2 className="mb-4">Файлы игры</h2>
          {game.attachments.length === 0 && <p className="text-slate-600">Пока нет приложений.</p>}
          {game.attachments.map((f) => (
            <a
              href={f.url}
              key={f.id}
              className="group flex items-center gap-3 border-t border-slate-200 py-4 text-blue-700 last:pb-0"
              download
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-blue-50">
                <FileText size={21} />
              </span>
              <div className="grow">
                <p className="font-semibold break-words group-hover:underline">{f.title}</p>
                <p className="mt-1 text-[13px] text-slate-600">
                  PDF{f.language ? ' · ' + languageName(f.language) : ''}
                </p>
              </div>
              <Download size={19} className="shrink-0" />
            </a>
          ))}
        </Card>
      </div>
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
              comments.data.map((comment, i) => (
                <article
                  key={comment.id}
                  className="flex gap-3 border-b border-slate-200 pb-4 last:border-none"
                >
                  <span
                    className={cn(
                      'grid size-10 shrink-0 place-items-center rounded-full font-semibold',
                      i % 2 ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700',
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
              ))
            )}
          </div>
          <CommentBox key={id} id={key} />
        </div>
      </Card>
    </div>
  )
}
