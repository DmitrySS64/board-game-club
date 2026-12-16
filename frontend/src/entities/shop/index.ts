import { Store as State, useStore } from '@tanstack/react-store'
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { api, getToken, setToken } from '@/shared/api'
import { mergeCart, calculateCart, withQuantity } from './cart'
import type { CartItem, User, Product, Category, Session, Store, List } from './types'
export type * from './types'

const cartSchema = z.array(
  z.object({ productId: z.string(), quantity: z.number().int().min(1).max(99) }),
)
const cartKey = (user: User | null) => 'club.cart.' + (user?.role === 'customer' ? user.id : 'guest')
function readCart(user: User | null): CartItem[] {
  try {
    return cartSchema.parse(JSON.parse(localStorage.getItem(cartKey(user)) || '[]'))
  } catch {
    return []
  }
}
function saveCart(cart: CartItem[], user: User | null) {
  localStorage.setItem(cartKey(user), JSON.stringify(cart))
}
type StateData = { user: User | null; city: string; cart: CartItem[] }
const state = new State<StateData>({
  user: null,
  city: localStorage.getItem('club.city') || 'Томск',
  cart: readCart(null),
})
export const useShop = () => useStore(state)

function setSession(session: Session | null) {
  const user = session?.user ?? null
  setToken(session?.accessToken ?? null)
  let cart = readCart(user)
  if (user?.role === 'customer') {
    cart = mergeCart(cart, readCart(null))
    saveCart(cart, user)
    saveCart([], null)
  }
  state.setState((s) => ({ ...s, user, cart }))
}
function updateCart(cart: CartItem[]) {
  saveCart(cart, state.state.user)
  state.setState((s) => ({ ...s, cart }))
}
export const shop = {
  setSession,
  async restore() {
    const token = getToken()
    if (!token) return
    const { user } = await api<{ user: User }>('/auth/session')
    if (getToken() === token) state.setState((s) => ({ ...s, user, cart: readCart(user) }))
  },
  async logout() {
    try {
      await api('/auth/logout', { method: 'POST' })
    } catch {
      /* Выход на этом устройстве возможен и без сети. */
    }
    setSession(null)
  },
  setCity(city: string) {
    localStorage.setItem('club.city', city)
    state.setState((s) => ({ ...s, city }))
  },
  setQuantity(productId: string, quantity: number) {
    const old = state.state.cart.find((i) => i.productId === productId)?.quantity ?? 0
    updateCart(withQuantity(state.state.cart, productId, quantity))
    if (quantity > old && old < 99)
      void api('/events', {
        method: 'POST',
        body: JSON.stringify({ action: 'cart_item_added', productId }),
      }).catch(() => console.warn('Событие корзины не записано'))
  },
  clearCart() {
    updateCart([])
  },
}
function useList<T>(resource: string) {
  return useQuery({
    queryKey: [resource],
    queryFn: async ({ signal }) => (await api<List<T>>('/' + resource, { signal })).items,
  })
}
export const useProducts = () => useList<Product>('products')
export const useCategories = () => useList<Category>('categories')
export const useStores = () => useList<Store>('stores')
export function useCartLines() {
  const { cart } = useShop()
  const { data = [], error, isPending } = useProducts()
  return { ...calculateCart(cart, data), error, isPending }
}
