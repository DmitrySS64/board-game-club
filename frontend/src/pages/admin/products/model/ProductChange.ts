import type { Product } from '@/entities/shop'

export type ProductChange =
  { id: string; action: 'delete' } | { id: string; action: 'setStatus'; status: Product['status'] }
