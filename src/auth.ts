// src/auth.ts — PIN login → KV session cookie. Rate limit. requireAuth/requireAdmin.
import { Hono } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import type { Context, Next } from 'hono'
import type { AppEnv, SessionUser } from './types'
import { sha256Hex, prefixedId, nowMs } from './util'

const SESSION_TTL_S = 30 * 24 * 60 * 60 // 30 hari
const COOKIE = 'ck_session'
const LOGIN_LIMIT = 5
const LOGIN_WINDOW_S = 15 * 60

export const auth = new Hono<AppEnv>()

// POST /api/auth/login — PIN → session
auth.post('/login', async (c) => {
  const ip = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || 'local'
  const rlKey = `rl:login:${ip}`
  const count = Number((await c.env.KV.get(rlKey)) || '0')
  if (count >= LOGIN_LIMIT) {
    return c.json({ error: 'Terlalu banyak percobaan. Coba lagi nanti.' }, 429)
  }

  const body = await c.req.json().catch(() => ({}))
  const pin = String(body?.pin ?? '').trim()
  if (!/^\d{4,8}$/.test(pin)) {
    await bumpLimit(c, rlKey, count)
    return c.json({ error: 'PIN tidak valid.' }, 400)
  }

  const hash = await sha256Hex(`${pin}:${c.env.CAPTUREKAS_PIN_SALT}`)
  const user = await c.env.DB
    .prepare('SELECT id, display_name, role FROM users WHERE pin_hash = ?')
    .bind(hash)
    .first<SessionUser>()

  if (!user) {
    await bumpLimit(c, rlKey, count)
    return c.json({ error: 'PIN salah.' }, 401)
  }

  const token = prefixedId('sess')
  await c.env.KV.put(`sess:${token}`, JSON.stringify(user), { expirationTtl: SESSION_TTL_S })
  setCookie(c, COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    path: '/',
    maxAge: SESSION_TTL_S
  })
  return c.json({ ok: true, user })
})

// POST /api/auth/logout
auth.post('/logout', async (c) => {
  const token = getCookie(c, COOKIE)
  if (token) await c.env.KV.delete(`sess:${token}`)
  setCookie(c, COOKIE, '', { path: '/', maxAge: 0 })
  return c.json({ ok: true })
})

// GET /api/auth/me
auth.get('/me', async (c) => {
  const user = await resolveUser(c)
  if (!user) return c.json({ user: null }, 200)
  return c.json({ user })
})

async function bumpLimit(c: Context<AppEnv>, key: string, count: number) {
  await c.env.KV.put(key, String(count + 1), { expirationTtl: LOGIN_WINDOW_S })
}

export async function resolveUser(c: Context<AppEnv>): Promise<SessionUser | null> {
  const token = getCookie(c, COOKIE)
  if (!token) return null
  const raw = await c.env.KV.get(`sess:${token}`)
  if (!raw) return null
  try {
    return JSON.parse(raw) as SessionUser
  } catch {
    return null
  }
}

export async function requireAuth(c: Context<AppEnv>, next: Next) {
  const user = await resolveUser(c)
  if (!user) return c.json({ error: 'Belum login.' }, 401)
  c.set('user', user)
  await next()
}

export async function requireAdmin(c: Context<AppEnv>, next: Next) {
  const user = await resolveUser(c)
  if (!user) return c.json({ error: 'Belum login.' }, 401)
  if (user.role !== 'admin') return c.json({ error: 'Khusus admin.' }, 403)
  c.set('user', user)
  await next()
}

export { nowMs }
