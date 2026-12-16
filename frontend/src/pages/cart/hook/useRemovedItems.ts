import { useState } from 'react'
import { shop } from '@/entities/shop'
import type { RemovedItem } from '../model/RemovedItem'

export function useRemovedItems() {
  const [removed, setRemoved] = useState<RemovedItem[]>([])

  function remove(item: RemovedItem) {
    shop.setQuantity(item.productId, 0)
    setRemoved((previous) => [...previous, item])
  }

  function restore(item: RemovedItem) {
    shop.setQuantity(item.productId, item.quantity)
    setRemoved((previous) => previous.filter((entry) => entry.productId !== item.productId))
  }

  return { removed, remove, restore }
}
