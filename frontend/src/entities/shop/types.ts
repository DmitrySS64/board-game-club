export type User = { id: string; name: string; email: string; phone: string; role: 'admin' | 'customer' }
export type Session = { accessToken: string; user: User }
export type Store = {
  id: string
  name: string
  address: { city: string; street: string; building: string; details?: string }
  phone: string
  email: string
  hours: string
}
export type Category = { id: string; name: string; slug: string; parentId?: string | null }
export type Product = {
  id: string
  name: string
  description: string
  categoryId: string
  priceRub: number
  minPlayers: number
  maxPlayers: number
  minDurationMinutes: number
  maxDurationMinutes: number
  minAge: number
  manufacturer: string
  language: string
  contents: { name: string; quantity: number }[]
  imageUrl: string | null
  photos: { id: string; url: string; alt?: string; sortOrder: number }[]
  attachments: {
    id: string
    title: string
    kind: 'rules' | 'manual' | 'other'
    language?: string
    url: string
    mimeType: string
  }[]
  status: 'published' | 'hidden'
}
export type CartItem = { productId: string; quantity: number }
export type PaymentMethod = 'card' | 'sbp' | 'on_site'
export type Order = {
  id: string
  createdAt: string
  totalRub: number
  customer: { name: string; email: string; phone?: string }
  items: (CartItem & { productName: string; unitPriceRub: number; lineTotalRub: number })[]
  storeId?: string
  pickupAddress?: string
  paymentMethod?: PaymentMethod
}
export type AuditEvent = {
  id: string
  occurredAt: string
  action: 'cart_item_added' | 'order_created'
  productId?: string
  orderId?: string
  productName?: string
}
export type ProductComment = { id: string; authorName: string; createdAt: string; text: string }
export type List<T> = { items: T[] }
