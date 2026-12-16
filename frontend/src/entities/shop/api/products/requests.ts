import { api } from '@/shared/api'
import type { Product } from '../../types'
import { getList } from '../getList'

export function getProducts(filters: string, signal?: AbortSignal) {
  return getList<Product>(filters ? '/products?' + filters : '/products', signal)
}

export function getProduct(id: string, signal?: AbortSignal) {
  return api<Product>('/products/' + encodeURIComponent(id), { signal })
}
