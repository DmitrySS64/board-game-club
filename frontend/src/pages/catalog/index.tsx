import { useSearchParams } from 'react-router-dom'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Search, X } from 'lucide-react'
import { api } from '@/shared/api'
import { Badge, Breadcrumbs, Button, Card, Failure, Loading, Range, Select } from '@/shared/ui'
import { languageName, plural } from '@/shared/lib'
import { useProducts, useCategories, type Category, type Product, type List } from '@/entities/shop'
import { GameCard } from '@/widgets/game'

function options(games: Product[], categories: Category[]) {
  const ages = [...new Set(games.map((g) => g.minAge))].sort((a, b) => a - b)
  const players = Math.max(6, ...games.map((p) => p.maxPlayers))
  return [
    {
      key: 'category',
      title: 'Категории',
      values: categories.map((c) => ({ id: c.slug, label: c.name })),
    },
    {
      key: 'players',
      title: 'Число игроков',
      compact: true,
      values: Array.from({ length: players }, (_, index) => ({
        id: String(index + 1),
        label: String(index + 1),
      })),
    },
    {
      key: 'minAge',
      title: 'Возраст на коробке',
      compact: true,
      values: ages.map((n) => ({ id: String(n), label: n + '+' })),
    },
    {
      key: 'language',
      title: 'Язык игры',
      values: [...new Set(['ru', 'en', ...games.map((g) => g.language)])].map((id) => ({
        id,
        label: languageName(id),
      })),
    },
    {
      key: 'manufacturer',
      title: 'Производитель',
      values: [...new Set(games.map((g) => g.manufacturer))].map((id) => ({ id, label: id })),
    },
  ]
}

function useResults(parameters: URLSearchParams, enabled: boolean) {
  const query = new URLSearchParams(parameters)
  query.delete('sort')
  return useQuery({
    queryKey: ['products', query.toString()],
    queryFn: async ({ signal }) => (await api<List<Product>>('/products?' + query, { signal })).items,
    enabled,
    placeholderData: keepPreviousData,
  })
}

