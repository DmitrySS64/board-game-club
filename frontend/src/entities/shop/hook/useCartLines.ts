import { calculateCart } from '../model/cart/calculateCart'
import { useShop } from './useShop'
import { useQuery } from '@tanstack/react-query'
import { productQueries } from '../api/products/queries'

export function useCartLines() {
  const { cart } = useShop()
  const { data = [], error, isPending, refetch } = useQuery(productQueries.list())
  return { ...calculateCart(cart, data), error, isPending, refetch }
}
