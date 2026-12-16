import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { createAuth, hashPassword } from './auth.ts'
import { createCatalog } from './catalog.ts'
import { ApiError, handleError } from './errors.ts'
import { customer } from './fixtures.ts'
import { createOrders } from './orders.ts'
import { openStorage } from './storage.ts'
import { createUploads } from './uploads.ts'

const assets = fileURLToPath(new URL('../public/assets/', import.meta.url))

export function createApp({
  dataDir = resolve(process.env.DATA_DIR || 'data'),
  adminPassword = process.env.ADMIN_PASSWORD || 'admin1234',
} = {}) {
  const storage = openStorage(dataDir, () => ({ ...customer, passwordHash: hashPassword('demo1234') }))
  const auth = createAuth(storage, adminPassword)
  const app = express()

  app.disable('x-powered-by')
  app.use((_req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff')
    next()
  })
  app.use('/assets/uploads', express.static(storage.uploads))
  app.use('/assets', express.static(assets))

  app.use('/api', (_req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  })
  app.get('/api/health', (_req, res) => { res.json({ ok: true }) })
  app.use('/api/admin', auth.requireAdmin)
  app.use('/api', express.json({ limit: '1mb' }))
  app.use('/api', auth.router)
  app.use('/api', createCatalog(storage, auth, assets))
  app.use('/api', createOrders(storage, auth))
  app.use('/api', createUploads(storage.uploads))
  app.use(() => { throw new ApiError(404, 'Ресурс не найден') })
  app.use(handleError)
  return app
}
