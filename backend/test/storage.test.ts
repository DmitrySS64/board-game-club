import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { customer, products } from '../src/fixtures.ts'
import { openStorage } from '../src/storage.ts'

const account = () => ({ ...customer, passwordHash: 'test' })

test('Обновление демокаталога сохраняет исходные файлы, товары и отзывы пользователей', () => {
  const directory = mkdtempSync(join(tmpdir(), 'board-game-club-'))
  const demo = { ...products[0], id: 'p101', photos: [{ id: 'p1', url: '/assets/p101.jpg', sortOrder: 1 }] }
  const custom = { ...products[0], id: 'p102', photos: [] }
  const existing = { ...products[0], priceRub: 777 }
  const review = {
    id: 'm1', productId: 'p101', userId: 'u3', authorName: 'Иван', text: 'Отзыв', createdAt: '2026-12-10T10:00:00Z',
  }
  const userReview = { ...review, id: 'customer-review', userId: customer.id }
  const oldCatalog = JSON.stringify([demo, custom, existing])
  const oldComments = JSON.stringify([review, userReview])
  writeFileSync(join(directory, 'products.json'), oldCatalog)
  writeFileSync(join(directory, 'comments.json'), oldComments)

  const storage = openStorage(directory, account)
  assert.deepEqual(storage.products.all(), [custom, existing, ...products.slice(1)])
  assert.deepEqual(storage.comments.all(), [userReview])
  const backups = join(directory, 'backups')
  const [name] = readdirSync(backups)
  assert.equal(readFileSync(join(backups, name, 'products.json'), 'utf8'), oldCatalog)
  assert.equal(readFileSync(join(backups, name, 'comments.json'), 'utf8'), oldComments)

  storage.products.save([custom])
  const reopened = openStorage(directory, account)
  assert.deepEqual(reopened.products.all(), [custom])
  assert.deepEqual(readdirSync(backups), [name])
})

test('Новая установка сразу получает актуальные игры без демонстрационных отзывов и копий', () => {
  const directory = mkdtempSync(join(tmpdir(), 'board-game-club-'))
  const storage = openStorage(directory, account)
  assert.deepEqual(storage.products.all(), products)
  assert.deepEqual(storage.comments.all(), [])
  assert.equal(existsSync(join(directory, 'backups')), false)
})
