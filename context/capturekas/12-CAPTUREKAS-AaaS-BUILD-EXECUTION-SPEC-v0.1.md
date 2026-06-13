# 12-CAPTUREKAS-AaaS-BUILD-EXECUTION-SPEC-v0.1.md

**OWNER**: Reza Estes / Haidar Faras — "Sovereign AI Dev" · Capster · Purwokerto
**CO-FOUNDER**: Gyss (spousal 50/50) · Niche Lead + Creative Director + Beta Tester #0
**DOCTRINE**: MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 OVERRIDE-LOCK · D-1 Truth-Lock
**DATE**: 2026-06-12 · **STATUS**: DRAFT v0.1 · TURN-4-DELIVERABLE · CANONICAL · PUBLIC-SAFE
**Bundle ID**: `CAPTUREKAS-AaaS-TURN4-BUNDLE-v0.1`
**Parent**: 04-MASTER-ARCHITECT v0.1 (schema/API verbatim) + 06-EXECUTE-PLAYBOOK v0.1 (fase A/B/C) + 07-AGENT-PRD v0.1 (A1/A2/A3) + 08-DESIGN-SYSTEM v0.1 (Warm Film)
**Mirror**: 12-MOMENTKAS-AaaS-DEPLOY-CLOUDFLARE-v0.3.1 (sibling) — tapi format BUILD SPEC, bukan deploy runbook
**Format**: **EXECUTION SPEC selevel kode** — file-by-file, checkpoint-based, resume-able. Dieksekusi di Turn-5+, BUKAN dokumen ini yang dieksekusi sekarang.

═══════════════════════════════════════════════════════════════
🔒 HARD CONSTRAINTS (7 — embed verbatim)
═══════════════════════════════════════════════════════════════

1. 100% `genspark.ai/ai_developer` + Cloudflare Pages/D1/KV/R2/Workers AI. ZERO local dev.
2. Niche-first: dokumentasi foto hobby personal Gyss.
3. Horizontal-play: `lib/` modules = L2 reusable ledger (zero CaptureKas-specific import).
4. D-1 Truth-Lock: setiap checkpoint punya VERIFY; checkpoint tanpa bukti = belum selesai.
5. ZERO payment infra.
6. NO-PIVOT honor s/d 2026-07-12.
7. **Byte foto Gyss = GATED S-0 Consent.** Build & dry-run = foto dummy Reza ONLY.

═══════════════════════════════════════════════════════════════

## §0. KENAPA SPEC INI ADA (INSIDEN 2026-06-12)

Percobaan build pertama mati kehabisan kredit di tengah penulisan `src/pages.ts`,
sandbox ter-reset, kerja hilang. Akar masalah forensik:

| Akar masalah | Fix di spec ini |
|---|---|
| Build linear panjang tanpa commit antara | **CHECKPOINT protocol**: commit git SETIAP checkpoint selesai — kerja tidak pernah hilang > 1 checkpoint |
| Tidak ada urutan file yang dikunci | §2 urutan file LOCKED — agent/Reza tinggal eksekusi, zero keputusan arsitektur di tengah jalan |
| Tidak tahu posisi saat resume | §1 tabel checkpoint + `git log --oneline` = posisi persis |
| Estimasi kredit tidak ada | §1 kolom estimasi — keputusan "cukup nggak kredit/jam sesi ini" diambil SEBELUM mulai |

---

## §1. CHECKPOINT MAP (RESUME PROTOCOL)

> **Aturan resume**: buka sesi baru → `cd /home/user/webapp && git log --oneline | head -5`
> → cocokkan commit message terakhir dengan tabel → lanjut checkpoint berikutnya. Selesai.

