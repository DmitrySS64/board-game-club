import { afterEach, describe, expect, it } from 'vitest'
import type { User } from '@/entities/shop'
import { checkoutSchema, clearDraft, initialFields, orderRequest, rememberDraft } from './index'

const customer: User = {
  id: 'u1',
  role: 'customer',
  name: 'Иван',
  email: 'ivan@example.com',
  phone: '+7 900 000-00-00',
}
const fields = {
  ...initialFields(customer, 'Томск'),
  storeId: 'tomsk-1',
  paymentMethod: 'sbp' as const,
}
const items = [{ productId: 'machi-koro', quantity: 2 }]

afterEach(clearDraft)

describe('Оформление заказа', () => {
  it('подставляет профиль и не меняет его при корректировке заказа', () => {
    const profile = initialFields(customer, 'Томск')
    expect(profile.email).toBe(customer.email)
    const updated = { ...fields, email: 'other@example.com' }
    rememberDraft(customer.id, 'Томск', updated)
    expect(initialFields(customer, 'Томск')).toEqual(updated)
    expect(customer.email).toBe('ivan@example.com')
    expect(initialFields(null, 'Томск').email).toBe('')
  })

  it('после смены города сбрасывает только адрес', () => {
    rememberDraft(customer.id, 'Томск', fields)
    expect(initialFields(customer, 'Новосибирск')).toEqual({ ...fields, storeId: '' })
  })

  it('отклоняет некорректные данные и разрешает гостю не указывать телефон', () => {
    expect(checkoutSchema.safeParse({ ...fields, email: 'ivan.example.com' }).success).toBe(false)
    expect(checkoutSchema.safeParse({ ...fields, phone: '+7' }).success).toBe(false)
    expect(checkoutSchema.safeParse({ ...fields, storeId: '' }).success).toBe(false)
    expect(checkoutSchema.safeParse({ ...fields, phone: '' }).success).toBe(true)
  })

  it('использует прежний ключ только для повтора исходного заказа', () => {
    const first = orderRequest(fields, 'Томск', items, customer.id)
    expect(orderRequest({ ...fields }, 'Томск', [...items], customer.id).requestId).toBe(first.requestId)
    expect(
      orderRequest(fields, 'Томск', [{ ...items[0], quantity: 3 }], customer.id).requestId,
    ).not.toBe(first.requestId)
    clearDraft()
    expect(orderRequest(fields, 'Томск', items, customer.id).requestId).not.toBe(first.requestId)
  })
})
