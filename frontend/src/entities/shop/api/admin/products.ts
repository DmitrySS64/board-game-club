import { api } from '@/shared/api'
import type { Product } from '../../types'

const productsPath = '/admin/products'
const productPath = (id: string) => productsPath + '/' + encodeURIComponent(id)

export function createProduct(product: Omit<Product, 'id' | 'imageUrl'>) {
  return api<Product>(productsPath, { method: 'POST', body: JSON.stringify(product) })
}

export function setProductStatus(id: string, status: Product['status']) {
  return api<Product>(productPath(id), { method: 'PATCH', body: JSON.stringify({ status }) })
}

export function deleteProduct(id: string) {
  return api<void>(productPath(id), { method: 'DELETE' })
}
