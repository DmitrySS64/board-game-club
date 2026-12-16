import { api, getToken, setToken } from '@/shared/api'
import type { Session, User } from '../types'
import { shopStore } from './state'
import { readCart, saveCart } from './cart/cartStorage'
import { mergeCart } from './cart/mergeCart'

export function setSession(session: Session | null) {
  const user = session?.user ?? null
  setToken(session?.accessToken ?? null)
  let cart = readCart(user)
  if (user?.role === 'customer') {
    cart = mergeCart(cart, readCart(null))
    saveCart(cart, user)
    saveCart([], null)
  }
  shopStore.setState((s) => ({ ...s, user, cart }))
}

export async function restore() {
  const token = getToken()
  if (!token) return
  const { user } = await api<{ user: User }>('/auth/session')
  if (getToken() === token) shopStore.setState((s) => ({ ...s, user, cart: readCart(user) }))
}

export async function logout() {
  try {
    await api('/auth/logout', { method: 'POST' })
  } catch {
    /* Выход на этом устройстве возможен и без сети. */
  }
  setSession(null)
}
