import type { Product } from '@/entities/shop'

export function sortGames(games: Product[], sort: string) {
  return [...games].sort((a, b) => {
    if (sort === 'title') return a.name.localeCompare(b.name, 'ru')
    if (sort === 'desc') return b.priceRub - a.priceRub
    return a.priceRub - b.priceRub
  })
}
