import { z } from 'zod'
import { emailSchema, nameSchema, phoneSchema } from '@/entities/shop/schema/contact'
import { paymentMethods } from '../const/paymentMethods'

export const checkoutSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: z.union([z.literal(''), phoneSchema]),
  storeId: z.string().min(1, 'Выберите магазин для самовывоза.'),
  paymentMethod: z.enum(paymentMethods),
})

export type CheckoutFields = z.infer<typeof checkoutSchema>
