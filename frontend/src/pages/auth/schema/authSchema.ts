import { z } from 'zod'
import { nameSchema, emailSchema, phoneSchema } from '@/entities/shop/schema/contact'

const password = z.string().min(6, 'Не меньше 6 символов').max(128, 'Допустимо не больше 128 символов')

export function authSchema(create: boolean) {
  return z.object({
    email: emailSchema,
    password,
    name: create ? nameSchema : z.string().optional(),
    phone: create ? phoneSchema : z.string().optional(),
  })
}
