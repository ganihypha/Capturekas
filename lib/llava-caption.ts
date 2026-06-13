// lib/llava-caption.ts — L2 reusable. LLaVA caption id-ID (Capture-not-Generate).
// Model @cf/llava-hf/llava-1.5-7b-hf. Prompt LOCKED (04-MA §5.1). Output TEKS ONLY.
// GPS/EXIF TIDAK dikirim ke model. ZERO import dari src/.

export const PROMPT_V1 =
  'Deskripsikan foto ini dalam 1-2 kalimat bahasa Indonesia yang hangat dan personal, ' +
  'seperti caption album kenangan pribadi. Fokus pada suasana, aktivitas, dan detail ' +
  'yang membuat momen ini layak dikenang. Jangan menyebut "foto ini menunjukkan". ' +
  'Maksimal 160 karakter.'

const MODEL = '@cf/llava-hf/llava-1.5-7b-hf'

export interface CaptionResult {
  status: 'ok' | 'failed'
  caption?: string
  tags?: string[]
  neurons?: number
  error?: string
}

function deriveTags(caption: string): string[] {
  // Heuristik ringan id-ID: ambil kata benda umum. Capture-not-Generate: tidak ada model kedua wajib.
  const lower = caption.toLowerCase()
  const dict = ['kopi', 'senja', 'pagi', 'outdoor', 'indoor', 'makanan', 'kue', 'jalan',
    'pantai', 'gunung', 'kota', 'taman', 'rumah', 'hujan', 'malam', 'cahaya']
  const found = dict.filter((t) => lower.includes(t))
  return found.slice(0, 5)
}

/**
 * Caption 1 foto. imageBytes = byte JPEG (≤1600px, sudah client-resize).
 * promptV = versi prompt (default PROMPT_V1). Tidak pernah mengubah piksel.
 */
export async function captionPhoto(
  ai: Ai,
  imageBytes: Uint8Array,
  promptV: string = PROMPT_V1
): Promise<CaptionResult> {
  try {
    const resp: any = await ai.run(MODEL as any, {
      image: Array.from(imageBytes),
      prompt: promptV,
      max_tokens: 192
    })
    const caption = String(resp?.description ?? resp?.response ?? '').trim().slice(0, 200)
    if (!caption) return { status: 'failed', error: 'empty_caption' }
    const neurons = Number(resp?.usage?.neurons ?? 0)
    return { status: 'ok', caption, tags: deriveTags(caption), neurons }
  } catch (e: any) {
    return { status: 'failed', error: String(e?.message ?? e) }
  }
}
