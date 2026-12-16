import { hash, randomUUID } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import * as seed from './fixtures.ts'
import type { Account, AuditEvent, Order, Product, ProductComment } from './model.ts'

// Для учебного магазина используется один процесс. Между чтением и записью
// нет await, так что другой обработчик не может перезаписать незавершённое изменение.
class JsonFile<T> {
  private path: string

  constructor(directory: string, name: string, initial: () => T[]) {
    this.path = join(directory, name + '.json')
    if (!existsSync(this.path)) this.save(initial())
  }

  all(): T[] {
    const data = JSON.parse(readFileSync(this.path, 'utf8'))
    if (!Array.isArray(data)) throw new Error('В файле ожидается массив: ' + this.path)
    return data
  }

  save(items: T[]): void {
    const temp = this.path + '.' + randomUUID() + '.tmp'
    writeFileSync(temp, JSON.stringify(items, null, 2) + '\n', { flag: 'wx' })
    renameSync(temp, this.path)
  }

  prepend(item: T): void {
    this.save([item, ...this.all()])
  }
}

function isDemoProduct({ id, photos, name }: Product) {
  // У старого черновика не было обложки. Дополнительно сверяем его название.
  if (id === 'p104') {
    return hash('sha256', name) === 'f888903eb7e05f33ac1839d59576338518ad345870a466f207c078e24f14cc94'
  }
  return ['p101', 'p102', 'p103'].includes(id) && photos.some(photo => photo.url === `/assets/${id}.jpg`)
}

function isDemoComment({ id, productId, userId }: ProductComment) {
  if (productId !== 'p101') return false
  return (id === 'm1' && userId === 'u3') || (id === 'm2' && userId === 'u2')
}

function migrateCatalog(directory: string, products: JsonFile<Product>, comments: JsonFile<ProductComment>) {
  const catalog = products.all()
  const reviews = comments.all()
  const kept = catalog.filter(product => !isDemoProduct(product))
  const keptReviews = reviews.filter(comment => !isDemoComment(comment))
  if (kept.length === catalog.length && keptReviews.length === reviews.length) return

  // Оба исходных файла должны попасть в резервную копию до первой записи.
  const backup = join(directory, 'backups', 'catalog-' + randomUUID())
  mkdirSync(backup, { recursive: true })
  for (const file of ['products.json', 'comments.json']) {
    copyFileSync(join(directory, file), join(backup, file))
  }

  if (kept.length !== catalog.length) {
    const ids = new Set(kept.map(product => product.id))
    products.save([...kept, ...seed.products.filter(product => !ids.has(product.id))])
  }
  if (keptReviews.length !== reviews.length) comments.save(keptReviews)
}

export function openStorage(directory: string, demoAccount: () => Account) {
  const uploads = join(directory, 'uploads')
  mkdirSync(uploads, { recursive: true })
  const products = new JsonFile(directory, 'products', () => seed.products)
  const comments = new JsonFile(directory, 'comments', () => seed.comments)
  migrateCatalog(directory, products, comments)
  return {
    uploads,
    products,
    categories: new JsonFile(directory, 'categories', () => seed.categories),
    stores: new JsonFile(directory, 'stores', () => seed.stores),
    users: new JsonFile(directory, 'users', () => [demoAccount()]),
    comments,
    orders: new JsonFile<Order>(directory, 'orders', () => []),
    audit: new JsonFile<AuditEvent>(directory, 'audit', () => []),
  }
}

export type Storage = ReturnType<typeof openStorage>
