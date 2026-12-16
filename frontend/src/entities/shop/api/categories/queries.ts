import { queryOptions } from '@tanstack/react-query'
import type { Category } from '../../types'
import { getList } from '../getList'

export const categoryQueries = {
  list: () =>
    queryOptions({
      queryKey: ['categories', 'list'] as const,
      queryFn: ({ signal }) => getList<Category>('/categories', signal),
    }),
}
