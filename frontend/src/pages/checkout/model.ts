import { z } from 'zod'
import type { CartItem, User } from '@/entities/shop'
import { emailSchema, nameSchema, phoneSchema } from '@/entities/shop/contact'

export const checkoutSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: z.union([z.literal(''), phoneSchema]),
  storeId: z.string().min(1, 'Выберите магазин для самовывоза.'),
  paymentMethod: z.enum(['card', 'sbp', 'on_site']),
})

export type CheckoutFields = z.infer<typeof checkoutSchema>

// Черновик живёт только до обновления вкладки. При смене аккаунта заменяем контакты.
let draft: { owner?: string; city: string; fields: CheckoutFields } | undefined
let submitted: { fingerprint: string; requestId: string } | undefined

export function initialFields(user: User | null, city: string): CheckoutFields {
  const contacts = draft && draft.owner === user?.id ? draft.fields : user
  return {
    name: contacts?.name ?? '',
    email: contacts?.email ?? '',
    phone: contacts?.phone ?? '',
    storeId: draft?.city === city ? draft.fields.storeId : '',
    paymentMethod: draft?.fields.paymentMethod ?? 'on_site',
  }
}

export function rememberDraft(owner: string | undefined, city: string, fields: CheckoutFields) {
  draft = { owner, city, fields }
}

export function clearDraft() {
  draft = undefined
  submitted = undefined
}

export function orderRequest(fields: CheckoutFields, city: string, items: CartItem[], owner?: string) {
  const { name, email, phone, storeId, paymentMethod } = fields
  const body = {
    customer: { name, email, phone: phone || undefined },
    city,
    storeId,
    paymentMethod,
    items,
  }
  const fingerprint = JSON.stringify([owner, body])
  // Если ответ потерялся, повтор той же заявки не должен создать второй заказ.
  if (submitted?.fingerprint !== fingerprint) {
    const requestId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
      n.toString(16).padStart(2, '0'),
    ).join('')
    submitted = { fingerprint, requestId }
  }
  return { ...body, requestId: submitted.requestId }
}
