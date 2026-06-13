# 08-CAPTUREKAS-AaaS-DESIGN-SYSTEM-v0.1.md

**OWNER**: Reza Estes / Haidar Faras — "Sovereign AI Dev" · Capster · Purwokerto
**CO-FOUNDER / CREATIVE DIRECTOR**: Gyss (spousal 50/50) — **pemegang veto final atas SEMUA isi dokumen ini**
**DOCTRINE**: MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 OVERRIDE-LOCK · D-1 Truth-Lock
**DATE**: 2026-06-12 · **STATUS**: DRAFT v0.1 · TURN-2-DELIVERABLE · ⏳ **SELURUH PALETTE & TONE = PROPOSED, PENDING GYSS**
**Bundle ID**: `CAPTUREKAS-AaaS-TURN2-BUNDLE-v0.1`
**Parent**: 01-SB §2 brand lock + 02-SD §3 Gyss Protocol + 04-MA §7 PWA spec + 05-SP S-0 exit gate
**Mirror pattern**: 08-BARBERKAS-AaaS-DESIGN-SYSTEM-v1.0 (struktur) — palette & soul 100% berbeda

═══════════════════════════════════════════════════════════════
🔒 HARD CONSTRAINTS (embed)
═══════════════════════════════════════════════════════════════

1. 100% genspark.ai/ai_developer + Cloudflare Pages. CDN-only frontend deps (Tailwind, dayjs).
2. Niche-first: dokumentasi hobby personal — bukan social app, bukan portfolio publik.
3. Horizontal-play: token + komponen reusable lintas sibling (`lib/session-gallery`).
4. D-1 Truth-Lock: dokumen ini PROPOSAL ke Creative Director, bukan keputusan final.
5. ZERO payment UI di v0.1 (03-MEMO).
6. NO-PIVOT honor.
7. **Spousal 50/50: Gyss veto tanpa debat — kalau dia bilang "warnanya nggak aku banget", seluruh §2 diganti, bukan dinegosiasi.**

═══════════════════════════════════════════════════════════════

## §0. D-1 PRE-AMBLE — STATUS DOKUMEN INI (BRUTAL HONEST)

Dokumen design system normal = CANONICAL. Dokumen ini SENGAJA bukan:

- CaptureKas adalah hadiah untuk **satu orang**. Design system-nya harus terasa seperti **dia**, bukan seperti "produk SaaS yang benar".
- Semua nilai di bawah = **best guess Reza** tentang selera Gyss (warm, film-look, lembut, tidak ramai) — di-encode supaya S-0 (Consent First) punya bahan konkret untuk co-design session, BUKAN supaya dipaksakan.
- **Exit gate**: dokumen ini naik ke v1.0 CANONICAL hanya setelah sesi co-design santai dengan Gyss (≤ 30 menit, sambil ngopi, tunjukkan mockup, dia pilih/coret).

**Anti-pattern di-block**:
- ❌ Dark mode default — ini album kenangan hangat, bukan dashboard ops (beda jiwa dengan BarberKas Steel-Blue).
- ❌ Gamification (streak, badge, confetti) — melanggar No Pressure Rule (02-SD §3.1).
- ❌ Notification badge merah / red dot — sumber pressure visual.
- ❌ Loading skeleton ramai / spinner besar — thumb-first render, tenang.
- ❌ Stock-photo placeholder estetik — empty state pakai ilustrasi garis sederhana, bukan foto orang lain.

---

## §1. DESIGN PHILOSOPHY — "WARM FILM"

### Core Principles

