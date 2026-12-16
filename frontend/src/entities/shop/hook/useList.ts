import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api'
import type { List } from '../types'

export function useList<T>(resource: string) {
  return useQuery({
    queryKey: [resource],
    queryFn: async ({ signal }) => (await api<List<T>>('/' + resource, { signal })).items,
  })
}