export function CatalogPage() {
  const [params, update] = useSearchParams()
  const products = useProducts()
  const categories = useCategories()
  const active = params.size > Number(params.has('sort'))
  const matches = useResults(params, active)
  const results = active ? matches : products
  const others = new URLSearchParams(params)
  others.delete('category')
  const suggest = params.has('category') && results.data?.length === 0 && !results.isFetching
  const alternatives = useResults(others, suggest)
  const all = products.data ?? []
  const groups = options(all, categories.data ?? [])
  const ranges = [
    {
      key: 'price',
      label: 'Цена, ₽',
      unit: '₽',
      step: 10,
      max: Math.ceil(Math.max(5000, ...all.map((g) => g.priceRub)) / 100) * 100,
    },
    {
      key: 'duration',
      label: 'Время партии',
      unit: 'мин',
      step: 1,
      max: Math.max(120, ...all.map((g) => g.maxDurationMinutes)),
    },
  ]
  function change(fn: (p: URLSearchParams) => void) {
    const next = new URLSearchParams(params)
    fn(next)
    update(next, { replace: true, preventScrollReset: true, flushSync: true })
  }
  function toggle(key: string, value: string) {
    change((p) => {
      if (p.getAll(key).includes(value)) p.delete(key, value)
      else p.append(key, value)
    })
  }
  const clear = () => update({}, { replace: true })
  const chips: { label: string; remove: () => void }[] = []
  for (const group of groups) {
    for (const id of params.getAll(group.key)) {
      let label = group.values.find((v) => v.id === id)?.label ?? id
      if (group.key === 'players') label += ' ' + plural(Number(id), ['игрок', 'игрока', 'игроков'])
      chips.push({ label, remove: () => toggle(group.key, id) })
    }
  }
  const filters = ranges.map(({ key, label, max, step, unit }) => {
    const lo = key + 'Min',
      hi = key + 'Max'
    const value = [Number(params.get(lo) ?? 0), Number(params.get(hi) ?? max)]
    if (params.has(lo) || params.has(hi))
      chips.push({
        label: value.join('–') + ' ' + unit,
        remove: () =>
          change((p) => {
            p.delete(lo)
            p.delete(hi)
          }),
      })
    return (
      <Range
        key={key}
        label={label}
        unit={unit}
        max={max}
        step={step}
        value={value.map((n) => (Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : 0))}
        onChange={([a, b]) =>
          change((p) => {
            if (a) p.set(lo, String(a))
            else p.delete(lo)
            if (b !== max) p.set(hi, String(b))
            else p.delete(hi)
          })
        }
      />
    )
  })
  const q = params.get('q')
  if (q) chips.unshift({ label: '«' + q + '»', remove: () => change((p) => p.delete('q')) })
  const [category, ...rest] = groups
  function checks({ key, title, values, compact }: typeof category) {
    return (
      <fieldset key={key} className="space-y-2.5">
        <legend className="mb-2.5 text-[15px] font-semibold">{title}</legend>
        <div
          className={compact ? 'grid max-h-40 grid-cols-3 gap-y-2.5 overflow-auto p-0.5' : 'space-y-2.5'}
        >
          {values.map(({ id, label }) => (
            <label
              key={id}
              className="flex cursor-pointer items-center gap-2 hover:text-blue-700 has-checked:font-semibold has-checked:text-blue-700"
            >
              <input
                type="checkbox"
                name={key}
                value={id}
                checked={params.getAll(key).includes(id)}
                onChange={() => toggle(key, id)}
              />
              <span className="break-all">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
  const selected = params.getAll('category')
  const name =
    selected.length === 1 ? categories.data?.find((c) => c.slug === selected[0])?.name : undefined
  const sort = params.get('sort') || 'price'
  const games = [...(results.data ?? [])].sort((a, b) =>
    sort === 'title'
      ? a.name.localeCompare(b.name, 'ru')
      : sort === 'desc'
        ? b.priceRub - a.priceRub
        : a.priceRub - b.priceRub,
  )
  if (products.isPending || categories.isPending) return <Loading />
  if (products.error || categories.error)
    return (
      <Failure
        error={(products.error || categories.error)!}
        retry={() => {
          void products.refetch()
          void categories.refetch()
        }}
      />
    )
  return (
    <div className="space-y-5">
      <Breadcrumbs
        items={[
          { label: 'Главная', to: '/' },
          { label: 'Каталог', to: name ? '/catalog' : undefined },
          ...(name ? [{ label: name }] : []),
        ]}
      />
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <h1 className="max-w-[620px] break-words">
            {q ? 'Поиск «' + q + '»' : name === 'Семейные' ? 'Семейные игры' : name || 'Настольные игры'}
          </h1>
          <span aria-live="polite" className="text-base text-slate-600">
            {games.length} {plural(games.length, ['игра', 'игры', 'игр'])}
          </span>
        </div>
        <Select
          aria-label="Сортировка"
          className="w-52 font-medium"
          value={sort}
          onChange={(e) => change((p) => p.set('sort', e.target.value))}
        >
          <option value="price">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
          <option value="title">По названию</option>
        </Select>
      </div>
      <div className="grid grid-cols-[276px_minmax(0,1fr)] items-start gap-6">
        <Card className="space-y-4 p-5 [&>*+*]:border-t [&>*+*]:border-slate-200 [&>*+*]:pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">Фильтры</h2>
            <button className="link text-[13px]" onClick={clear}>
              Сбросить
            </button>
          </div>
          <div>{checks(category)}</div>
          {filters}
          {rest.map((g) => (
            <div key={g.key}>{checks(g)}</div>
          ))}
        </Card>
        <section aria-label="Игры" aria-busy={results.isFetching} className="space-y-4">
          {!!chips.length && (
            <div className="flex flex-wrap gap-2">
              {chips.map(({ label, remove }, i) => (
                <button
                  key={i}
                  onClick={remove}
                  className="max-w-full rounded-md text-left"
                  aria-label={'Убрать ' + label}
                >
                  <Badge variant="info" className="max-w-full break-all hover:bg-blue-100">
                    {label}
                    <X size={14} />
                  </Badge>
                </button>
              ))}
            </div>
          )}
          {results.isPending ? (
            <Loading />
          ) : results.error ? (
            <Failure error={results.error} retry={results.refetch} />
          ) : games.length ? (
            games.map((g) => <GameCard key={g.id} game={g} horizontal />)
          ) : (
            <>
              <Card className="flex flex-col items-center gap-4 py-12 text-center">
                <div className="grid size-14 place-items-center rounded-full bg-blue-50 text-blue-700">
                  <Search size={27} />
                </div>
                <h2>Подходящих игр нет</h2>
                <p className="text-base text-slate-600">
                  Попробуйте изменить запрос или снять одно из условий.
                </p>
                <div className="flex gap-3">
                  {chips.length > 1 && (
                    <Button onClick={chips.at(-1)?.remove}>Убрать «{chips.at(-1)?.label}»</Button>
                  )}
                  <Button variant="secondary" onClick={clear}>
                    Сбросить все фильтры
                  </Button>
                </div>
              </Card>
              {suggest && !!alternatives.data?.length && (
                <>
                  <h3 className="pt-3">В других категориях</h3>
                  {alternatives.data.slice(0, 3).map((g) => (
                    <GameCard key={g.id} game={g} horizontal />
                  ))}
                </>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  )
}