| CP | Nama | Isi | Est. jam | Commit message (LOCKED) | Sprint ref |
|---|---|---|---|---|---|
| **CP-0** | Provision | PHASE A penuh (06-PB §2): D1+KV+R2+secrets+Pages+domain | 1.0 | `CP-0: PHASE-A infra provisioned` | 05-SP 0.4 |
| **CP-1** | Config+Schema | wrangler.jsonc + migrations/0001 + seed dummy users + vite/ecosystem | 0.5 | `CP-1: config + schema + seed` | S-1 (1.2) |
| **CP-2** | Lib L2 | `lib/ai-budget.ts` `lib/llava-caption.ts` `lib/purge-job.ts` `lib/exif-cluster.ts` `lib/r2-photo-store.ts` | 1.0 | `CP-2: lib L2 reusable modules` | 03-MEMO §2 |
| **CP-3** | Auth+Core API | `src/types.ts` `src/util.ts` `src/auth.ts` `src/api.ts` (hobbies/sessions/photos) | 1.5 | `CP-3: auth + core API` | S-1 (1.3-1.4) |
| **CP-4** | Story+Share+Export+Admin API | story/timeline + share slug (GPS strip) + export-all + admin purge/drain | 1.0 | `CP-4: story share export admin API` | S-3 (3.3-3.4) |
| **CP-5** | Frontend PWA | `src/index.tsx` `src/pages.ts` + `public/static/app.js` (client resize+EXIF) + manifest + SW | 2.0 | `CP-5: PWA frontend Warm Film` | S-2 (2.1-2.4) |
| **CP-6** | Test+Polish | build, PM2, dry-run lokal end-to-end foto dummy, fix | 1.0 | `CP-6: local dry-run pass` | S-3 exit |
| **CP-7** | Deploy prod | migrations prod + pages deploy + domain + cron worker + Gate C1 dry-run 3× | 1.0 | `CP-7: production live` | PHASE C |

**Total honest: ~9 jam build** (lebih rendah dari estimasi 15 jam di 06-PB karena spec ini menghilangkan thinking-time; spread 2-3 minggu @ ≤5 jam, elastic week tetap berlaku).

**Aturan kredit**: kalau sesi tinggal sedikit kredit → SELESAIKAN checkpoint berjalan + commit, JANGAN mulai checkpoint baru. Checkpoint setengah jadi = commit dengan suffix `-WIP` lalu stop.

---

## §2. SPEC PER-CHECKPOINT (FILE-BY-FILE, LOCKED)

### CP-0 — PROVISION (eksekusi verbatim 06-EXECUTE-PLAYBOOK §2 A.1–A.6)

Tidak diulang di sini — 06-PB §2 sudah command-by-command. Output wajib: isi `11-PHASE-A-PROVISION-REPORT` dengan bukti. Catatan tambahan v0.1:
- `database_id` dan `kv id` hasil create → langsung tulis ke `wrangler.jsonc` SEBELUM commit CP-0.
- Seed users CP-0 pakai PIN **dummy sementara** (mis. Gyss=000000 placeholder, Reza=PIN asli) — PIN Gyss final di-set saat S-R Reveal.

### CP-1 — CONFIG + SCHEMA

**File 1: `wrangler.jsonc`** — verbatim 06-PB §2 A.2 (name `capturekas`, binding DB/KV/R2/AI, `pages_build_output_dir: "./dist"`, `nodejs_compat`).

**File 2: `migrations/0001_initial_schema.sql`** — **VERBATIM 04-MASTER-ARCHITECT §2** (8 tabel: users, hobbies, sessions, photos, stories, share_links, consent_log, ai_budget + 3 index). JANGAN improvisasi schema. Satu-satunya tambahan yang diizinkan: `IF NOT EXISTS` pada CREATE.

**File 3: `seed.sql`** — 2 user dummy + 1 hobby "Tes" + ai_budget row bulan berjalan (cap 25000). Foto = TIDAK di-seed (upload dummy via UI saat CP-6).

**File 4: `ecosystem.config.cjs`** — PM2 standard, args `wrangler pages dev dist --d1=capturekas-production --local --ip 0.0.0.0 --port 3000`.

**File 5: `.dev.vars`** (gitignored) — `CAPTUREKAS_PIN_SALT=dev-salt` `SESSION_SECRET=dev-secret` `CRON_KEY=dev-cron`.

**VERIFY CP-1**: `npx wrangler d1 migrations apply capturekas-production --local` sukses → `SELECT name FROM sqlite_master` tampil 8 tabel.

### CP-2 — LIB L2 REUSABLE (zero import dari `src/`)

