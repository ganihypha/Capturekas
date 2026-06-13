// src/api.ts — CORE API (04-MA §4): hobbies, sessions, photos.
import { Hono } from 'hono'
import type { AppEnv } from './types'
import { requireAuth } from './auth'
import { prefixedId, nowMs } from './util'
import { putPhoto } from '../lib/r2-photo-store'

export const api = new Hono<AppEnv>()
api.use('*', requireAuth)

const MAX_BATCH = 10
const MAX_BYTES = 2 * 1024 * 1024 // 2MB/file (sudah resized client)

/* ───────────── HOBBIES ───────────── */

api.get('/hobbies', async (c) => {
  const u = c.get('user')
  const { results } = await c.env.DB
    .prepare(
      `SELECT h.*, (SELECT COUNT(*) FROM sessions s WHERE s.hobby_id = h.id AND s.deleted_at IS NULL) AS session_count
       FROM hobbies h WHERE h.user_id = ? AND h.deleted_at IS NULL ORDER BY h.sort_order, h.created_at DESC`
    )
    .bind(u.id)
    .all()
  return c.json({ hobbies: results })
})

api.post('/hobbies', async (c) => {
  const u = c.get('user')
  const b = await c.req.json().catch(() => ({}))
  const name = String(b?.name ?? '').trim()
  if (!name) return c.json({ error: 'Nama hobi wajib diisi.' }, 400)
  const id = prefixedId('hob')
  const t = nowMs()
  await c.env.DB
    .prepare('INSERT INTO hobbies (id, user_id, name, emoji, color_hex, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(id, u.id, name, b?.emoji ?? null, b?.color_hex ?? '#D98E73', Number(b?.sort_order ?? 0), t)
    .run()
  return c.json({ id, name }, 201)
})

api.patch('/hobbies/:id', async (c) => {
  const u = c.get('user')
  const id = c.req.param('id')
  const b = await c.req.json().catch(() => ({}))
  const existing = await c.env.DB.prepare('SELECT * FROM hobbies WHERE id = ? AND user_id = ? AND deleted_at IS NULL').bind(id, u.id).first()
  if (!existing) return c.json({ error: 'Tidak ditemukan.' }, 404)
  await c.env.DB
    .prepare('UPDATE hobbies SET name = COALESCE(?, name), emoji = COALESCE(?, emoji), color_hex = COALESCE(?, color_hex), sort_order = COALESCE(?, sort_order) WHERE id = ?')
    .bind(b?.name ?? null, b?.emoji ?? null, b?.color_hex ?? null, b?.sort_order ?? null, id)
    .run()
  return c.json({ ok: true })
})

api.delete('/hobbies/:id', async (c) => {
  const u = c.get('user')
  const id = c.req.param('id')
  await c.env.DB.prepare('UPDATE hobbies SET deleted_at = ? WHERE id = ? AND user_id = ?').bind(nowMs(), id, u.id).run()
  return c.json({ ok: true })
})

/* ───────────── SESSIONS ───────────── */

// List sesi untuk satu hobi (terbaru dulu). Dipakai frontend hobby detail.
api.get('/sessions', async (c) => {
  const u = c.get('user')
  const hobbyId = c.req.query('hobby_id')
  if (!hobbyId) return c.json({ error: 'hobby_id wajib.' }, 400)
  const { results } = await c.env.DB
    .prepare(
      `SELECT id, hobby_id, title, note_user, started_at, ended_at, status, cover_photo_id, created_at
       FROM sessions WHERE user_id = ? AND hobby_id = ? AND deleted_at IS NULL
       ORDER BY started_at DESC, created_at DESC`
    )
    .bind(u.id, hobbyId)
    .all()
  return c.json({ sessions: results })
})

api.post('/sessions', async (c) => {
  const u = c.get('user')
  const b = await c.req.json().catch(() => ({}))
  const hobbyId = String(b?.hobby_id ?? '')
  const title = String(b?.title ?? '').trim()
  if (!hobbyId || !title) return c.json({ error: 'hobby_id & title wajib.' }, 400)
  const hobby = await c.env.DB.prepare('SELECT id FROM hobbies WHERE id = ? AND user_id = ? AND deleted_at IS NULL').bind(hobbyId, u.id).first()
  if (!hobby) return c.json({ error: 'Hobi tidak ditemukan.' }, 404)
  const id = prefixedId('ses')
  const t = nowMs()
  await c.env.DB
    .prepare('INSERT INTO sessions (id, hobby_id, user_id, title, note_user, location_label, started_at, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, hobbyId, u.id, title, b?.note_user ?? null, b?.location_label ?? null, Number(b?.started_at ?? t), 'open', t)
    .run()
  return c.json({ id, title }, 201)
})

api.get('/sessions/:id', async (c) => {
  const u = c.get('user')
  const id = c.req.param('id')
  const session = await c.env.DB.prepare('SELECT * FROM sessions WHERE id = ? AND user_id = ? AND deleted_at IS NULL').bind(id, u.id).first()
  if (!session) return c.json({ error: 'Tidak ditemukan.' }, 404)
  const { results: photos } = await c.env.DB
    .prepare('SELECT id, r2_key_thumb, caption_ai, caption_user, caption_status, sort_order, width, height FROM photos WHERE session_id = ? AND deleted_at IS NULL ORDER BY sort_order, created_at')
    .bind(id)
    .all()
  return c.json({ session, photos })
})

// Upload batch ≤10 (multipart)
api.post('/sessions/:id/photos', async (c) => {
  const u = c.get('user')
  const sid = c.req.param('id')
  const session = await c.env.DB.prepare('SELECT id FROM sessions WHERE id = ? AND user_id = ? AND deleted_at IS NULL').bind(sid, u.id).first()
  if (!session) return c.json({ error: 'Sesi tidak ditemukan.' }, 404)

  const form = await c.req.formData()
  const isFile = (f: unknown): f is File => typeof f === 'object' && f !== null && typeof (f as File).arrayBuffer === 'function'
  const files = (form.getAll('photos') as unknown[]).filter(isFile)
  const thumbs = (form.getAll('thumbs') as unknown[]).filter(isFile)
  const metaRaw = String(form.get('meta') ?? '[]')
  let meta: any[] = []
  try { meta = JSON.parse(metaRaw) } catch { meta = [] }

  if (files.length === 0) return c.json({ error: 'Tidak ada foto.' }, 400)
  if (files.length > MAX_BATCH) return c.json({ error: `Maksimal ${MAX_BATCH} foto per upload.` }, 400)

  const created: string[] = []
  const t0 = nowMs()
  // sort_order lanjut dari max existing
  const maxRow = await c.env.DB.prepare('SELECT COALESCE(MAX(sort_order), -1) AS m FROM photos WHERE session_id = ?').bind(sid).first<{ m: number }>()
  let order = (maxRow?.m ?? -1) + 1

  for (let i = 0; i < files.length; i++) {
    const orig = files[i]
    const thumb = thumbs[i] ?? files[i]
    if (orig.size > MAX_BYTES) return c.json({ error: `Foto ke-${i + 1} > 2MB (resize client gagal?).` }, 400)
    const pid = prefixedId('pho')
    const origBuf = await orig.arrayBuffer()
    const thumbBuf = await thumb.arrayBuffer()
    const { origKey, thumbKey } = await putPhoto(c.env.R2, sid, pid, origBuf, thumbBuf)
    const m = meta[i] ?? {}
    await c.env.DB
      .prepare(
        `INSERT INTO photos (id, session_id, user_id, r2_key_orig, r2_key_thumb, width, height, bytes, exif_taken_at, exif_lat, exif_lng, caption_status, sort_order, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`
      )
      .bind(pid, sid, u.id, origKey, thumbKey, m?.width ?? null, m?.height ?? null, orig.size, m?.taken_at ?? null, m?.lat ?? null, m?.lng ?? null, order++, t0 + i)
      .run()
    created.push(pid)
  }
  return c.json({ uploaded: created.length, ids: created }, 201)
})

// Close ritual: set cover + ended_at + enqueue captions pending→queued
api.post('/sessions/:id/close', async (c) => {
  const u = c.get('user')
  const sid = c.req.param('id')
  const b = await c.req.json().catch(() => ({}))
  const session = await c.env.DB.prepare('SELECT id FROM sessions WHERE id = ? AND user_id = ? AND deleted_at IS NULL').bind(sid, u.id).first()
  if (!session) return c.json({ error: 'Sesi tidak ditemukan.' }, 404)
  const t = nowMs()
  await c.env.DB
    .prepare('UPDATE sessions SET status = ?, ended_at = ?, cover_photo_id = COALESCE(?, cover_photo_id), title = COALESCE(?, title), note_user = COALESCE(?, note_user) WHERE id = ?')
    .bind('closed', t, b?.cover_photo_id ?? null, b?.title ?? null, b?.note_user ?? null, sid)
    .run()
  // enqueue captions
  const r = await c.env.DB.prepare("UPDATE photos SET caption_status = 'queued' WHERE session_id = ? AND caption_status = 'pending' AND deleted_at IS NULL").bind(sid).run()
  // ensure story row exists
  const story = await c.env.DB.prepare('SELECT id FROM stories WHERE session_id = ?').bind(sid).first()
  if (!story) {
    await c.env.DB.prepare('INSERT INTO stories (id, session_id, narrative_user, created_at) VALUES (?, ?, ?, ?)').bind(prefixedId('sto'), sid, b?.note_user ?? null, t).run()
  }
  return c.json({ ok: true, enqueued: r.meta?.changes ?? 0 })
})

api.delete('/sessions/:id', async (c) => {
  const u = c.get('user')
  const id = c.req.param('id')
  await c.env.DB.prepare('UPDATE sessions SET deleted_at = ? WHERE id = ? AND user_id = ?').bind(nowMs(), id, u.id).run()
  return c.json({ ok: true })
})

/* ───────────── PHOTOS ───────────── */

// caption_user MENANG selamanya (T3). Juga sort + soft-delete.
api.patch('/photos/:id', async (c) => {
  const u = c.get('user')
  const id = c.req.param('id')
  const b = await c.req.json().catch(() => ({}))
  const photo = await c.env.DB.prepare('SELECT id FROM photos WHERE id = ? AND user_id = ? AND deleted_at IS NULL').bind(id, u.id).first()
  if (!photo) return c.json({ error: 'Foto tidak ditemukan.' }, 404)
  await c.env.DB
    .prepare('UPDATE photos SET caption_user = COALESCE(?, caption_user), sort_order = COALESCE(?, sort_order) WHERE id = ?')
    .bind(b?.caption_user ?? null, b?.sort_order ?? null, id)
    .run()
  return c.json({ ok: true })
})

api.delete('/photos/:id', async (c) => {
  const u = c.get('user')
  const id = c.req.param('id')
  await c.env.DB.prepare('UPDATE photos SET deleted_at = ? WHERE id = ? AND user_id = ?').bind(nowMs(), id, u.id).run()
  return c.json({ ok: true })
})

/* ───────────── IMAGE SERVE (private, auth-gated) ───────────── */
// GET /api/img/:kind/:id  (kind = thumb | orig). NEVER public; selalu cek kepemilikan.
api.get('/img/:kind/:id', async (c) => {
  const u = c.get('user')
  const kind = c.req.param('kind')
  const id = c.req.param('id')
  if (kind !== 'thumb' && kind !== 'orig') return c.json({ error: 'kind tidak valid.' }, 400)
  const photo = await c.env.DB
    .prepare('SELECT r2_key_orig, r2_key_thumb FROM photos WHERE id = ? AND user_id = ? AND deleted_at IS NULL')
    .bind(id, u.id)
    .first<{ r2_key_orig: string; r2_key_thumb: string }>()
  if (!photo) return c.json({ error: 'Foto tidak ditemukan.' }, 404)
  const key = kind === 'thumb' ? photo.r2_key_thumb : photo.r2_key_orig
  const obj = await c.env.R2.get(key)
  if (!obj) return c.json({ error: 'Berkas tidak ada.' }, 404)
  return new Response(obj.body, {
    headers: {
      'Content-Type': obj.httpMetadata?.contentType || 'image/jpeg',
      'Cache-Control': 'private, max-age=86400',
      'ETag': obj.httpEtag
    }
  })
})
