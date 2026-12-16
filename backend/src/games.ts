import type { Product } from './model.ts'

// Снимок карточек Hobby World. Ссылки на конкретные издания приведены в README.
type Game = Omit<Product, 'photos' | 'attachments' | 'manufacturer' | 'language'>

function game(data: Game, guide?: string): Product {
  const { id, name } = data
  const attachments: Product['attachments'] = [{
    id: id + '-rules', title: 'Правила игры', kind: 'rules', language: 'ru',
    url: '/assets/' + id + '.pdf', mimeType: 'application/pdf',
  }]
  if (guide) {
    attachments.push({
      id: id + '-guide', title: guide, kind: 'manual', language: 'ru',
      url: '/assets/' + id + '-2.pdf', mimeType: 'application/pdf',
    })
  }
  return {
    ...data,
    manufacturer: 'Hobby World',
    language: 'ru',
    photos: [1, 2, 3].map(sortOrder => ({
      id: id + '-photo-' + sortOrder,
      url: '/assets/' + id + (sortOrder === 1 ? '' : '-' + sortOrder) + '.jpg',
      alt: sortOrder === 1 ? 'Коробка игры «' + name + '»' : '«' + name + '», фото ' + sortOrder,
      sortOrder,
    })),
    attachments,
  }
}

export const products: Product[] = [
  game({
    id: 'carcassonne', name: 'Каркассон', priceRub: 1290, categoryId: 'c1',
    description: 'Выкладывайте по одному квадрату земли, чтобы на столе вырос целый край с дорогами, городами и монастырями. Соседние участки должны продолжать рисунок друг друга.\n\nНа новом участке можно оставить своего подданного. Завершив дорогу или город, вы получаете очки и возвращаете фигурку в запас. На полях фигурки остаются до конца партии, так что важно вовремя решить, кого отправить туда работать.',
    minPlayers: 2, maxPlayers: 5, minDurationMinutes: 15, maxDurationMinutes: 30,
    minAge: 8, status: 'published',
    contents: [
      { name: 'Квадраты местности', quantity: 72 },
      { name: 'Фигурки подданных', quantity: 40 },
      { name: 'Дорожка подсчёта очков', quantity: 1 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }, 'Путеводитель по серии «Каркассон»'),
  game({
    id: 'svintus', name: 'Свинтус', priceRub: 499, categoryId: 'c2',
    description: 'Сбросьте последнюю карту раньше соперников. Выкладывайте карты по цвету или числу и следите за тем, что играют соседи.\n\nСпециальные карты могут развернуть ход игры или заставить соперника добрать карты. Когда на руках останется одна карта, не забудьте сказать «Свинтус!».',
    minPlayers: 2, maxPlayers: 10, minDurationMinutes: 10, maxDurationMinutes: 20,
    minAge: 5, status: 'published',
    contents: [
      { name: 'Карты с числами', quantity: 64 },
      { name: 'Специальные карты', quantity: 48 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }),
  game({
    id: 'chronicles-of-crime', name: 'Место преступления', priceRub: 2990, categoryId: 'c4',
    description: 'Расследуйте преступления в Лондоне вместе с друзьями или в одиночку. Выбирайте, кого опросить, какие улики изучить и в какой район отправиться за следующей подсказкой.\n\nДля игры понадобится смартфон или планшет с приложением «Место преступления». Сканируйте QR-коды на картах, чтобы задавать вопросы персонажам и проверять свои версии. На каждое действие уходит игровое время.',
    minPlayers: 1, maxPlayers: 4, minDurationMinutes: 60, maxDurationMinutes: 90,
    minAge: 12, status: 'published',
    contents: [
      { name: 'Карты персонажей', quantity: 55 },
      { name: 'Карты улик и особых предметов', quantity: 52 },
      { name: 'Планшеты экспертов', quantity: 4 },
      { name: 'Планшеты районов', quantity: 17 },
      { name: 'Поле для улик', quantity: 1 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }),
  game({
    id: 'ticket-to-ride-europe', name: 'Ticket to Ride: Европа', priceRub: 4990, categoryId: 'c3',
    description: 'Соединяйте города Европы железной дорогой. Собирайте карты вагонов и занимайте нужные перегоны, пока вас не опередили соперники.\n\nКаждый билет задаёт пару городов. За выполненный маршрут вы получите очки, а за незавершённый их потеряете. Вокзал поможет воспользоваться чужим перегоном, если прямой путь уже занят.',
    minPlayers: 2, maxPlayers: 5, minDurationMinutes: 30, maxDurationMinutes: 60,
    minAge: 8, status: 'published',
    contents: [
      { name: 'Карта Европы', quantity: 1 },
      { name: 'Вокзалы', quantity: 15 },
      { name: 'Вагончики', quantity: 240 },
      { name: 'Маркеры очков', quantity: 5 },
      { name: 'Карты составов', quantity: 110 },
      { name: 'Карты маршрутов', quantity: 46 },
      { name: 'Карты-памятки', quantity: 5 },
      { name: 'Бонусная карта «Европейский экспресс»', quantity: 1 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }),
  game({
    id: 'machi-koro', name: 'Мачи Коро', priceRub: 1490, categoryId: 'c1',
    description: 'Начните с пшеничного поля и пекарни и постройте город. Бросок кубика определит, какие предприятия принесут доход в этот ход.\n\nНа заработанные монеты можно открыть новое предприятие или построить достопримечательность. Некоторые заведения приносят доход даже в чужой ход. Побеждает тот, кто первым построит все свои достопримечательности.',
    minPlayers: 2, maxPlayers: 5, minDurationMinutes: 30, maxDurationMinutes: 45,
    minAge: 7, status: 'published',
    contents: [
      { name: 'Стартовые карты', quantity: 30 },
      { name: 'Карты резерва', quantity: 87 },
      { name: 'Монеты', quantity: 60 },
      { name: 'Кубики', quantity: 2 },
      { name: 'Правила игры', quantity: 1 },
      { name: 'Стартовые карты расширения', quantity: 15 },
      { name: 'Карты резерва расширения', quantity: 58 },
    ],
  }),
  game({
    id: 'cosmic-encounter', name: 'Космический контакт', priceRub: 5990, categoryId: 'c3',
    description: 'Возглавьте инопланетную цивилизацию и создайте пять колоний в звёздных системах соперников. У каждого народа есть способность, которая меняет общие правила игры.\n\nПри встрече с другим игроком можно договориться или вступить в конфликт. Обе стороны вправе позвать союзников, и иногда совместная экспедиция приносит победу сразу нескольким игрокам.',
    minPlayers: 3, maxPlayers: 5, minDurationMinutes: 60, maxDurationMinutes: 120,
    minAge: 14, status: 'published',
    contents: [
      { name: 'Корабли', quantity: 100 },
      { name: 'Гиперпространственные врата', quantity: 1 },
      { name: 'Варп', quantity: 1 },
      { name: 'Счётчики колоний', quantity: 5 },
      { name: 'Планеты игроков', quantity: 25 },
      { name: 'Сотворённая планета', quantity: 1 },
      { name: 'Листы пришельцев', quantity: 51 },
      { name: 'Карты вспышек', quantity: 52 },
      { name: 'Карты судьбы', quantity: 20 },
      { name: 'Космические карты', quantity: 72 },
      { name: 'Карты технологий', quantity: 20 },
      { name: 'Карты комбинаций', quantity: 34 },
      { name: 'Космические жетоны', quantity: 42 },
      { name: 'Жетоны мести', quantity: 7 },
      { name: 'Жетон «Лунная пушка»', quantity: 1 },
      { name: 'Жетон «Прометей»', quantity: 1 },
      { name: 'Пособие для начинающих', quantity: 1 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }, 'Пособие для начинающих'),
  game({
    id: 'bang', name: 'Бэнг!', priceRub: 1490, categoryId: 'c2',
    description: 'В городке на Диком Западе всем известен только шериф. Остальные игроки держат свои роли в секрете. По поступкам соседей за столом предстоит понять, кому можно доверять.\n\nПомощники защищают шерифа, бандиты пытаются его устранить, а ренегат стремится остаться единственным в игре. У каждого персонажа есть особая способность.',
    minPlayers: 4, maxPlayers: 7, minDurationMinutes: 20, maxDurationMinutes: 40,
    minAge: 8, status: 'published',
    contents: [
      { name: 'Карты ролей', quantity: 7 },
      { name: 'Карты персонажей', quantity: 16 },
      { name: 'Игровые карты', quantity: 80 },
      { name: 'Памятки', quantity: 7 },
      { name: 'Планшеты', quantity: 7 },
      { name: 'Жетоны патронов', quantity: 30 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }),
  game({
    id: 'loonacy', name: 'Loonacy', priceRub: 499, categoryId: 'c2',
    description: 'Ищите совпадения между картами на руке и на столе. На каждой карте два рисунка, и для хода достаточно совпадения одного из них.\n\nВсе играют одновременно. Пока вы ищете пару, соперник может закрыть подходящую картинку своей картой. Побеждает тот, кто первым останется с пустыми руками.',
    minPlayers: 2, maxPlayers: 5, minDurationMinutes: 5, maxDurationMinutes: 10,
    minAge: 8, status: 'hidden',
    contents: [
      { name: 'Карты', quantity: 100 },
      { name: 'Правила игры', quantity: 1 },
    ],
  }),
]
