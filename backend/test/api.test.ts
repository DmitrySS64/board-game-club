import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, type TestContext } from 'node:test'
import { createApp } from '../src/app.ts'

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

test('Витрина скрывает черновики, поддерживает фильтры и отдаёт файлы с этого же сервера', async t => {
  const { get, base } = await openApi(t)
  assert.deepEqual(await get('/health'), { ok: true })
  assert.equal((await get('/categories')).items.length, 4)
  assert.equal((await get('/products')).items.length, 3)
  assert.equal((await get('/products?category=family&players=5')).items.length, 0)
  assert.equal((await get('/products?players=4&durationMin=45&durationMax=60')).items.length, 3)
  assert.equal((await get('/products?language=ru&priceMin=1500&priceMax=3000')).items[0].id, 'p102')
  assert.equal((await get('/products?players=5&players=1&minAge=12')).items[0].id, 'p103')
  assert.equal((await get('/products?q=ЛАБИРИНТ&manufacturer=Клуб+настолок')).items[0].id, 'p101')
  await get('/products?priceMin=2000&priceMax=1500', undefined, 400)
  await get('/products/p104', undefined, 404)
  await get('/products/p104/comments', undefined, 404)
  assert.equal((await get('/stores?city=Томск')).items.length, 2)
  assert.equal((await get('/stores?city=Новосибирск')).items.length, 1)
  const game = await get('/products/p101')
  assert.equal(game.attachments.length, 3)
  for (const file of [...game.photos, ...game.attachments]) {
    const response = await fetch(base + file.url)
    assert.equal(response.status, 200)
    assert.ok((await response.arrayBuffer()).byteLength > 0)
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
  const commentPath = '/products/p101/comments'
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
  assert.equal(hidden.items[0].id, 'p104')

  const invalid = new FormData()
  invalid.append('file', new Blob(['текст вместо фото'], { type: 'image/png' }), 'picture.png')
  await send('POST', '/admin/uploads', 400, invalid, token)
  const form = new FormData()
  const bytes = readFileSync('public/assets/p102.jpg')
  form.append('file', new Blob([bytes], { type: 'image/jpeg' }), 'game.jpg')
  const { url } = await send('POST', '/admin/uploads', 201, form, token)
  assert.ok(url.startsWith('/assets/uploads/'))
  assert.deepEqual(Buffer.from(await (await fetch(base + url)).arrayBuffer()), bytes)

  const game = { ...hidden.items[0], name: 'Тестовая игра', photos: [{ id: 'm', sortOrder: 1, url }] }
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
    items: [{ productId: 'p101', quantity: 2, unitPriceRub: 0 }],
    storeId: 'tomsk-1', city: 'Томск', paymentMethod: 'sbp', totalRub: 0, userId: 'invalid',
  }
  await send('POST', '/orders', 400, { ...request, city: 'Новосибирск' })
  await send('POST', '/orders', 400, { ...request, items: [] })
  await send('POST', '/orders', 400, { ...request, items: [{ productId: 'p101', quantity: 0 }] })
  await send('POST', '/orders', 409, { ...request, items: [{ productId: 'p104', quantity: 1 }] })
  await send('POST', '/events', 201, { productId: 'p101', action: 'cart_item_added' })
  const order = await send('POST', '/orders', 201, request, accessToken)
  assert.equal(order.userId, user.id)
  assert.equal(order.totalRub, 2980)
  assert.equal(order.pickupAddress, 'Томск, пр. Ленина, 42')
  await send('POST', '/orders', 409, { ...request, paymentMethod: 'card' }, accessToken)
  await send('DELETE', '/admin/products/p101', 204, undefined, token)
  assert.deepEqual(await send('POST', '/orders', 200, request, accessToken), order)
  assert.equal((await get('/admin/orders', token)).items.length, 1)

  const restarted = await openApi(t, dataDir)
  await restarted.get('/admin/orders', token, 401)
  const newToken = await restarted.admin()
  const events = (await restarted.get('/admin/audit', newToken)).items
  assert.equal(events.length, 2)
  assert.equal(events[0].orderId, order.id)
  assert.equal(events[1].productName, 'Лабиринт под городом')
  assert.deepEqual((await restarted.get('/admin/orders', newToken)).items[0], order)
  await restarted.get('/products/p101', undefined, 404)
})

test('Гостевое оформление без профиля и самовывоза', async t => {
  const { send } = await openApi(t)
  const request = {
    requestId: 'guest-1', customer: { name: 'Анна', email: 'anna@example.com' },
    items: [{ productId: 'p102', quantity: 1 }],
  }
  const order = await send('POST', '/orders', 201, request)
  assert.equal(order.totalRub, 2290)
  assert.equal(order.userId, undefined)
  assert.deepEqual(await send('POST', '/orders', 200, request), order)
})
