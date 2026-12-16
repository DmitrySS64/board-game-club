import type { Product } from '../types'
import { useList } from './useList'

export const useProducts = () => useList<Product>('products')
