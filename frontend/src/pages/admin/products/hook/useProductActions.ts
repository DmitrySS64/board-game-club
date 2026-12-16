import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { Product } from '@/entities/shop'
import { invalidateProducts } from '../../common/lib/invalidateProducts'
import { updateProduct } from '../lib/updateProduct'

export function useProductActions() {
  const client = useQueryClient()
  const [selected, setSelected] = useState<Product | null>(null)

  const update = useMutation({
    mutationFn: updateProduct,
    onSuccess: async () => {
      setSelected(null)
      await invalidateProducts(client)
    },
  })

  function toggleStatus(product: Product) {
    update.mutate({
      action: 'setStatus',
      id: product.id,
      status: product.status === 'published' ? 'hidden' : 'published',
    })
  }

  function requestDelete(product: Product) {
    update.reset()
    setSelected(product)
  }

  function cancelDelete() {
    if (!update.isPending) {
      setSelected(null)
      update.reset()
    }
  }

  function confirmDelete() {
    if (selected) update.mutate({ action: 'delete', id: selected.id })
  }

  return {
    selected,
    toggleStatus,
    requestDelete,
    cancelDelete,
    confirmDelete,
    isPending: update.isPending,
    error: update.error?.message,
  }
}
