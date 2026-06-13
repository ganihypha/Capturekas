# 📷 CaptureKas — Personal Hobby Photo Documentation

> **Owner**: Reza Estes / Haidar Faras + Gyss (spousal 50/50 full equal partnership)
> **Doctrine**: MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 OVERRIDE-LOCK · D-1 Truth-Lock
> **Creed**: *"Setiap momen hobby, terabadikan dan tertata."*

CaptureKas adalah alat dokumentasi foto hobby personal — **bukan** social app, **bukan** portfolio publik. Dibangun sebagai hadiah-alat untuk satu orang (Gyss) dulu, kandidat sub-brand #7 SparkMind Sovereign.

---

## ✅ Fitur yang sudah selesai (MVP v0.1)

- **Auth PIN** → session cookie (KV, TTL 30 hari) + rate-limit login (5×/15 menit)
- **Hobi**: buat / lihat / edit / hapus (emoji + warna aksen Warm Film)
- **Sesi**: buat sesi per-hobi, lihat daftar sesi (terbaru dulu), detail sesi
- **Upload foto** batch ≤10, **resize di klien** (orig ≤1600px, thumb 320px) sebelum kirim → hemat bandwidth & R2
- **Close ritual**: pilih foto sampul + catatan akhir → simpan kenangan (≤2 menit, 1 keputusan per layar)
- **Serve foto private** (auth-gated, `/api/img/:kind/:id`) — R2 NO public access
- **PWA**: manifest + service worker (cache shell statis; foto private TIDAK di-cache offline)
- **Tema Warm Film**: cream / sepia / terracotta, mobile-first one-thumb, album bukan feed

## 🌐 Functional Entry URIs

### Halaman
| Path | Fungsi |
|---|---|
| `GET /` | SPA shell (login → home → hobi → sesi → upload → close) |
| `GET /health` | Health check `{ok:true}` |
| `GET /manifest.json`, `GET /sw.js` | PWA assets |

### API (semua `/api/*` butuh login, kecuali auth)
| Method | Path | Fungsi |
|---|---|---|
| POST | `/api/auth/login` `{pin}` | Login PIN → cookie |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | User aktif |
| GET | `/api/hobbies` | List hobi + session_count |
| POST | `/api/hobbies` `{name,emoji,color_hex}` | Buat hobi |
| PATCH | `/api/hobbies/:id` | Edit hobi |
| DELETE | `/api/hobbies/:id` | Soft-delete hobi |
| GET | `/api/sessions?hobby_id=` | List sesi per-hobi |
| POST | `/api/sessions` `{hobby_id,title,note_user}` | Buat sesi |
| GET | `/api/sessions/:id` | Detail sesi + foto |
| POST | `/api/sessions/:id/photos` (multipart) | Upload foto batch ≤10 |
| POST | `/api/sessions/:id/close` `{cover_photo_id,note_user}` | Close ritual |
| DELETE | `/api/sessions/:id` | Soft-delete sesi |
| PATCH | `/api/photos/:id` `{caption_user,sort_order}` | Edit caption/urutan |
| DELETE | `/api/photos/:id` | Soft-delete foto |
| GET | `/api/img/:kind/:id` (kind=thumb\|orig) | Serve foto private |

## 🗄️ Data Architecture

- **Storage**: Cloudflare **D1** (relational), **KV** (session, rate-limit, ai-budget counter), **R2** (foto private orig/thumb — NO public access), **Workers AI** (LLaVA caption, fase berikut).
- **Tabel D1** (8): `users`, `hobbies`, `sessions`, `photos`, `stories`, `share_links`, `consent_log`, `ai_budget`.
- **Key R2**: `orig/{session}/{photo}.jpg`, `thumb/{session}/{photo}.jpg`.
- **Seed**: Reza (admin, PIN 123456 dev), Gyss (owner, PIN placeholder).

## 📖 Panduan singkat

1. Buka aplikasi → masukkan PIN.
2. Tambah hobi (tombol **+**), pilih emoji & warna.
3. Buka hobi → **+** Sesi baru → beri judul.
4. **📤 Tambah Foto** (boleh banyak, auto-resize).
5. **✓ Tutup Sesi** → pilih foto sampul + catatan → tersimpan.

## 🚫 Belum diimplementasi (next)

- **AI caption LLaVA** (lib siap di `lib/llava-caption.ts`) — enqueue saat close, worker cron belum dipasang.
- **AI Auto-Story** (C5, fase 2) — tabel `stories` siap.
- **Share link** (T6, default OFF, revocable) — tabel `share_links` siap, UI belum.
- **Export ZIP** + **purge job** (`lib/purge-job.ts` siap).
- **Edit caption per-foto** di UI (API `PATCH /api/photos/:id` siap).
- **PWA icon** final dari Gyss (sekarang placeholder generated).

## 🧭 Recommended next steps

1. Provision resource produksi: `wrangler d1 create`, `kv:namespace create`, `r2 bucket create` → isi `wrangler.jsonc`.
2. Set secret produksi: `CAPTUREKAS_PIN_SALT`, `SESSION_SECRET`, `CRON_KEY`.
3. **GYSS-CONSENT-PACK = blocker S-0** sebelum byte foto Gyss pertama masuk R2 (sudah dikonfirmasi ditandatangani per instruksi owner).
4. Pasang cron caption worker (LLaVA) + budget hard-cap (T8).
5. Sesi co-design Warm Film dengan Gyss → naikkan design system ke v1.0.

## 🔒 Doctrine Lock (NON-NEGOTIABLE)

1. **Capture-not-Generate** — foto asli user TIDAK pernah di-AI-generate (AI hanya teks caption).
2. **Privasi Gyss MUTLAK** — foto/identitas/IG Gyss TIDAK pernah muncul di demo/screenshot/pitch eksternal.
3. **GYSS-CONSENT-PACK = blocker S-0** sebelum foto Gyss masuk R2.
4. Zero-cost bootstrap · Indonesia-first · Brutal-honest · Auditable.

## 🚀 Deployment

- **Platform**: Cloudflare Pages (Hono + Vite + TypeScript)
- **Status**: ✅ MVP lokal jalan & terverifikasi · ⏳ produksi pending provision resource
- **Tech Stack**: Hono 4 + Cloudflare D1/KV/R2/AI + Vanilla JS SPA + Warm Film CSS
- **Boot loop**: `bash boot.sh` (load 31 skill + konteks), trigger di `TRIGGER.txt`
- **Last Updated**: 2026-06-13

### Dev lokal
```bash
npm install
npm run build
npm run db:migrate:local && npm run db:seed
pm2 start ecosystem.config.cjs
curl http://localhost:3000/health
```
