// lib/purge-job.ts — L2 reusable. Soft-delete 30-hari → hard delete.
// URUTAN WAJIB: R2 dulu, baru D1 (photos → sessions → hobbies orphan).
// Log purge_completed ke consent_log. ZERO AI. Agent terpenting (07-PRD §4).
// ZERO import dari src/.

import { deleteObject } from './r2-photo-store'

export interface PurgeReport {
  photosPurged: number
  sessionsPurged: number
  hobbiesPurged: number
  r2ObjectsDeleted: number
  cutoffMs: number
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

function genId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
}

export async function runPurge(
  db: D1Database,
  r2: R2Bucket,
  nowMs: number = Date.now()
): Promise<PurgeReport> {
  const cutoff = nowMs - THIRTY_DAYS_MS
  const report: PurgeReport = {
    photosPurged: 0,
    sessionsPurged: 0,
    hobbiesPurged: 0,
    r2ObjectsDeleted: 0,
    cutoffMs: cutoff
  }

  // 1) PHOTOS soft-deleted > 30 hari — R2 DULU, baru D1.
  const photos = await db
    .prepare(
      'SELECT id, r2_key_orig, r2_key_thumb, user_id FROM photos WHERE deleted_at IS NOT NULL AND deleted_at < ?'
    )
    .bind(cutoff)
    .all<{ id: string; r2_key_orig: string; r2_key_thumb: string; user_id: string }>()

  let firstUser = ''
  for (const p of photos.results ?? []) {
    firstUser = firstUser || p.user_id
    try {
      await deleteObject(r2, p.r2_key_orig)
      report.r2ObjectsDeleted++
    } catch { /* idempotent */ }
    try {
      await deleteObject(r2, p.r2_key_thumb)
      report.r2ObjectsDeleted++
    } catch { /* idempotent */ }
    await db.prepare('DELETE FROM photos WHERE id = ?').bind(p.id).run()
    report.photosPurged++
  }

  // 2) SESSIONS soft-deleted > 30 hari (setelah foto-nya bersih).
  const sessions = await db
    .prepare('SELECT id FROM sessions WHERE deleted_at IS NOT NULL AND deleted_at < ?')
    .bind(cutoff)
    .all<{ id: string }>()
  for (const s of sessions.results ?? []) {
    await db.prepare('DELETE FROM stories WHERE session_id = ?').bind(s.id).run()
    await db.prepare('DELETE FROM share_links WHERE session_id = ?').bind(s.id).run()
    await db.prepare('DELETE FROM photos WHERE session_id = ?').bind(s.id).run()
    await db.prepare('DELETE FROM sessions WHERE id = ?').bind(s.id).run()
    report.sessionsPurged++
  }

  // 3) HOBBIES soft-deleted > 30 hari (orphan).
  const hobbies = await db
    .prepare('SELECT id FROM hobbies WHERE deleted_at IS NOT NULL AND deleted_at < ?')
    .bind(cutoff)
    .all<{ id: string }>()
  for (const h of hobbies.results ?? []) {
    await db.prepare('DELETE FROM hobbies WHERE id = ?').bind(h.id).run()
    report.hobbiesPurged++
  }

  // 4) Log ke consent_log (audit PDP).
  if (report.photosPurged + report.sessionsPurged + report.hobbiesPurged > 0) {
    await db
      .prepare(
        'INSERT INTO consent_log (id, user_id, event_type, consent_version, evidence_ref, detail, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        genId('clog'),
        firstUser || 'usr_reza',
        'purge_completed',
        'capturekas-purge-2026-06-v1',
        null,
        JSON.stringify(report),
        nowMs
      )
      .run()
  }

  return report
}
