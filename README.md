# board-game-club
Учебный проект по дисциплине "Основы веб-разработки". Представляет из себя сайт для сети магазинов настольных игр.

## Запуск в Docker

В корне репозитория выполните

```sh
docker compose up --build
```

Откройте [магазин](http://127.0.0.1:8080), [полигон UI-кита](http://127.0.0.1:8080/ui-kit) или [админку](http://127.0.0.1:8080/admin). Для остановки используйте `docker compose down`. Файлы магазина останутся в именованном томе `shop-data`. Порты и пароль можно переопределить в корневом файле `.env` по [примеру](.env.example).

[API в Docker](http://127.0.0.1:3001/api/health) доступен на порту 3001 компьютера. Так контейнеры можно запустить одновременно с локальной версией. У этих двух запусков разные каталоги данных.

## Локальная разработка

Для обоих проектов нужен Node.js 24 с npm. У каждого проекта свой `package.json` и файл фиксации версий. Из корня запустите в первом терминале

```sh
npm --prefix backend ci
npm --prefix backend run dev
```

Во втором терминале выполните

```sh
npm --prefix frontend ci
npm --prefix frontend run dev
```

Оставьте оба терминала открытыми. Перейдите на [витрину](http://127.0.0.1:5173), в [UI-кит](http://127.0.0.1:5173/ui-kit) или в [админку](http://127.0.0.1:5173/admin). Если порт занят, используйте адрес из строки `Local` в терминале Vite. Для локальной разработки в [настройках Vite](frontend/vite.config.ts) задан адрес `127.0.0.1`, поскольку на Windows имя `localhost` может указывать на недоступный адрес IPv6 `::1`.

Проверить [API напрямую](http://127.0.0.1:3000/api/health) и [через Vite](http://127.0.0.1:5173/api/health) можно в браузере. В обоих случаях ожидается `{"ok":true}`. Vite и Nginx передают запросы к `/api` и `/assets` бэкенду. При изменении порта API для Vite задайте переменную `API_TARGET`, например `http://127.0.0.1:3100`.

## Учебные аккаунты

| Доступ | Путь | Почта | Пароль |
| --- | --- | --- | --- |
| Покупатель | `/login` | `ivan@example.com` | `demo1234` |
| Администратор | `/admin/login` | Вход по паролю | `admin1234` |

Покупку можно оформить гостем. Для комментария нужен аккаунт покупателя. Пароли здесь демонстрационные. Используйте вымышленные контакты. Выбор карты, СБП или оплаты на месте записывается в заказ без списания денег.

## Как устроен магазин

- [Фронтенд](frontend/src) — SPA на React и TypeScript с Vite, React Router и Tailwind CSS. Интерфейс рассчитан на компьютер. Ориентир — [макеты в Figma](https://www.figma.com/design/hoDGEfQEnmnQXB6SSKpfHL?node-id=21-26).
- Слои FSD в `frontend/src` распределены по назначению. `app` задаёт маршруты и стили, `pages` собирает страницы, `widgets` отвечает за шапку и карточки, `features` — за добавление в корзину, `entities/shop` — за типы, состояние и запросы магазина, `shared` — за общие элементы, форматирование и HTTP-клиент.
- TanStack Query управляет данными API. TanStack Store хранит город, корзину и текущего пользователя. Корзины разделены по аккаунтам в localStorage. При входе одинаковые позиции объединяются по большему количеству. Синхронизации между устройствами нет.
- React Hook Form и Zod проверяют формы. В [общих компонентах](frontend/src/shared/ui) используются CVA, Radix UI и Lucide. Шрифт Inter собирается локально. На `/ui-kit` можно менять элементы форм, открывать модальное окно и проверять состояния карточек без изменения корзины.
- [Бэкенд](backend/README.md) — один процесс Node.js с Express и TypeScript. При первом запуске заполняет `backend/data` из [демонстрационных данных](backend/src/fixtures.ts). Пользователи, каталог, заказы, комментарии и журнал сохраняются в JSON. Фотографии и PDF издателя находятся в [backend/public/assets](backend/public/assets), загружаемые файлы — в `backend/data/uploads`. База данных не требуется.
- Вход выдаёт непрозрачный токен доступа. Клиент хранит его в sessionStorage и передаёт в `Authorization: Bearer`. Сервер проверяет роль для всех административных запросов. Выход отзывает токен. Через 24 часа или после перезапуска API нужно войти заново.

## Каталог игр

[Карточки игр](backend/src/games.ts) собраны по данным российского издателя Hobby World 16 декабря 2026 года. Названия, цены, возраст, длительность и число игроков взяты из карточек конкретных изданий. Комплектация сверена с ними, описания изложены своими словами. Категории выбраны для учебного магазина. Цены сохранены на дату сбора, наличие в магазине учебное.

| Карточка издателя | Страница магазина | Цена | Публикация |
| --- | --- | ---: | --- |
| [Каркассон](https://hobbyworld.ru/karkasson) | `/games/carcassonne` | 1290 ₽ | На витрине |
| [Свинтус](https://hobbyworld.ru/svintus) | `/games/svintus` | 499 ₽ | На витрине |
| [Место преступления](https://hobbyworld.ru/mesto-prestuplenija) | `/games/chronicles-of-crime` | 2990 ₽ | На витрине |
| [Ticket to Ride: Европа](https://hobbyworld.ru/ticket-to-ride-evropa) | `/games/ticket-to-ride-europe` | 4990 ₽ | На витрине |
| [Мачи Коро](https://hobbyworld.ru/machi-koro) | `/games/machi-koro` | 1490 ₽ | На витрине |
| [Космический контакт](https://hobbyworld.ru/kosmicheskij-kontakt) | `/games/cosmic-encounter` | 5990 ₽ | На витрине |
| [Бэнг!](https://hobbyworld.ru/bjeng) | `/games/bang` | 1490 ₽ | На витрине |
| [Loonacy](https://hobbyworld.ru/loonacy) | `/games/loonacy` | 499 ₽ | Скрыта для ЛБ 3–4 |

У каждой игры три фотографии и русские правила. К «Каркассону» приложен путеводитель по серии, к «Космическому контакту» — пособие для начинающих. Все 34 файла [лежат на сервере](backend/public/assets). Магазин работает без обращений к сайту издателя. Права на фотографии и материалы принадлежат их правообладателям.

При первом запуске со старым каталогом сервер [сохраняет копию исходных файлов](backend/README.md) и заменяет демонстрационные позиции. Новые игры получили свои идентификаторы. Старые позиции в корзине будут помечены как недоступные, история заказов сохранится.

## Где искать запросы фронтенда

Запросы магазина находятся в [entities/shop/api](frontend/src/entities/shop/api). Папки названы по данным, с которыми работают: товары, комментарии, категории, магазины, сессия, заказы, события и админка. В [shared/api](frontend/src/shared/api) лежит общий HTTP-клиент, который передаёт токен и приводит ошибки к общему формату.

- Чтение данных описывается через `queryOptions`. В файле `queries.ts` рядом находятся ключ кэша и функция загрузки. Например, `useQuery(productQueries.detail(id))` загружает карточку игры, а `productQueries.detail(id).queryKey` даёт ключ этой карточки. [Запросы товаров](frontend/src/entities/shop/api/products/queries.ts)
- Страница каталога управляет параметрами URL и подбирает игры из других категорий при пустой выдаче. Каталог без фильтров использует тот же ключ, что главная и корзина. Параметр сортировки обрабатывается в интерфейсе. [Каталог](frontend/src/pages/catalog/hook/useCatalogResults.ts)
- Запись данных выполняют именованные функции, например `postComment`, `placeOrder` и `setProductStatus`. Код сценария вызывает их и обновляет нужные записи кэша через те же фабрики. Например, отправка комментария обновляет комментарии только этой игры, а оформление заказа обновляет список заказов и журнал. [Комментарий](frontend/src/pages/game/hook/usePostComment.ts) · [Заказ](frontend/src/pages/checkout/api/usePlaceOrder.ts)

[Руководство FSD](https://fsd.how/docs/guides/tech/with-react-query/) · [Пример React Router и TanStack Query](https://github.com/KevinVandy/react-data-fetching/tree/main/apps/1-csr/1-5-vite-react-router-react-query-query-options)

## Где искать код фронтенда

**Один компонент — один файл.** Имя файла совпадает с именем компонента. Например, карточка в каталоге находится в [GameCard.tsx](frontend/src/widgets/game/component/GameCard.tsx). Так её можно найти по имени из JSX. В `index.ts` остаются только экспорты.

| Что изменить | С чего начать |
| --- | --- |
| Адрес страницы и доступ к ней | [Маршруты](frontend/src/app/router.tsx), [проверка доступа администратора](frontend/src/app/component/AdminGuard.tsx) |
| Шапка, поиск, меню аккаунта, выбор города | [ShopLayout](frontend/src/widgets/layout/component/ShopLayout.tsx) и [его части](frontend/src/widgets/layout/component) |
| Кнопка, варианты оформления и свойства | [Папка button](frontend/src/shared/ui/button) |
| Главная страница и игра недели | [HomePage](frontend/src/pages/home/component/HomePage.tsx), [FeaturedGame](frontend/src/pages/home/component/FeaturedGame.tsx) |
| Фильтры каталога | [Интерфейс](frontend/src/pages/catalog/component/CatalogFilters.tsx), [параметры URL](frontend/src/pages/catalog/hook/useCatalogFilters.ts), [расчёт фильтров](frontend/src/pages/catalog/lib) |
| Галерея, описание, файлы и отзывы | [GamePage](frontend/src/pages/game/component/GamePage.tsx) и [её части](frontend/src/pages/game/component) |
| Вход и регистрация | [Формы](frontend/src/pages/auth/component), [обработка формы](frontend/src/pages/auth/hook/useAuthForm.ts), [сессия](frontend/src/entities/shop/model/session.ts) |
| Корзина и оформление | [Строка корзины](frontend/src/pages/cart/component/CartRow.tsx), [расчёты и хранение](frontend/src/entities/shop/model/cart), [форма заказа](frontend/src/pages/checkout/component/CheckoutForm.tsx) |
| Управление каталогом | [Список товаров](frontend/src/pages/admin/products), [форма нового товара](frontend/src/pages/admin/new-product) |
| Примеры всех элементов интерфейса | [Разделы UI-кита](frontend/src/pages/ui-kit/component) |

У каждой страницы есть папка `component`. Локальные хуки живут в `hook`, правила проверки полей в `schema`, вычисления в `lib`, данные и типы в `model`, константы в `const`. Создавайте только нужные папки. Например, [страница каталога](frontend/src/pages/catalog/component/CatalogPage.tsx) собирает панель фильтров, заголовок и результаты. За обновление параметров отвечает отдельный хук.

Внутри раздела используйте прямые относительные импорты, снаружи — его публичный экспорт, например `import { GameCard } from '@/widgets/game'`. Общие элементы интерфейса лежат в [shared/ui](frontend/src/shared/ui). Компоненты, которым нужны данные магазина и которые используются на нескольких страницах, лежат в [widgets](frontend/src/widgets).

Команда `npm --prefix frontend test` запускает [проверку структуры компонентов](frontend/src/app/test/componentFiles.test.ts) вместе с остальными тестами. Файлы `main.tsx` и `app/router.tsx` запускают приложение и задают маршруты. В них нет объявлений компонентов.

## Показ лабораторных

| ЛБ | Где проверить |
| --- | --- |
| 1 | `/catalog?players=4` — фильтры, поиск, пустая выдача. В `/games/carcassonne` доступны правила, комплектация, обсуждение и кнопка покупки. |
| 2 | `/cart` и `/checkout` — количество, отмена удаления, проверка контактов, выбор магазина после смены города, номер заказа. |
| 3–4 | `/admin/products` и `/admin/products/new` — скрытые игры, загрузка фотографий и PDF, публикация, скрытие и удаление с подтверждением. |
| 5 | `/admin/orders` — раскрытие состава заказа. Цены и названия сохранены на момент покупки. |
| 6 | `/admin/audit` — события добавления в корзину и оформления заказа в томском времени. Файл журнала — `backend/data/audit.json`. |
| 7 | Откройте `/admin/orders` без входа. После проверки пароля откроется запрошенный раздел. После выхода прямой адрес снова требует входа. |
| 8 | В режиме разработки поставьте точку останова в [calculateCart](frontend/src/entities/shop/model/cart/calculateCart.ts) перед расчётом `lineTotalRub`. Измените количество экземпляров «Мачи Коро» с 2 на 3 и пошагово проверьте изменение суммы с 2 980 до 4 470 ₽. |

## Проверки

После установки зависимостей из корня доступны

```sh
npm --prefix backend run build
npm --prefix backend test
npm --prefix frontend run build
npm --prefix frontend test
```

Для браузерных тестов в PowerShell с установленным Edge выполните

```powershell
$env:BROWSER_CHANNEL = 'msedge'
npm --prefix frontend run test:e2e
```

Также можно установить Chromium командой `npx playwright install chromium` из каталога `frontend` и запускать тесты без переменной `BROWSER_CHANNEL`. Playwright поднимает изолированные серверы на портах 4175 и 4300 и записывает данные во временную папку. Для проверки готовых сборок после обеих команд `build` задайте `TEST_PREVIEW=1`.
