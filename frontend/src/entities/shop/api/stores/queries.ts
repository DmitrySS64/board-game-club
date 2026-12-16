import { queryOptions } from '@tanstack/react-query'
import type { Store } from '../../types'
import { getList } from '../getList'

export const storeQueries = {
  list: () =>
    queryOptions({
      queryKey: ['stores', 'list'] as const,
      queryFn: ({ signal }) => getList<Store>('/stores', signal),
    }),
}
