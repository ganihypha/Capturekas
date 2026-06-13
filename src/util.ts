// src/util.ts — id generator (Web Crypto), sha256, time.

const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

/** ulid-like: time-ordered + random. 26 char. */
export function ulid(nowMs = Date.now()): string {
  let ts = nowMs
  let time = ''
  for (let i = 9; i >= 0; i--) {
    time = CROCKFORD[ts % 32] + time
    ts = Math.floor(ts / 32)
  }
  const rnd = new Uint8Array(16)
  crypto.getRandomValues(rnd)
  let rand = ''
  for (let i = 0; i < 16; i++) rand += CROCKFORD[rnd[i] % 32]
  return (time + rand).slice(0, 26)
}

export function prefixedId(prefix: string, nowMs = Date.now()): string {
  return `${prefix}_${ulid(nowMs).toLowerCase()}`
}

export async function sha256Hex(s: string): Promise<string> {
  const data = new TextEncoder().encode(s)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function nowMs(): number {
  return Date.now()
}

/** Secret share slug ≥26 char random (T6). */
export function shareSlug(): string {
  return (ulid() + ulid()).slice(0, 32).toLowerCase()
}
