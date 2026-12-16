import type { CartItem, Product } from './types'

export function withQuantity(cart: CartItem[], productId: string, quantity: number) {
  if (quantity <= 0) return cart.filter((item) => item.productId !== productId)
  const updated = { productId, quantity: Math.min(99, quantity) }
  return cart.some((item) => item.productId === productId)
    ? cart.map((item) => (item.productId === productId ? updated : item))
    : [...cart, updated]
}

export function mergeCart(account: CartItem[], guest: CartItem[]) {
  return guest.reduce(
    (cart, item) =>
      withQuantity(
        cart,
        item.productId,
        Math.max(item.quantity, cart.find((row) => row.productId === item.productId)?.quantity ?? 0),
      ),
    account,
  )
}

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
