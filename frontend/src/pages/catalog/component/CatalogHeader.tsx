import { plural } from '@/shared/lib'
import { Breadcrumbs, Select } from '@/shared/ui'

type CatalogHeaderProps = {
  query: string | null
  categoryName?: string
  count: number
  sort: string
  onSort: (sort: string) => void
}

export function CatalogHeader({ query, categoryName, count, sort, onSort }: CatalogHeaderProps) {
  const title = categoryName === 'Семейные' ? 'Семейные игры' : categoryName || 'Настольные игры'
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Главная', to: '/' },
          { label: 'Каталог', to: categoryName ? '/catalog' : undefined },
          ...(categoryName ? [{ label: categoryName }] : []),
        ]}
      />
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <h1 className="max-w-[620px] break-words">{query ? 'Поиск «' + query + '»' : title}</h1>
          <span aria-live="polite" className="text-base text-slate-600">
            {count} {plural(count, ['игра', 'игры', 'игр'])}
          </span>
        </div>
        <Select
          aria-label="Сортировка"
          className="w-52 font-medium"
          value={sort}
          onChange={(event) => onSort(event.target.value)}
        >
          <option value="price">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
          <option value="title">По названию</option>
        </Select>
      </div>
    </>
  )
}
