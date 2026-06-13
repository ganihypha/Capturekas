// lib/exif-cluster.ts — L2 reusable PURE function. Cluster foto by time-gap.
// Dipakai A2 Story [P2]: gap > 45 menit = babak baru. ZERO import dari src/, ZERO side-effect.

export interface ClusterablePhoto {
  id: string
  exif_taken_at: number | null
  created_at: number
}

export interface Cluster {
  index: number
  photoIds: string[]
  startMs: number
  endMs: number
}

const DEFAULT_GAP_MS = 45 * 60 * 1000

/** Kelompokkan foto berurutan waktu; gap > gapMs membuka cluster baru. */
export function clusterByGap(
  photos: ClusterablePhoto[],
  gapMs: number = DEFAULT_GAP_MS
): Cluster[] {
  const sorted = [...photos].sort((a, b) => ts(a) - ts(b))
  const clusters: Cluster[] = []
  let cur: Cluster | null = null
  for (const p of sorted) {
    const t = ts(p)
    if (!cur || t - cur.endMs > gapMs) {
      cur = { index: clusters.length, photoIds: [p.id], startMs: t, endMs: t }
      clusters.push(cur)
    } else {
      cur.photoIds.push(p.id)
      cur.endMs = t
    }
  }
  return clusters
}

function ts(p: ClusterablePhoto): number {
  return p.exif_taken_at ?? p.created_at
}
