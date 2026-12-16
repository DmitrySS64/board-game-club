import { useMutation, useQueryClient } from '@tanstack/react-query'
import { adminQueries, placeOrder } from '@/entities/shop/api'

export function usePlaceOrder() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: placeOrder,
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: adminQueries.orders().queryKey, exact: true })
      void client.invalidateQueries({ queryKey: adminQueries.audit().queryKey, exact: true })
    },
  })
}
