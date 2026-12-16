import type { Store } from '../types'
import { useList } from './useList'

export const useStores = () => useList<Store>('stores')
