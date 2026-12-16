import { useMutation, useQueryClient } from '@tanstack/react-query'
import { commentQueries, postComment } from '@/entities/shop/api'
import type { CommentValues } from '../schema/commentSchema'

export function usePostComment(id: string, reset: () => void) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (values: CommentValues) => postComment(id, values),
    onSuccess: async () => {
      reset()
      await client.invalidateQueries({ queryKey: commentQueries.list(id).queryKey, exact: true })
    },
  })
}