1. **Album, bukan feed** — Layout & motion meniru pengalaman membuka album foto fisik: tenang, kronologis, tanpa infinite-scroll dopamine. Tidak ada pull-to-refresh yang "menagih konten baru".
2. **Foto adalah bintangnya** — Chrome UI minimal. Warna UI = warna kertas; foto Gyss = satu-satunya elemen yang boleh saturated.
3. **Warm Film mood** — Terasa seperti cetakan film 35mm di album keluarga: cream paper, sepia ink, sentuhan terracotta. Nostalgic tapi tidak gimmick (no fake film grain berat, no light-leak overlay murahan).
4. **Mobile-first, one-thumb** — 95% usage = HP Gyss. Semua aksi primer dalam jangkauan ibu jari. Bottom action zone.
5. **≤ 2 menit ritual** — Close-session flow adalah momen UX paling kritis (SB red flag #2). Setiap layar di flow itu maksimal 1 keputusan.
6. **Bahasa Indonesia hangat-personal** — Bukan formal ("Anda"), bukan alay. Sapaan netral-lembut. Lihat §10.
7. **Privat by design, terlihat privat** — Tidak ada ikon share yang menonjol. Share = fitur tersembunyi di menu, default OFF (T6).

---

## §2. COLOR SYSTEM — WARM FILM PALETTE ⏳ PENDING GYSS

### Primary Palette (Light — DEFAULT & SATU-SATUNYA mode v0.1)

```css
:root {
  /* Paper — base surfaces */
  --paper:           #FAF6F0;   /* cream — bg utama (theme-color PWA) */
  --paper-warm:      #F3ECE2;   /* card / section alternate */
  --paper-deep:      #EAE0D2;   /* pressed / divider zone */

  /* Ink — text */
  --ink:             #2B2B2B;   /* charcoal — teks utama */
  --ink-soft:        #5C544B;   /* teks sekunder */
  --ink-faint:       #93897C;   /* placeholder / meta / timestamp */

  /* Sepia — struktur & aksen tenang */
  --sepia:           #8B6F47;   /* heading kecil, ikon aktif, border fokus */
  --sepia-soft:      #B49A75;   /* ikon idle, border kuat */
  --sepia-tint:      #F1E8DA;   /* bg chip/tag */

  /* Terracotta — satu-satunya warna "hidup" untuk aksi */
  --terra:           #D98E73;   /* primary action (tombol simpan, tutup sesi) */
  --terra-deep:      #C2755B;   /* hover / pressed */
  --terra-tint:      #F8E7DF;   /* bg highlight lembut, selected state */

  /* Functional (dipakai sehemat mungkin) */
  --ok:              #7A8B6F;   /* sage green — sukses (bukan hijau neon) */
  --warn:            #C99A4B;   /* amber redup — peringatan */
  --danger:          #B4564E;   /* brick red — hapus (bukan merah alarm) */

  /* Shadow & overlay */
  --shadow-soft:     0 1px 3px rgba(43,43,43,.08);
  --shadow-card:     0 2px 8px rgba(139,111,71,.10);
  --overlay:         rgba(43,43,43,.55);
}
```

### Aturan pemakaian warna

| Elemen | Warna | Catatan |
|---|---|---|
| Background app | `--paper` | selalu |
| Kartu sesi / story | `--paper-warm` + `--shadow-card` | |
| CTA primer (1 per layar MAX) | `--terra` | tombol "Tutup Sesi", "Simpan" |
| CTA sekunder | outline `--sepia-soft`, teks `--sepia` | |
| Tag / chip hobby | `--sepia-tint` bg + `--sepia` teks | + accent `color_hex` per-hobby sebagai dot kecil |
| Hapus / destructive | teks `--danger`, TIDAK pernah tombol blok merah besar | confirm 2 langkah |
| Caption AI (draft) | `--ink-faint` italic + label kecil "draf AI" | begitu diedit Gyss → `--ink` normal (T3 lock visual) |

### Per-hobby accent
`hobbies.color_hex` (04-MA §2) dipilih dari **6 swatch turunan Warm Film** saja (bukan color picker bebas — menjaga harmoni):
`#D98E73` terracotta · `#7A8B6F` sage · `#C99A4B` amber · `#8B6F47` sepia · `#A9747B` rosewood · `#6E7B8B` slate-dusk.

### Dark mode
❌ Tidak ada di v0.1. Kalau Gyss minta → masuk backlog dengan palette "Warm Film Night" (charcoal paper + cream ink), bukan invert otomatis.

---

## §3. TYPOGRAPHY

### Font Stack (system-first, zero font download = LCP cepat di sinyal Purwokerto)

```css
--font-body: ui-rounded, "SF Pro Rounded", "Segoe UI", system-ui, -apple-system, sans-serif;
--font-display: Georgia, "Times New Roman", serif;   /* judul story & tanggal — rasa album */
--font-mono: ui-monospace, monospace;                /* meta EXIF kecil, debug admin */
```

**Rasional**: serif untuk judul story = nuansa cetakan album; rounded sans untuk UI = hangat. Tanpa Google Fonts request (privacy + speed). ⏳ Kalau Gyss ingin font tertentu → boleh 1 font display via self-host woff2.

### Scale (mobile-first, rem)

| Token | Size | Weight | Pakai |
|---|---|---|---|
| `display` | 1.75rem | 600 serif | Judul story page |
| `title` | 1.25rem | 600 | Judul sesi di kartu |
| `body` | 1rem | 400 | Default, caption |
| `meta` | .8125rem | 400 | Tanggal, lokasi, EXIF |
| `micro` | .6875rem | 500 caps | Label kecil ("DRAF AI", tag) |

Line-height: body 1.6 (caption harus nyaman dibaca), heading 1.25. Max line length caption: 38ch.

---

## §4. SPACING — 8px grid

`4 / 8 / 12 / 16 / 24 / 32 / 48`. Padding kartu: 16. Gap grid foto: **2px** (rapat, ala contact-sheet film) — pengecualian sadar dari grid 8.

## §5. BORDER RADIUS

| Token | Nilai | Pakai |
|---|---|---|
| `r-photo` | 4px | thumbnail & foto (sedikit saja — foto film tidak bulat) |
| `r-card` | 12px | kartu sesi/story |
| `r-pill` | 999px | chip tag, tombol kecil |
| `r-btn` | 10px | tombol |

## §6. ELEVATION

Maksimal 2 level: `--shadow-soft` (chip, input) dan `--shadow-card` (kartu, modal). Tidak ada glow, tidak ada neumorphism.

---

## §7. COMPONENT LIBRARY (CORE — semua reusable di `lib/session-gallery.tsx`)

### Button
```html
<button class="btn-primary">Tutup Sesi ✨</button>
<!-- bg --terra, teks #FFF8F3, r-btn, py-3 px-5, font 600,
     active: scale(.98) + --terra-deep, min-height 48px (thumb target) -->
```

### Session Card (signature component)
```
┌─────────────────────────────┐
│ [cover photo, 16:9, r-photo]│
│ Ngafé di Menoreh Coffee     │  ← title, serif kalau closed
│ ☕ Ngafé · 12 Jun · 14 foto │  ← meta: emoji hobby + dot color_hex
└─────────────────────────────┘
```
Status `open` = border dashed `--sepia-soft` + label micro "SESI BERJALAN".

### Photo Grid (contact sheet)
- 3 kolom mobile (gap 2px), thumb 320 lazy-load, aspect-square object-cover.
- Tap → lightbox sederhana (swipe, caption di bawah, tombol edit caption).
- Reorder: long-press drag [CORE simple], tanpa animasi berlebih.

### Caption Block
```
[foto]
"Sore itu kopinya kemanisan, tapi ceritanya pas."   ← caption_user, --ink
  — atau —
"Secangkir kopi di meja kayu dekat jendela…"        ← caption_ai, --ink-faint italic
  DRAF AI ✎                                          ← micro label, tap = edit
```

### Close-Session Ritual (flow 3 layar, target total ≤ 2 menit)
1. **Pilih cover** — grid, tap satu, auto-next.
2. **Judul & catatan** — input judul (prefilled "{Hobby} — {tanggal}"), catatan opsional 1 field.
3. **Selesai** — 1 layar konfirmasi tenang: "Sesi tersimpan. Cerita & caption menyusul malam ini." (set ekspektasi caption async — 04-MA §5.2). TANPA confetti.

### Empty State
Ilustrasi garis sepia sederhana (kamera/album) + 1 kalimat:
> "Belum ada sesi. Kapan-kapan, kalau lagi jalanin hobi, fotonya bisa pulang ke sini."
TANPA tombol CTA besar yang menyuruh — No Pressure Rule.

### Story Page (per-sesi)
- Hero: cover full-width + judul serif + tanggal + lokasi (label manual; GPS TIDAK pernah render — T6/§6 MA).
- Narasi (`narrative_user` > `narrative_ai` [P2]) sebagai paragraf pembuka.
- Foto kronologis: single-column besar berselang grid 2 — ritme album.
- Footer: "Diabadikan dengan CaptureKas" micro, tanpa link marketing.

---

## §8. ICONOGRAPHY

- Library: **Lucide** via sprite SVG inline yang dipakai saja (≤ 15 ikon, no icon-font CDN berat).
- Stroke 1.75px, warna `--sepia-soft` idle / `--sepia` aktif.
- Set inti: camera, image-plus, folder-heart (hobby), notebook-pen (catatan), share-2 (tersembunyi di menu), download (export), trash-2, x, check, chevron, settings, log-out.
- Emoji hobby = emoji native (picker sederhana 24 pilihan) — personal & zero asset.

## §9. LAYOUT PATTERNS

### Mobile (default, 100% fokus)
```
┌──────────────────────┐
│ Header tipis: logo   │  ← wordmark kecil kiri, avatar/menu kanan
│ kecil + tanggal hari │
├──────────────────────┤
│ [content scroll]     │
│                      │
├──────────────────────┤
│ Bottom bar (3 item): │
│ 📔 Album · ＋ Sesi · ⚙ │  ← HANYA 3. "+" = FAB tengah --terra
└──────────────────────┘
```
- Safe-area inset iOS/Android dihormati (PWA standalone).
- Desktop/tablet: max-width 640px centered di atas `--paper-deep` — tetap terasa "album di atas meja". Tidak ada layout desktop khusus v0.1.

---

## §10. TONE OF VOICE (COPY id-ID)

### Style rules
1. Hangat, singkat, tidak menyuruh. Hindari kata kerja imperatif agresif ("Yuk upload sekarang!" ❌).
2. Kata "kamu" lowercase, tanpa "Anda".
3. AI selalu jujur dilabel "draf AI" — tidak pernah menyamar sebagai tulisan Gyss (T3).
4. Error tidak menyalahkan: "fotonya belum sempat naik — coba sekali lagi ya" (bukan "Upload failed: error 500").
5. Tidak ada copy FOMO/streak/reminder. Satu-satunya "ajakan" ada di empty state, pasif.

### Contoh

| Konteks | Copy |
|---|---|
| Sukses upload | "14 foto sudah pulang ke album ✓" |
| Caption pending | "Caption lagi ditulis pelan-pelan, nanti malam jadi." |
| Budget AI habis (skipped_budget) | "Bulan ini jatah caption AI sudah penuh — captionnya nyusul awal bulan, fotomu aman." |
| Konfirmasi hapus | "Hapus foto ini? Masih bisa dibalikin sampai 30 hari ke depan." |
| Export | "Semua kenanganmu, satu file. Link-nya cuma sekali pakai ya." |
| Share link dibuat | "Link rahasia dibuat. Siapa pun yang pegang link bisa lihat sesi ini — bisa kamu matikan kapan saja." |

---

## §11. ACCESSIBILITY (WCAG AA)

- Kontras teks: `--ink` di `--paper` = 12.6:1 ✓; `--ink-faint` hanya untuk meta ≥ .8125rem.
- `--terra` untuk teks ❌ (kontras kurang) — terracotta = bg tombol dengan teks `#FFF8F3` (4.6:1 ✓) atau elemen dekoratif.
- Touch target ≥ 44px. Focus ring 2px `--sepia`. `prefers-reduced-motion` → matikan semua transisi.
- Alt text foto = caption (user > ai > "Foto sesi {judul}").

## §12. LOGO / BRAND MARK ⏳ CO-DESIGN DENGAN GYSS

- Wordmark: "CaptureKas" — "Capture" serif `--ink`, "Kas" serif `--terra`. Sementara, pure text.
- Icon mark (PWA 192/512): kotak `r-card` `--paper` border `--sepia`, di dalamnya bingkai foto miring 3° + sudut folder — digambar SVG sederhana. **Final = keputusan Gyss di sesi co-design S-0.**
- Tagline di manifest: "Setiap momen hobby, terabadikan dan tertata."

## §13. MOTION

- Prinsip: **kertas, bukan kaca** — transisi opacity+translateY 8px, 160ms ease-out. Tidak ada spring bouncy, tidak ada parallax.
- Lightbox: fade 120ms. Upload progress: bar tipis 2px `--terra` di atas grid, bukan modal blocking.
- Long-press reorder: foto terangkat `--shadow-card` + scale 1.03 — selesai.

## §14. DESIGN TOKENS FILE

Token §2-§6 di-commit sebagai `src/styles/tokens.css` (CSS custom properties) + mapping kelas Tailwind via `tailwind.config` inline di CDN script. Single source of truth = file ini; perubahan = bump versi dokumen.

## §15. CROSS-BRAND VISUAL IDENTITY (kontras sengaja)

| Brand | Mood | Palette anchor |
|---|---|---|
| BarberKas | Dark Sovereign Steel-Blue, masculine ops | `#0A0F1A` + `#4A90E2` |
| KuratorKas | Gold curation | gold-heavy |
| MomentKas | Studio AI produce | (Track A internal) |
| **CaptureKas** | **Warm Film album pribadi** | `#FAF6F0` + `#D98E73` |

Tidak ada satu pun token yang shared antar-brand kecuali struktur file & komponen logic (`lib/session-gallery` di-theme via CSS vars) — visual DNA sengaja dipisah.

---

## §16. EXIT GATE DOKUMEN INI

- [ ] Sesi co-design santai dengan Gyss (≤ 30 menit): tunjukkan palette swatch + 2 mockup layar (Album list + Story page)
- [ ] Gyss approve / revisi: warna, nama, font display, icon mark, 6 swatch hobby
- [ ] Hasil → bump v0.1 → v1.0 CANONICAL, log di `consent_log` event `update` (creative sign-off)
- [ ] KALAU Gyss bilang "aku nggak suka semuanya" → §2-§13 dibuang TANPA drama, dia yang pegang kuas. Dokumen ini cuma kanvas awal.

**Lanjut ke**: `MANIFEST-TURN2.md` → Turn-3 (`06-EXECUTE-PLAYBOOK`, `07-AGENT-PRD`, `09-TODO-CHECKLIST`, `GYSS-CONSENT-PACK`)
