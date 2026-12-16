import { useStore } from '@tanstack/react-store'
import { shopStore } from '../model/state'

export const useShop = () => useStore(shopStore)
