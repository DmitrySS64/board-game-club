import type { Category, ProductComment, Store, User } from './model.ts'

export const categories: Category[] = [
  { id: 'c1', name: 'Семейные', slug: 'family' },
  { id: 'c2', name: 'Для компании', slug: 'party' },
  { id: 'c3', name: 'Стратегии', slug: 'strategy' },
  { id: 'c4', name: 'Кооперативные', slug: 'coop' },
]

export const stores: Store[] = [
  {
    id: 'tomsk-1', name: 'Клуб настолок на Ленина',
    address: { city: 'Томск', street: 'пр. Ленина', building: '42' },
    phone: '+7 000 000-00-01', email: 'tomsk-1@example.com', hours: '10:00–21:00',
  },
  {
    id: 'tomsk-2', name: 'Клуб настолок на Красноармейской',
    address: { city: 'Томск', street: 'ул. Красноармейская', building: '76' },
    phone: '+7 000 000-00-02', email: 'tomsk-2@example.com', hours: '09:00–20:00',
  },
  {
    id: 'nsk-1', name: 'Клуб настолок на Советской',
    address: { city: 'Новосибирск', street: 'ул. Советская', building: '18' },
    phone: '+7 000 000-00-03', email: 'nsk-1@example.com', hours: '10:00–21:00',
  },
]

export { products } from './games.ts'

export const customer: User = {
  id: 'u1', role: 'customer', name: 'Иван', email: 'ivan@example.com', phone: '+7 900 000-00-00',
}

export const comments: ProductComment[] = []
