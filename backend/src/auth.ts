import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'
import { Router } from 'express'
import type { Request, RequestHandler } from 'express'
import { ApiError } from './errors.ts'
import { adminLogin, customerLogin, registration } from './model.ts'
import type { User } from './model.ts'
import type { Storage } from './storage.ts'

const admin: User = { id: 'admin', name: 'Администратор', email: 'admin@example.com', phone: '', role: 'admin' }
const sessionTtl = 24 * 60 * 60 * 1000

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  return salt + ':' + scryptSync(password, salt, 32).toString('hex')
}

function matches(password: string, saved: string): boolean {
  const [salt, hash] = saved.split(':')
  return timingSafeEqual(scryptSync(password, salt, 32), Buffer.from(hash, 'hex'))
}

function tokenOf(req: Request): string {
  return req.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1] ?? ''
}

export function createAuth(storage: Storage, adminPassword: string) {
  const router = Router()
  const sessions = new Map<string, { user: User; expiresAt: number }>()
  const adminHash = hashPassword(adminPassword)

  function signIn(user: User) {
    const now = Date.now()
    for (const [key, session] of sessions) {
      if (session.expiresAt <= now) sessions.delete(key)
    }
    const accessToken = randomBytes(32).toString('base64url')
    sessions.set(accessToken, { user, expiresAt: now + sessionTtl })
    return { accessToken, user }
  }

  function currentUser(req: Request, role?: User['role']): User {
    const session = sessions.get(tokenOf(req))
    if (!session || session.expiresAt <= Date.now()) {
      throw new ApiError(401, 'Войдите в аккаунт')
    }
    if (role && session.user.role !== role) {
      throw new ApiError(403, 'У аккаунта нет доступа к этому разделу')
    }
    return session.user
  }

  const requireAdmin: RequestHandler = (req, _res, next) => {
    currentUser(req, 'admin')
    next()
  }

  router.post('/auth/login', (req, res) => {
    const { password } = adminLogin.parse(req.body)
    if (!matches(password, adminHash)) throw new ApiError(401, 'Неверный пароль')
    res.json(signIn(admin))
  })

  router.post('/customer/register', (req, res) => {
    const { password, ...details } = registration.parse(req.body)
    if (storage.users.all().some(user => user.email === details.email)) {
      throw new ApiError(409, 'Покупатель с такой почтой уже зарегистрирован', {
        email: 'Почта уже используется',
      })
    }
    const user: User = { id: randomUUID(), role: 'customer', ...details }
    storage.users.prepend({ ...user, passwordHash: hashPassword(password) })
    res.status(201).json(signIn(user))
  })

  router.post('/customer/login', (req, res) => {
    const { email, password } = customerLogin.parse(req.body)
    const account = storage.users.all().find(user => user.email === email)
    if (!account || !matches(password, account.passwordHash)) {
      throw new ApiError(401, 'Неверная почта или пароль')
    }
    const { passwordHash, ...user } = account
    res.json(signIn(user))
  })

  router.get('/auth/session', (req, res) => {
    res.json({ user: currentUser(req), authenticated: true })
  })

  router.get('/customer/me', (req, res) => {
    res.json(currentUser(req, 'customer'))
  })

  router.post(['/auth/logout', '/customer/logout'], (req, res) => {
    sessions.delete(tokenOf(req))
    res.sendStatus(204)
  })

  return { router, currentUser, requireAdmin }
}

export type Auth = ReturnType<typeof createAuth>
