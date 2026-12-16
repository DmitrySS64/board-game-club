import { z } from 'zod'

z.config(z.locales.ru())
const title = z.string().trim().min(1).max(160)
const id = z.string().trim().min(1).max(128)
const email = z.email().max(254).toLowerCase()
const phone = z.string().trim().max(32)
  .regex(/^\+?[\d\s()-]+$/, 'Проверьте номер телефона')
  .refine(value => /^\d{10,15}$/.test(value.replace(/\D/g, '')), 'Укажите от 10 до 15 цифр')
const name = z.string().trim().min(1).max(100)
const password = z.string().min(6).max(128)

export const registration = z.object({ name, email, phone, password })
export const customerLogin = registration.pick({ email: true, password: true })
export const adminLogin = z.object({ password: z.string().min(1).max(256) })

export type User = Omit<z.infer<typeof registration>, 'password'> & {
  id: string
  role: 'customer' | 'admin'
}

export type Account = User & { passwordHash: string }
export type Category = { id: string; slug: string; name: string; parentId?: string }
export type Store = {
  id: string
  name: string
  address: { city: string; street: string; building: string; details?: string }
  phone: string
  email: string
  hours: string
}

const language = z.string().trim().min(1).max(20)
const photo = z.object({
  id,
  url: z.string().regex(/^\/assets\/(?:uploads\/)?[a-zA-Z0-9_-]+\.(?:png|webp|jpe?g)$/),
  alt: z.string().max(300).optional(),
  sortOrder: z.int().nonnegative(),
})
const attachment = z.object({
  id, title,
  kind: z.enum(['rules', 'manual', 'other']),
  language: language.optional(),
  url: z.string().regex(/^\/assets\/(?:uploads\/)?[a-zA-Z0-9_-]+\.pdf$/),
  mimeType: z.literal('application/pdf'),
})

export const productStatus = z.object({ status: z.enum(['published', 'hidden']) })
export const newProduct = z.object({
  name: title,
  description: z.string().trim().min(1).max(20000),
  categoryId: id,
  priceRub: z.int().min(1).max(10_000_000),
  minPlayers: z.int().min(1).max(100),
  maxPlayers: z.int().min(1).max(100),
  minDurationMinutes: z.int().min(1).max(1440),
  maxDurationMinutes: z.int().min(1).max(1440),
  minAge: z.int().min(0).max(99),
  manufacturer: title,
  language,
  contents: z.array(z.object({ name: title, quantity: z.int().min(1).max(9999) })).max(100).default([]),
  photos: z.array(photo).max(20).default([]),
  attachments: z.array(attachment).max(20).default([]),
  status: productStatus.shape.status.default('hidden'),
}).refine(value => value.maxPlayers >= value.minPlayers, {
  path: ['maxPlayers'], message: 'Максимум игроков меньше минимума',
}).refine(value => value.maxDurationMinutes >= value.minDurationMinutes, {
  path: ['maxDurationMinutes'], message: 'Максимальное время меньше минимального',
})

export type Product = z.infer<typeof newProduct> & { id: string }

export const newComment = z.object({ text: z.string().trim().min(1).max(2000) })
export type ProductComment = z.infer<typeof newComment> & {
  id: string
  productId: string
  userId: string
  authorName: string
  createdAt: string
}

export const newEvent = z.object({ action: z.literal('cart_item_added'), productId: id })
export type AuditEvent = { id: string; occurredAt: string } & (
  | { action: 'cart_item_added'; productId: string; productName: string }
  | { action: 'order_created'; orderId: string }
)

const line = z.object({ productId: id, quantity: z.int().min(1).max(99) })
export const newOrder = z.object({
  requestId: id,
  customer: z.object({ name, email, phone: phone.or(z.literal('')).optional() }),
  items: z.array(line).min(1).max(100)
    .refine(items => new Set(items.map(item => item.productId)).size === items.length, 'Товар указан дважды'),
  city: title.optional(),
  storeId: id.optional(),
  paymentMethod: z.enum(['card', 'sbp', 'on_site']).optional(),
}).refine(order => (!!order.storeId === !!order.city) && (!!order.city === !!order.paymentMethod), {
  path: ['storeId'], message: 'Укажите город, магазин и способ оплаты',
})

export type Order = Omit<z.infer<typeof newOrder>, 'items'> & {
  id: string
  userId?: string
  pickupAddress?: string
  createdAt: string
  totalRub: number
  items: (z.infer<typeof line> & {
    productName: string
    unitPriceRub: number
    lineTotalRub: number
  })[]
}
