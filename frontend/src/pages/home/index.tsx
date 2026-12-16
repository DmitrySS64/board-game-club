import { Link } from 'react-router-dom'
import { ArrowRight, Box, ChevronRight, Flag, MessageSquare, UsersRound } from 'lucide-react'
import { useProducts, useCategories } from '@/entities/shop'
import { money } from '@/shared/lib'
import { Button, Card, Loading, Failure } from '@/shared/ui'
import { GameCard, GameStats, Cover } from '@/widgets/game'

const categoriesMeta: Record<string, [typeof Box, string]> = {
  family: [UsersRound, 'От 8 лет'],
  party: [MessageSquare, 'От 5 игроков'],
  strategy: [Flag, 'Планируйте ходы'],
  coop: [Box, 'Играйте сообща'],
}
export function HomePage() {
  const { data = [], error, isPending, refetch } = useProducts()
  const categories = useCategories()
  const game = data.find((g) => g.id === 'p103') || data[0]
  if (isPending) return <Loading />
  if (error) return <Failure error={error} retry={refetch} />
  if (!game) return <Card>В каталоге пока нет игр.</Card>
  return (
    <div className="space-y-8 py-1">
      <section className="grid min-h-[368px] grid-cols-[49%_51%] overflow-hidden rounded-2xl bg-slate-900 text-white">
        <div className="flex flex-col items-start justify-center gap-4 px-10 py-8">
          <p className="flex items-center gap-2.5 text-[13px] font-bold text-blue-200">
            <span className="h-0.5 w-6 bg-blue-200" />
            ИГРА НЕДЕЛИ
          </p>
          <h1 className="text-[clamp(34px,3.3vw,40px)] leading-tight font-bold tracking-tight break-words max-w-full">
            {game.name}
          </h1>
          <p className="max-w-md text-base leading-[25px] text-slate-200 line-clamp-3 break-words">
            {game.id === 'p103'
              ? 'Соберите экипаж и постройте станцию на орбите. Кто первым отправит экспедицию к далёкой планете?'
              : game.description}
          </p>
          <GameStats game={game} className="gap-6 text-sm text-white [&_svg]:text-blue-200" />
          <div className="mt-1 flex items-center gap-5">
            <Button asChild variant="secondary" size="lg" className="gap-3 text-[15px]">
              <Link to={'/games/' + game.id}>
                Смотреть игру <ArrowRight size={18} />
              </Link>
            </Button>
            <strong className="text-[22px]">{money(game.priceRub)}</strong>
          </div>
        </div>
        <div className="relative">
          <Cover src={game.imageUrl} alt={game.name} className="absolute inset-0 h-full rounded-none" />
        </div>
      </section>
      <section className="space-y-4">
        <h2>Выберите категорию</h2>
        <div className="grid grid-cols-4 gap-4">
          {categories.data
            ?.filter((c) => !c.parentId)
            .map((c) => {
              const [Icon, detail] = categoriesMeta[c.slug] ?? [Box, 'Смотреть игры']
              return (
                <Link
                  key={c.id}
                  to={'/catalog?category=' + c.slug}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-200 hover:shadow-sm"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon size={23} />
                  </span>
                  <div className="grow">
                    <h3 className="text-base group-hover:text-blue-700">{c.name}</h3>
                    <p className="mt-0.5 text-[13px] text-slate-600">{detail}</p>
                  </div>
                  <ChevronRight className="shrink-0 text-slate-500" size={16} />
                </Link>
              )
            })}
        </div>
      </section>
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2>Популярные игры</h2>
          <Link to="/catalog" className="link flex items-center gap-2">
            Все игры <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {data.slice(0, 3).map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>
    </div>
  )
}
