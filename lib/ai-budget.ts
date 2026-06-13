// lib/ai-budget.ts — L2 reusable. Hard-cap enforcement (T8 lock).
// Kontrak: checkAndReserve(db, month, estRupiah) + commitUsage(db, month, neurons, rupiah).
// Reserve-before-call, commit-after. Cap default 25000 (Rp/bln). ZERO import dari src/.

export interface BudgetRow {
  month: string
  neurons_used: number
  rupiah_est: number
  cap_rupiah: number
  last_updated: number
}

const DEFAULT_CAP = 25000

async function ensureRow(db: D1Database, month: string): Promise<BudgetRow> {
  const row = await db
    .prepare('SELECT * FROM ai_budget WHERE month = ?')
    .bind(month)
    .first<BudgetRow>()
  if (row) return row
  const now = Date.now()
  await db
    .prepare(
      'INSERT OR IGNORE INTO ai_budget (month, neurons_used, rupiah_est, cap_rupiah, last_updated) VALUES (?, 0, 0, ?, ?)'
    )
    .bind(month, DEFAULT_CAP, now)
    .run()
  return { month, neurons_used: 0, rupiah_est: 0, cap_rupiah: DEFAULT_CAP, last_updated: now }
}

/** True kalau masih ada budget untuk call senilai estRupiah. Tidak menambah counter (reserve = cek saja). */
export async function checkAndReserve(
  db: D1Database,
  month: string,
  estRupiah: number
): Promise<boolean> {
  const row = await ensureRow(db, month)
  return row.rupiah_est + estRupiah <= row.cap_rupiah
}

/** Catat pemakaian nyata setelah call sukses. */
export async function commitUsage(
  db: D1Database,
  month: string,
  neurons: number,
  rupiah: number
): Promise<void> {
  await ensureRow(db, month)
  await db
    .prepare(
      'UPDATE ai_budget SET neurons_used = neurons_used + ?, rupiah_est = rupiah_est + ?, last_updated = ? WHERE month = ?'
    )
    .bind(neurons, rupiah, Date.now(), month)
    .run()
}

export function currentMonth(nowMs = Date.now()): string {
  const d = new Date(nowMs)
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`
}
