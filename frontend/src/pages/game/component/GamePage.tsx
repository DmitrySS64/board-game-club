import { useQuery } from '@tanstack/react-query'
import { categoryQueries, commentQueries, productQueries } from '@/entities/shop/api'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '@/shared/api'
import { Breadcrumbs, Button, Card, Failure, Loading } from '@/shared/ui'
import { GameAttachments } from './GameAttachments'
import { GameComments } from './GameComments'
import { GameDescription } from './GameDescription'
import { GameSummary } from './GameSummary'

export function GamePage() {
  const { id = '' } = useParams()
  const { data: game, isPending, error, refetch } = useQuery(productQueries.detail(id))
  const categories = useQuery(categoryQueries.list())
  const comments = useQuery({ ...commentQueries.list(id), enabled: !!game })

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
  const category = categories.data?.find((item) => item.id === game.categoryId)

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
      <GameSummary id={id} game={game} commentCount={comments.data?.length ?? 0} />
      <div className="grid grid-cols-[minmax(0,1fr)_37%] items-start gap-6">
        <GameDescription game={game} />
        <GameAttachments attachments={game.attachments} />
      </div>
      <GameComments id={id} comments={comments} />
    </div>
  )
}
