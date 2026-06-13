// lib/r2-photo-store.ts — L2 reusable. R2 put/get foto + key scheme (04-MA §3).
// Konsumen: BarberKas before-after, ArtKas portfolio, PaceLokal. ZERO import dari src/.

export type PhotoKind = 'orig' | 'thumb'

export function photoKey(kind: PhotoKind, sessionId: string, photoId: string): string {
  return `${kind}/${sessionId}/${photoId}.jpg`
}

export function exportKey(exportId: string): string {
  return `export/${exportId}.zip`
}

export async function putPhoto(
  r2: R2Bucket,
  sessionId: string,
  photoId: string,
  origBytes: ArrayBuffer | Uint8Array,
  thumbBytes: ArrayBuffer | Uint8Array
): Promise<{ origKey: string; thumbKey: string }> {
  const origKey = photoKey('orig', sessionId, photoId)
  const thumbKey = photoKey('thumb', sessionId, photoId)
  await r2.put(origKey, origBytes as any, { httpMetadata: { contentType: 'image/jpeg' } })
  await r2.put(thumbKey, thumbBytes as any, { httpMetadata: { contentType: 'image/jpeg' } })
  return { origKey, thumbKey }
}

/** Stream object R2. Return null kalau tidak ada. */
export async function getStream(r2: R2Bucket, key: string): Promise<R2ObjectBody | null> {
  const obj = await r2.get(key)
  return obj ?? null
}

export async function deleteObject(r2: R2Bucket, key: string): Promise<void> {
  await r2.delete(key)
}
