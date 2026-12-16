import { Store } from '@tanstack/react-store'
import type { CartItem, User } from '../types'
import { readCart } from './cart/cartStorage'

type StateData = { user: User | null; city: string; cart: CartItem[] }
export const shopStore = new Store<StateData>({
  user: null,
  city: localStorage.getItem('club.city') || 'Томск',
  cart: readCart(null),
})