| File | Kontrak (dari 07-AGENT-PRD) |
|---|---|
| `lib/ai-budget.ts` | `checkAndReserve(db, month, estRupiah): Promise<boolean>` + `commitUsage(db, month, neurons, rupiah)`. Reserve-before-call, commit-after. Cap default 25000. Konsumen: A1, A2 |
| `lib/llava-caption.ts` | `captionPhoto(ai, imageBytes, promptV): Promise<{status,caption?,tags?,neurons?,error?}>`. Model `@cf/llava-hf/llava-1.5-7b-hf`. Prompt id-ID LOCKED 04-MA §5.1 (konstanta `PROMPT_V1`). GPS/EXIF TIDAK dikirim ke model. Output teks ONLY (Capture-not-Generate) |
| `lib/purge-job.ts` | `runPurge(db, r2, nowMs): Promise<PurgeReport>`. Soft-deleted > 30 hari → hard delete **R2 dulu, baru D1** (photos → sessions → hobbies orphan). Log `purge_completed` ke consent_log. ZERO AI. Agent terpenting (07-PRD §4) |
| `lib/exif-cluster.ts` | `clusterByGap(photos, gapMs=45*60*1000): Cluster[]` — pure function, dipakai A2 Story [P2] |
| `lib/r2-photo-store.ts` | `putPhoto(r2, sessionId, photoId, origBytes, thumbBytes)` + `getStream(r2, key)` + key scheme `orig/{sid}/{pid}.jpg` / `thumb/{sid}/{pid}.jpg` (04-MA §3) |

**VERIFY CP-2**: `npx tsc --noEmit` hijau (atau `npm run build` tidak error di lib).

### CP-3 — AUTH + CORE API

| File | Isi |
|---|---|
| `src/types.ts` | `Bindings = { DB: D1Database; KV: KVNamespace; R2: R2Bucket; AI: Ai; CAPTUREKAS_PIN_SALT: string; SESSION_SECRET: string; CRON_KEY: string }` + `AppEnv` |
| `src/util.ts` | ulid-like id (Web Crypto), `sha256Hex(s)`, `nowMs()` |
| `src/auth.ts` | `POST /api/auth/login`: PIN → SHA-256(pin+':'+salt) match users → KV token 30d → cookie HttpOnly+Secure+SameSite=Lax. Rate limit KV: login 5x/15mnt/IP. `requireAuth` middleware, `requireAdmin` |
| `src/api.ts` | Routes CORE (04-MA §4 verbatim): hobbies CRUD (soft-delete) · sessions create/list/close (close = set cover + ended_at + enqueue captions `pending→queued`) · photos batch upload ≤10/req ≤2MB/file (validasi server) → r2-photo-store + D1 row · `PATCH /api/photos/:id` (caption_user MENANG selamanya — T3) |

**VERIFY CP-3**: build hijau + `curl -X POST localhost:3000/api/auth/login` (PM2 jalan) → 200 + Set-Cookie.

### CP-4 — STORY + SHARE + EXPORT + ADMIN API

