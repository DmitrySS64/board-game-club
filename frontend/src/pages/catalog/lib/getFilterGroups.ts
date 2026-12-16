import type { Category, Product } from '@/entities/shop'
import { languageName } from '@/shared/lib'
import type { ChangeParams, FilterGroup } from '../model/filters'

export function getFilterGroups(
  games: Product[],
  categories: Category[],
  params: URLSearchParams,
  change: ChangeParams,
): FilterGroup[] {
  const ages = [...new Set(games.map((game) => game.minAge))].sort((a, b) => a - b)
  const players = Math.max(6, ...games.map((game) => game.maxPlayers))
  const groups = [
    {
      key: 'category',
      title: 'Категории',
      values: categories.map((category) => ({ id: category.slug, label: category.name })),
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
      values: ages.map((age) => ({ id: String(age), label: age + '+' })),
    },
    {
      key: 'language',
      title: 'Язык игры',
      values: [...new Set(['ru', 'en', ...games.map((game) => game.language)])].map((id) => ({
        id,
        label: languageName(id),
      })),
    },
    {
      key: 'manufacturer',
      title: 'Производитель',
      values: [...new Set(games.map((game) => game.manufacturer))].map((id) => ({ id, label: id })),
    },
  ]

  return groups.map((group) => ({
    ...group,
    selected: params.getAll(group.key),
    toggle: (id) =>
      change((next) => {
        if (next.getAll(group.key).includes(id)) next.delete(group.key, id)
        else next.append(group.key, id)
      }),
  }))
}
