import type { CartItem } from '@/entities/shop'

export type RemovedItem = CartItem & { name: string }
