import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import * as seed from './fixtures.ts'
import type { Account, AuditEvent, Order } from './model.ts'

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

export function openStorage(directory: string, demoAccount: () => Account) {
  const uploads = join(directory, 'uploads')
  mkdirSync(uploads, { recursive: true })
  return {
    uploads,
    products: new JsonFile(directory, 'products', () => seed.products),
    categories: new JsonFile(directory, 'categories', () => seed.categories),
    stores: new JsonFile(directory, 'stores', () => seed.stores),
    users: new JsonFile(directory, 'users', () => [demoAccount()]),
    comments: new JsonFile(directory, 'comments', () => seed.comments),
    orders: new JsonFile<Order>(directory, 'orders', () => []),
    audit: new JsonFile<AuditEvent>(directory, 'audit', () => []),
  }
}

export type Storage = ReturnType<typeof openStorage>
