import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, type TestContext } from 'node:test'
import { createApp } from '../src/app.ts'
import type { Product } from '../src/model.ts'

async function openApi(t: TestContext, dataDir = mkdtempSync(join(tmpdir(), 'board-game-club-'))) {
  const app = createApp({ dataDir, adminPassword: 'local-admin-test' })
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const base = 'http://127.0.0.1:' + address.port

  async function send(
    method: string, url: string, status = 200, body?: unknown, token?: string,
  ) {
    const headers = new Headers()
    if (token) headers.set('Authorization', 'Bearer ' + token)
    const multipart = body instanceof FormData
    if (!multipart && body !== undefined) headers.set('Content-Type', 'application/json')
    const response = await fetch(base + '/api' + url, {
      method, headers, body: multipart ? body : JSON.stringify(body),
    })
    const result = status === 204 ? null : await response.json()
    assert.equal(response.status, status, method + ' ' + url + ' ' + JSON.stringify(result))
    if (status >= 400) assert.ok(result.error.message)
    return result
  }

  return {
    send,
    get: (url: string, token?: string, status = 200) => send('GET', url, status, undefined, token),
    admin: async () => (await send('POST', '/auth/login', 200, { password: 'local-admin-test' })).accessToken,
    base, dataDir,
  }
}

test('Витрина скрывает черновики и поддерживает фильтры', async t => {
  const { get } = await openApi(t)
  async function ids(query: string) {
    const { items }: { items: Product[] } = await get('/products' + query)
    return items.map(game => game.id)
  }
  assert.deepEqual(await get('/health'), { ok: true })
  assert.equal((await get('/categories')).items.length, 4)
  assert.deepEqual(await ids(''), [
    'carcassonne', 'svintus', 'chronicles-of-crime', 'ticket-to-ride-europe',
    'machi-koro', 'cosmic-encounter', 'bang',
  ])
  assert.deepEqual(await ids('?category=family&players=6'), [])
  assert.deepEqual(await ids('?players=4&durationMin=45&durationMax=60'), [
    'chronicles-of-crime', 'ticket-to-ride-europe', 'machi-koro', 'cosmic-encounter',
  ])
  assert.deepEqual(await ids('?language=ru&priceMin=1500&priceMax=3000'), ['chronicles-of-crime'])
  assert.deepEqual(await ids('?players=10&players=1&minAge=12'), ['chronicles-of-crime'])
  assert.deepEqual(await ids('?q=КАРКАС&manufacturer=Hobby+World'), ['carcassonne'])
  await get('/products?priceMin=2000&priceMax=1500', undefined, 400)
  await get('/products/loonacy', undefined, 404)
  await get('/products/loonacy/comments', undefined, 404)
  assert.equal((await get('/stores?city=Томск')).items.length, 2)
  assert.equal((await get('/stores?city=Новосибирск')).items.length, 1)
})

test('У всех игр есть локальная галерея и правила в PDF', async t => {
  const { get, admin, base } = await openApi(t)
  const { items }: { items: (Product & { imageUrl: string })[] } = await get('/admin/products', await admin())
  assert.equal(items.length, 8)
  for (const game of items) {
    const path = '/assets/' + game.id
    assert.equal(game.manufacturer, 'Hobby World')
    assert.equal(game.language, 'ru')
    assert.equal(game.imageUrl, path + '.jpg')
    assert.deepEqual(game.photos.map(f => f.url), [path + '.jpg', path + '-2.jpg', path + '-3.jpg'])
    const pdfs = [path + '.pdf']
    if (['carcassonne', 'cosmic-encounter'].includes(game.id)) pdfs.push(path + '-2.pdf')
    assert.deepEqual(game.attachments.map(f => f.url), pdfs)
    if (game.status === 'published') assert.deepEqual(await get('/products/' + game.id), game)
    for (const file of [...game.photos, ...game.attachments]) {
      const response = await fetch(base + file.url)
      assert.equal(response.status, 200, file.url)
      const bytes = Buffer.from(await response.arrayBuffer())
      if (file.url.endsWith('.pdf')) {
        assert.equal(response.headers.get('content-type'), 'application/pdf', file.url)
        assert.equal(bytes.toString('ascii', 0, 5), '%PDF-', file.url)
      } else {
        assert.equal(response.headers.get('content-type'), 'image/jpeg', file.url)
        assert.equal(bytes.toString('hex', 0, 3), 'ffd8ff', file.url)
      }
    }
  }
})

test('Токен покупателя, регистрация, комментарии и выход', async t => {
  const { send, get, dataDir } = await openApi(t)
  const credentials = { email: 'test@example.com', password: 'secret12' }
  const details = { ...credentials, phone: '+7 900 000-00-01', name: 'Дарья', role: 'admin' }
  const { accessToken, user } = await send('POST', '/customer/register', 201, details)
  assert.equal(user.role, 'customer')
  assert.ok(!('passwordHash' in user))
  assert.ok(!readFileSync(join(dataDir, 'users.json'), 'utf8').includes(credentials.password))
  await send('POST', '/customer/register', 409, details)
  await get('/admin/orders', accessToken, 403)
  const commentPath = '/products/carcassonne/comments'
  assert.deepEqual((await get(commentPath)).items, [])
  await send('POST', commentPath, 401, { text: 'Текст' })
  await send('POST', commentPath, 400, { text: '   ' }, accessToken)
  const comment = await send('POST', commentPath, 201, { text: 'Отличная игра', authorName: 'Иван' }, accessToken)
  assert.equal(comment.authorName, 'Дарья')
  assert.deepEqual((await get(commentPath)).items[0], comment)
  assert.deepEqual((await get('/auth/session', accessToken)).user, user)
  await send('POST', '/customer/logout', 204, undefined, accessToken)
  await get('/customer/me', accessToken, 401)
  const loggedIn = await send('POST', '/customer/login', 200, credentials)
  assert.notEqual(loggedIn.accessToken, accessToken)
  assert.deepEqual(await get('/customer/me', loggedIn.accessToken), user)
})

