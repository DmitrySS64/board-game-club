import { useQuery } from '@tanstack/react-query'
import type { List } from '@/entities/shop'
import { api } from '@/shared/api'

export function useAdminList<T>(resource: 'products' | 'orders' | 'audit') {
  return useQuery({
    queryKey: ['admin', resource],
    queryFn: async ({ signal }) => (await api<List<T>>(`/admin/${resource}`, { signal })).items,
    staleTime: 0,
    retry: false,
  })
}
