import type { PaymentMethod } from '@/entities/shop'

export const paymentMethods = ['card', 'sbp', 'on_site'] as const satisfies readonly PaymentMethod[]
