import type { Category } from '../types'
import { useList } from './useList'

export const useCategories = () => useList<Category>('categories')
