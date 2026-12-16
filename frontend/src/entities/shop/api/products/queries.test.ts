import { expect, test } from 'vitest'
import { productQueries } from './queries'

test('Сортировка на странице использует кэш полного каталога', () => {
  const sorted = productQueries.list(new URLSearchParams('sort=priceDesc'))
  expect(sorted.queryKey).toEqual(productQueries.list().queryKey)
})

test('Порядок параметров в URL не меняет ключ, а изменение фильтра меняет', () => {
  const filters = new URLSearchParams('players=4&category=family')
  const reordered = new URLSearchParams('sort=priceDesc&category=family&players=4')
  const otherPlayers = new URLSearchParams('category=family&players=5')
  const list = productQueries.list(filters)

  expect(list.queryKey).toEqual(productQueries.list(reordered).queryKey)
  expect(list.queryKey).not.toEqual(productQueries.list(otherPlayers).queryKey)
  expect(filters.toString()).toBe('players=4&category=family')
})