| Route | Spec kunci |
|---|---|
| `GET /api/sessions/:id/story` | foto terurut sort_order + caption (user ?? ai) + narrative (user ?? ai) |
| `GET /api/hobbies/:id/timeline` | sesi DESC + cover thumb |
| `POST /api/share/:sessionId` / `DELETE /api/share/:linkId` | slug ≥26 char random, default OFF, revocable |
| `GET /s/:slug` | viewer publik read-only. **WAJIB**: cek revoked/expired → 404 · **strip exif_lat/lng dari response** (T6/PDP) · header `X-Robots-Tag: noindex, nofollow` · stream image via Worker (no presigned URL) · rate limit 120/jam/slug |
| `GET /img/:kind/:sid/:pid` | stream R2 via session ATAU valid share slug — tidak ada akses lain |
| `POST /api/export/all` | zip semua foto + JSON metadata → R2 `export/{id}.zip` + link sekali-pakai (Gyss Protocol #2). v0.1 boleh: manifest JSON + daftar URL batch kalau zip di Workers berat — HONEST di README |
| `POST /api/admin/cron/drain` | header `X-Cron-Key` — drain caption queue batch ≤30: budget guard (lib/ai-budget) → lib/llava-caption → update caption_status (`done/skipped_budget/failed` retry 2×) |
| `POST /api/admin/cron/purge` | header `X-Cron-Key` — lib/purge-job |

**VERIFY CP-4**: curl story endpoint dengan session dummy → JSON benar; `GET /s/invalidslug` → 404.

### CP-5 — FRONTEND PWA (Warm Film, 08-DESIGN-SYSTEM)

| File | Spec kunci |
|---|---|
| `src/index.tsx` | mount auth + api + pages route + serveStatic `hono/cloudflare-workers` |
| `src/pages.ts` | App shell SPA ringan: 3 view (**Album / Sesi / Pengaturan**), bottom bar 3 item, FAB `＋ Sesi`. Palette: Cream `#FAF6F0` bg · Sepia `#8B6F47` · Terracotta `#D98E73` accent · Charcoal Ink `#2B2B2B` teks. Tailwind CDN + dayjs CDN ONLY (CSP whitelist). Font system stack. Login view = PIN pad 6 digit besar |
| `public/static/app.js` | Client pipeline (T2 lock): multi-pick → `createImageBitmap` → canvas resize 1600px q85 + thumb 320px → EXIF parse client-side (taken_at, lat/lng) → POST batch dengan retry. Close-ritual 3 layar ≤2 menit: (1) pilih cover (2) judul+catatan (3) selesai → story |
| `public/manifest.json` | name "CaptureKas", theme `#FAF6F0`, display standalone, icons 192/512 |
| `public/sw.js` | cache app shell + thumb stale-while-revalidate. Upload offline-queue = [P2], v0.1 cukup retry manual |
| Copy untuk caption pending | **"lagi ditulis pelan-pelan…"** (bukan spinner teknis) — 08-DS tone |

**VERIFY CP-5**: buka via GetServiceUrl di HP → login PIN → buat hobby → buat sesi → upload 5 foto dummy → grid tampil.

### CP-6 — TEST + POLISH (lokal)

```
fuser -k 3000/tcp || true → npm run build → pm2 start ecosystem.config.cjs
→ migrasi+seed lokal → dry-run end-to-end foto dummy (stopwatch kasar)
→ drain caption manual via curl X-Cron-Key → cek caption_status done
→ purge dry-run: soft-delete 1 foto → set deleted_at mundur 31 hari via SQL → run purge → VERIFY R2 object hilang + D1 row hilang + consent_log entry
```

### CP-7 — DEPLOY PROD (tunduk routing deploy-skill sandbox; lihat 06-PB §2 A.6 + §3 cron)

- migrations apply prod → pages deploy → custom domain `capturekas.sparkmind.web.id`
- secrets prod: `CAPTUREKAS_PIN_SALT` `SESSION_SECRET` `CRON_KEY` via wrangler secret put
- Worker cron terpisah `capturekas-cron` (crons `0 19 * * *` + `0 20 * * *` UTC = 02:00/03:00 WIB) → call 2 endpoint admin dengan CRON_KEY
- Gate C1 dry-run 3× di HP jaringan seluler → isi `10-GATE-C1-REPORT`

---

## §3. ANTI-PATTERN GUARD (re-embed dari 04-MA §0 — cek tiap checkpoint)

❌ Multi-tenant/RBAC · ❌ face recognition · ❌ AI generate imagery · ❌ social graph/komentar/likes · ❌ server-side image processing berat · ❌ payment · ❌ framework agent — A1/A2/A3 = fungsi terdisiplin.

## §4. BRUTAL HONEST EPILOGUE

1. Spec ini = asuransi kredit. Kalau Turn-5 mati di tengah lagi, kerugian maksimal = 1 checkpoint, bukan 1 sesi.
2. Godaan terbesar saat eksekusi = "sekalian rapikan/upgrade X di luar spec". JANGAN. Deviasi dari spec = catat di 15-SPRINT-LOG, eksekusi tetap sesuai spec, debat belakangan.
3. Spec selevel ini bisa terasa over-dokumentasi untuk app 1-user. Benar — TAPI insiden kredit sudah membuktikan biayanya nyata. Sekali ini, dokumentasi = lebih murah dari improvisasi.

**Lanjut ke**: `11-CAPTUREKAS-AaaS-PHASE-A-PROVISION-REPORT-v0.1.md` (template — diisi saat CP-0)
