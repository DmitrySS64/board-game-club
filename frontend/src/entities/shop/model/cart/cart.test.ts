import { describe, expect, it } from 'vitest'
import { calculateCart } from './calculateCart'
import { mergeCart } from './mergeCart'
import { withQuantity } from './withQuantity'
import type { Product } from '../../types'

describe('Корзина', () => {
  const first = { productId: 'machi-koro', quantity: 2 }
  const second = { productId: 'svintus', quantity: 1 }
  const games = [{ id: first.productId, priceRub: 1490 } as Product]
  it('при входе сохраняет большее количество без дублей', () => {
    expect(mergeCart([first], [second, { ...first, quantity: 1 }])).toEqual([first, second])
    expect(mergeCart([first], [{ ...first, quantity: 4 }])).toEqual([{ ...first, quantity: 4 }])
  })
  it('ограничивает количество, ноль убирает позицию', () => {
    expect(withQuantity([first], first.productId, 103)[0].quantity).toBe(99)
    expect(withQuantity([first, second], first.productId, 0)).toEqual([second])
  })
  it('ЛБ 8 · изменение количества с двух до трёх пересчитывает сумму', () => {
    expect(calculateCart([first], games).totalRub).toBe(2980)
    expect(calculateCart(withQuantity([first], first.productId, 3), games).totalRub).toBe(4470)
  })
  it('сохраняет недоступную игру для явного удаления', () => {
    const result = calculateCart([first, second], games)
    expect(result.unavailable).toBe(true)
    expect(result.lines[1].productId).toBe(second.productId)
    expect(result.totalRub).toBe(2980)
  })
})
