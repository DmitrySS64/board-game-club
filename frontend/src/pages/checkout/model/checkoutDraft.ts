import type { User } from '@/entities/shop'
import type { CheckoutFields } from '../schema/checkoutSchema'
import { resetOrderRequest } from './orderRequest'

// Черновик живёт только до обновления вкладки. При смене аккаунта заменяем контакты.
let draft: { owner?: string; city: string; fields: CheckoutFields } | undefined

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
  resetOrderRequest()
}
