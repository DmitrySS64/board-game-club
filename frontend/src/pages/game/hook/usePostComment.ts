import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ProductComment } from '@/entities/shop'
import { api } from '@/shared/api'
import type { CommentValues } from '../schema/commentSchema'

export function usePostComment(id: string, reset: () => void) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (values: CommentValues) =>
      api<ProductComment>('/products/' + id + '/comments', {
        method: 'POST',
        body: JSON.stringify(values),
      }),
    onSuccess: async () => {
      reset()
      await client.invalidateQueries({ queryKey: ['comments', id] })
    },
  })
}
