import { api } from '@/shared/api'
import type { Session, User } from '../../types'

type CustomerCredentials = {
  email: string
  password: string
  name?: string
  phone?: string
}

export function authenticateCustomer(values: CustomerCredentials, register: boolean) {
  return api<Session>(register ? '/customer/register' : '/customer/login', {
    method: 'POST',
    body: JSON.stringify(values),
  })
}

export function loginAdmin(values: { password: string }) {
  return api<Session>('/auth/login', { method: 'POST', body: JSON.stringify(values) })
}

export function getSession() {
  return api<{ user: User }>('/auth/session')
}

export function logoutSession() {
  return api<void>('/auth/logout', { method: 'POST' })
}