test('Администратор управляет видимостью и загружает файлы только после входа', async t => {
  const { send, get, admin, base } = await openApi(t)
  await get('/admin/products', undefined, 401)
  await send('POST', '/admin/uploads', 401)
  await send('POST', '/auth/login', 401, { password: 'invalid' })
  const token = await admin()
  const hidden = await get('/admin/products?status=hidden', token)
  assert.equal(hidden.items[0].id, 'loonacy')

  const invalid = new FormData()
  invalid.append('file', new Blob(['текст вместо фото'], { type: 'image/png' }), 'picture.png')
  await send('POST', '/admin/uploads', 400, invalid, token)
  const form = new FormData()
  const bytes = readFileSync('public/assets/loonacy.jpg')
  form.append('file', new Blob([bytes], { type: 'image/jpeg' }), 'game.jpg')
  const { url } = await send('POST', '/admin/uploads', 201, form, token)
  assert.ok(url.startsWith('/assets/uploads/'))
  assert.deepEqual(Buffer.from(await (await fetch(base + url)).arrayBuffer()), bytes)

  const game = { ...hidden.items[0], photos: [{ id: 'm', sortOrder: 1, url }] }
  await send('POST', '/admin/products', 400, { ...game, minPlayers: 12, maxPlayers: 1 }, token)
  await send('POST', '/admin/products', 400, { ...game, priceRub: -100 }, token)
  const created = await send('POST', '/admin/products', 201, game, token)
  assert.notEqual(created.id, game.id)
  await get('/products/' + created.id, undefined, 404)
  await send('PATCH', '/admin/products/' + created.id, 200, { status: 'published' }, token)
  assert.equal((await get('/products/' + created.id)).imageUrl, url)
  await send('DELETE', '/admin/products/' + created.id, 204, undefined, token)
  await get('/products/' + created.id, undefined, 404)
  await send('POST', '/auth/logout', 204, undefined, token)
  await get('/admin/products', token, 401)
})

test('Заказ проверяет адрес, цены и количество. Повтор, удаление игры и перезапуск сохраняют историю', async t => {
  const { send, get, admin, dataDir } = await openApi(t)
  const token = await admin()
  const { accessToken, user } = await send('POST', '/customer/login', 200, {
    email: 'ivan@example.com', password: 'demo1234',
  })
  const request = {
    requestId: 'test-1', customer: { name: user.name, email: user.email, phone: '' },
    items: [{ productId: 'machi-koro', quantity: 2, unitPriceRub: 0 }],
    storeId: 'tomsk-1', city: 'Томск', paymentMethod: 'sbp', totalRub: 0, userId: 'invalid',
  }
  await send('POST', '/orders', 400, { ...request, city: 'Новосибирск' })
  await send('POST', '/orders', 400, { ...request, items: [] })
  await send('POST', '/orders', 400, { ...request, items: [{ productId: 'machi-koro', quantity: 0 }] })
  await send('POST', '/orders', 409, { ...request, items: [{ productId: 'loonacy', quantity: 1 }] })
  await send('POST', '/events', 201, { productId: 'machi-koro', action: 'cart_item_added' })
  const order = await send('POST', '/orders', 201, request, accessToken)
  assert.equal(order.userId, user.id)
  assert.equal(order.totalRub, 2980)
  assert.equal(order.pickupAddress, 'Томск, пр. Ленина, 42')
  await send('POST', '/orders', 409, { ...request, paymentMethod: 'card' }, accessToken)
  await send('DELETE', '/admin/products/machi-koro', 204, undefined, token)
  assert.deepEqual(await send('POST', '/orders', 200, request, accessToken), order)
  assert.equal((await get('/admin/orders', token)).items.length, 1)

  const restarted = await openApi(t, dataDir)
  await restarted.get('/admin/orders', token, 401)
  const newToken = await restarted.admin()
  const events = (await restarted.get('/admin/audit', newToken)).items
  assert.equal(events.length, 2)
  assert.equal(events[0].orderId, order.id)
  assert.equal(events[1].productName, 'Мачи Коро')
  assert.deepEqual((await restarted.get('/admin/orders', newToken)).items[0], order)
  await restarted.get('/products/machi-koro', undefined, 404)
})

test('Гостевое оформление без профиля и самовывоза', async t => {
  const { send } = await openApi(t)
  const request = {
    requestId: 'guest-1', customer: { name: 'Анна', email: 'anna@example.com' },
    items: [{ productId: 'svintus', quantity: 1 }],
  }
  const order = await send('POST', '/orders', 201, request)
  assert.equal(order.totalRub, 499)
  assert.equal(order.userId, undefined)
  assert.deepEqual(await send('POST', '/orders', 200, request), order)
})
