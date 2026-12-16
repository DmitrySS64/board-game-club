import type { Category, Product, ProductComment, Store, User } from './model.ts'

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

export const products: Product[] = [
  {
    id: 'p101', name: 'Лабиринт под городом', priceRub: 1490, categoryId: 'c1',
    description: 'Под старым городом раскинулась сеть тоннелей. Вы с друзьями спустились туда за потерянной картой, но за спиной захлопнулась дверь. До темноты осталось несколько ходов.\n\nКаждый ход открывайте новый участок лабиринта, передвигайте фишки и решайте, где зажечь фонарь. Победить можно только вместе. Найдите карту и выведите всех игроков к выходу, пока не погас свет.',
    minPlayers: 2, maxPlayers: 4, minDurationMinutes: 30, maxDurationMinutes: 45,
    minAge: 8, manufacturer: 'Клуб настолок', language: 'ru', status: 'published',
    contents: [
      { name: 'Игровое поле', quantity: 1 }, { name: 'Фишки игроков', quantity: 4 },
      { name: 'Карты тоннелей', quantity: 48 }, { name: 'Жетоны фонарей', quantity: 12 },
    ],
    photos: [{ id: 'p1', url: '/assets/p101.jpg', alt: 'Коробка игры «Лабиринт под городом»', sortOrder: 1 }],
    attachments: [
      { id: 'f1', title: 'Правила', kind: 'rules', language: 'ru', url: '/assets/rules-ru.pdf', mimeType: 'application/pdf' },
      { id: 'f2', title: 'Правила', kind: 'rules', language: 'en', url: '/assets/rules-en.pdf', mimeType: 'application/pdf' },
      { id: 'f3', title: 'Режим для двоих', kind: 'manual', language: 'ru', url: '/assets/duel.pdf', mimeType: 'application/pdf' },
    ],
  },
  {
    id: 'p102', name: 'Хранители леса', priceRub: 2290, categoryId: 'c4',
    description: 'Спасайте лес вместе. Стройте укрытия и помогайте зверям до наступления зимы.\n\nКаждый хранитель умеет делать что-то своё. Как распределить припасы и успеть до первого снега, решает вся команда. Можно сыграть в одиночку.',
    minPlayers: 1, maxPlayers: 4, minDurationMinutes: 40, maxDurationMinutes: 60,
    minAge: 10, manufacturer: 'Лесная тропа', language: 'ru', status: 'published',
    contents: [
      { name: 'Игровое поле', quantity: 1 }, { name: 'Фигурки животных', quantity: 12 },
      { name: 'Карты леса', quantity: 64 }, { name: 'Жетоны припасов', quantity: 24 },
    ],
    photos: [{ id: 'p2', url: '/assets/p102.jpg', alt: 'Коробка игры «Хранители леса»', sortOrder: 1 }],
    attachments: [],
  },
  {
    id: 'p103', name: 'Орбитальная станция', priceRub: 3190, categoryId: 'c3',
    description: 'Постройте станцию на орбите и первым отправьте экспедицию к далёкой планете.\n\nСобирайте экипаж, подключайте научные модули и планируйте запуски. Кислород и топливо на исходе, а следующий грузовой рейс прибудет через три хода.',
    minPlayers: 2, maxPlayers: 5, minDurationMinutes: 60, maxDurationMinutes: 90,
    minAge: 12, manufacturer: 'Первый ход', language: 'ru', status: 'published',
    contents: [
      { name: 'Планшеты станций', quantity: 5 }, { name: 'Карты модулей', quantity: 72 },
      { name: 'Фишки экипажа', quantity: 25 }, { name: 'Жетоны ресурсов', quantity: 60 },
    ],
    photos: [{ id: 'p3', url: '/assets/p103.jpg', alt: 'Коробка игры «Орбитальная станция»', sortOrder: 1 }],
    attachments: [],
  },
  {
    id: 'p104', name: 'Тайна маяка', priceRub: 1890, categoryId: 'c2',
    description: 'Найдите смотрителя маяка. У каждого игрока есть своя подсказка и повод что-то скрыть.',
    minPlayers: 3, maxPlayers: 8, minDurationMinutes: 20, maxDurationMinutes: 40,
    minAge: 12, manufacturer: 'Первый ход', language: 'en', status: 'hidden',
    contents: [{ name: 'Карты улик', quantity: 54 }],
    photos: [], attachments: [],
  },
]

export const customer: User = {
  id: 'u1', role: 'customer', name: 'Иван', email: 'ivan@example.com', phone: '+7 900 000-00-00',
}

export const comments: ProductComment[] = [
  {
    id: 'm2', productId: 'p101', userId: 'u2', authorName: 'Анна', createdAt: '2026-12-12T10:00:00Z',
    text: 'Играли втроём с сыном. На первую партию ушло 45 минут, а со второй уже успевали за полчаса.',
  },
  {
    id: 'm1', productId: 'p101', userId: 'u3', authorName: 'Михаил', createdAt: '2026-12-10T10:00:00Z',
    text: 'Для двоих советую отдельный режим из файлов игры. В нём приходится тщательнее выбирать маршрут.',
  },
]
