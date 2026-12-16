import type { CartItem, Product } from '../../types'

export function calculateCart(cart: CartItem[], products: Product[]) {
  const catalog = new Map(products.map((p) => [p.id, p]))
  const lines = cart.map(({ quantity, productId }) => {
    const product = catalog.get(productId)
    // ЛБ № 8. Точка останова перед умножением цены на количество.
    const lineTotalRub = (product?.priceRub ?? 0) * quantity
    return { product, productId, quantity, lineTotalRub }
  })
  return {
    lines,
    unavailable: lines.some((line) => !line.product),
    totalRub: lines.reduce((sum, line) => sum + line.lineTotalRub, 0),
  }
}

export type CartLine = ReturnType<typeof calculateCart>['lines'][number]
