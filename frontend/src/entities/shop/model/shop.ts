import { shopStore } from './state'
import { setSession, restore, logout } from './session'
import { setQuantity, clearCart } from './cart/cartActions'

function setCity(city: string) {
  localStorage.setItem('club.city', city)
  shopStore.setState((current) => ({ ...current, city }))
}

export const shop = { setSession, restore, logout, setCity, setQuantity, clearCart }
