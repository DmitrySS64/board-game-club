import { useQuery } from '@tanstack/react-query'
import type { List, ProductComment } from '@/entities/shop'
import { api } from '@/shared/api'

export function useGameComments(id: string, enabled: boolean) {
  const url = '/products/' + encodeURIComponent(id) + '/comments'
  return useQuery({
    queryKey: ['comments', id],
    queryFn: async ({ signal }) => (await api<List<ProductComment>>(url, { signal })).items,
    enabled,
  })
}
