import { z } from 'zod'

export const commentSchema = z.object({
  text: z.string().trim().min(1, 'Введите комментарий').max(2000, 'Не больше 2 000 символов'),
})

export type CommentValues = z.infer<typeof commentSchema>
