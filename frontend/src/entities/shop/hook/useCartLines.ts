import { calculateCart } from '../model/cart/calculateCart'
import { useShop } from './useShop'
import { useProducts } from './useProducts'

export function useCartLines() {
  const { cart } = useShop()
  const { data = [], error, isPending } = useProducts()
  return { ...calculateCart(cart, data), error, isPending }
}
