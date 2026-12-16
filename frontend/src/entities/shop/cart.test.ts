import { describe, expect, it } from 'vitest'
import { calculateCart, mergeCart, withQuantity } from './cart'
import type { Product } from './types'

describe('Корзина', () => {
  const first = { productId: 'p101', quantity: 2 }
  const second = { productId: 'p102', quantity: 1 }
  const games = [{ id: 'p101', priceRub: 1490 } as Product]
  it('при входе сохраняет большее количество без дублей', () => {
    expect(mergeCart([first], [second, { ...first, quantity: 1 }])).toEqual([first, second])
    expect(mergeCart([first], [{ ...first, quantity: 4 }])).toEqual([{ ...first, quantity: 4 }])
  })
  it('ограничивает количество, ноль убирает позицию', () => {
    expect(withQuantity([first], 'p101', 103)[0].quantity).toBe(99)
    expect(withQuantity([first, second], 'p101', 0)).toEqual([second])
  })
  it('ЛБ 8 · изменение количества с двух до трёх пересчитывает сумму', () => {
    expect(calculateCart([first], games).totalRub).toBe(2980)
    expect(calculateCart(withQuantity([first], 'p101', 3), games).totalRub).toBe(4470)
  })
  it('сохраняет недоступную игру для явного удаления', () => {
    const result = calculateCart([first, second], games)
    expect(result.unavailable).toBe(true)
    expect(result.lines[1].productId).toBe('p102')
    expect(result.totalRub).toBe(2980)
  })
})
