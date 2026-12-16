import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { basename, join } from 'node:path'
import { Router } from 'express'
import type { Request } from 'express'
import type { Auth } from './auth.ts'
import { ApiError } from './errors.ts'
import { newComment, newProduct, productStatus } from './model.ts'
import type { Category, Product, ProductComment } from './model.ts'
import type { Storage } from './storage.ts'

function view(product: Product) {
  const photos = [...product.photos].sort((a, b) => a.sortOrder - b.sortOrder)
  return { ...product, photos, imageUrl: photos[0]?.url ?? null }
}

function publicComment({ id, authorName, createdAt, text }: ProductComment) {
  return { id, authorName, createdAt, text }
}

export function publishedProduct(storage: Storage, id: string): Product {
  const product = storage.products.all().find(p => p.id === id && p.status === 'published')
  if (!product) throw new ApiError(404, 'Игра недоступна')
  return product
}

function filterCatalog(req: Request, categories: Category[]) {
  const params = new URLSearchParams(req.url.split('?')[1])
  const values = (field: string) => params.getAll(field).filter(Boolean)
  const numeric = (field: string) => values(field).map(str => {
    const n = Number(str)
    if (!Number.isSafeInteger(n) || n < 0) throw new ApiError(400, 'Проверьте фильтр «' + field + '»')
    return n
  })

  const search = params.get('q')?.trim().toLowerCase() || ''
  const selected = values('category')
  const categoryIds = new Set(categories.filter(c => selected.includes(c.slug)).map(c => c.id))
  // Родительская категория включает игры во вложенных разделах.
  let previousSize = -1
  while (previousSize !== categoryIds.size) {
    previousSize = categoryIds.size
    for (const c of categories) {
      if (c.parentId && categoryIds.has(c.parentId)) categoryIds.add(c.id)
    }
  }

  const from = numeric('priceMin')[0] ?? 0
  const to = numeric('priceMax')[0] ?? Infinity
  const minTime = numeric('durationMin')[0] ?? 0
  const maxTime = numeric('durationMax')[0] ?? Infinity
  const players = numeric('players')
  const ages = numeric('minAge')
  const languages = values('language')
  const manufacturers = values('manufacturer')
  if (from > to || minTime > maxTime) throw new ApiError(400, 'Минимум больше максимума')

  return (p: Product) => p.status === 'published'
    && p.name.toLowerCase().includes(search)
    && (!selected.length || categoryIds.has(p.categoryId))
    && p.priceRub >= from && p.priceRub <= to
    && p.minDurationMinutes <= maxTime && p.maxDurationMinutes >= minTime
    && (!players.length || players.some(n => p.minPlayers <= n && n <= p.maxPlayers))
    && (!ages.length || ages.includes(p.minAge))
    && (!languages.length || languages.includes(p.language))
    && (!manufacturers.length || manufacturers.includes(p.manufacturer))
}

export function createCatalog(storage: Storage, auth: Auth, assets: string) {
  const router = Router()
  router.get('/categories', (_req, res) => {
    res.json({ items: storage.categories.all() })
  })
  router.get('/stores', (req, res) => {
    const city = req.query.city
    res.json({ items: storage.stores.all().filter(s => !city || s.address.city === city) })
  })
  router.get('/products', (req, res) => {
    const matches = filterCatalog(req, storage.categories.all())
    res.json({ items: storage.products.all().filter(matches).map(view) })
  })
  router.get('/products/:id', (req, res) => {
    res.json(view(publishedProduct(storage, req.params.id)))
  })

  router.get('/products/:id/comments', (req, res) => {
    const product = publishedProduct(storage, req.params.id)
    res.json({ items: storage.comments.all().filter(c => c.productId === product.id).map(publicComment) })
  })
  router.post('/products/:id/comments', (req, res) => {
    const user = auth.currentUser(req, 'customer')
    const product = publishedProduct(storage, req.params.id)
    const comment: ProductComment = {
      ...newComment.parse(req.body), id: randomUUID(), userId: user.id, authorName: user.name,
      createdAt: new Date().toISOString(), productId: product.id,
    }
    storage.comments.prepend(comment)
    res.status(201).json(publicComment(comment))
  })

  router.get('/admin/products', (req, res) => {
    const status = req.query.status && productStatus.parse(req.query).status
    const products = storage.products.all().filter(p => !status || p.status === status)
    res.json({ items: products.map(view) })
  })

  router.post('/admin/products', (req, res) => {
    const product = { id: 'p' + randomUUID().slice(-12), ...newProduct.parse(req.body) }
    if (!storage.categories.all().some(c => c.id === product.categoryId)) {
      throw new ApiError(400, 'Выберите категорию', { categoryId: 'Категория не найдена' })
    }
    for (const file of [...product.photos, ...product.attachments]) {
      const root = file.url.startsWith('/assets/uploads/') ? storage.uploads : assets
      if (!existsSync(join(root, basename(file.url)))) throw new ApiError(400, 'Прикреплённый файл не найден')
    }
    storage.products.prepend(product)
    res.status(201).json(view(product))
  })

  router.patch('/admin/products/:id', (req, res) => {
    const products = storage.products.all()
    const product = products.find(p => p.id === req.params.id)
    if (!product) throw new ApiError(404, 'Игра не найдена')
    product.status = productStatus.parse(req.body).status
    storage.products.save(products)
    res.json(view(product))
  })

  router.delete('/admin/products/:id', (req, res) => {
    const products = storage.products.all()
    const kept = products.filter(p => p.id !== req.params.id)
    if (kept.length === products.length) throw new ApiError(404, 'Игра не найдена')
    storage.products.save(kept)
    res.sendStatus(204)
  })
  return router
}
