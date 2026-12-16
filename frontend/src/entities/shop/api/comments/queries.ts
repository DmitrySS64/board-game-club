import { queryOptions } from '@tanstack/react-query'
import { getComments } from './requests'

export const commentQueries = {
  list: (productId: string) =>
    queryOptions({
      queryKey: ['comments', productId] as const,
      queryFn: ({ signal }) => getComments(productId, signal),
    }),
}
