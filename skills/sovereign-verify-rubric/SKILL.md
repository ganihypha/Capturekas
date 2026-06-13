---
name: sovereign-verify-rubric
version: 1.0.0
description: >-
  Verifikasi output dengan rubrik DoD (Definition of Done) terstruktur.
  Adversarial pass, programmatic assertions, pairwise comparison. Impact
  tertinggi: "worth spending a week to make excellent" — Anthropic.
  Trigger: "verifikasi output", "rubrik DoD", "cek hasil", "adversarial
  review", "apakah sudah selesai", "DoD check", "quality gate", "review
  kode", "test coverage", "apakah sudah benar", "verify".
metadata:
  category: product-verification
  skill_category: "2-product-verification"
  version_pack: "SOVEREIGN-SKILLS-PACK-v5.0"
  owner: "Reza Estes / Haidar Faras + Gyss (spousal 50/50)"
  doctrine: "MASTER-ARCHITECT-PROMPT v8.0 · D-1 Truth-Lock"
  generated: "2026-06-12"
  new_in: "v5.0"
  inspiration: "Anthropic: verification skills = impact tertinggi. Worth 1 week engineer time."
---

# sovereign-verify-rubric v1.0.0 — VERIFICATION RUBRICS

> **"Worth having an engineer spend a week just making your verification skills excellent."**
> — Anthropic, Lessons from building Claude Code

## 🎯 RUBRIK 1 — Web App DoD (Definition of Done)

Invoke sebelum setiap deploy. COUNT items, JANGAN skip.

```
📋 WEB APP DOD RUBRIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BUILD:
□ npm run build → 0 error, 0 warning kritis
□ dist/ folder ada dan fresh (modified < 5 menit)
□ Bundle size < 10MB (wrangler limit)

API:
□ GET /            → HTTP 200
□ GET /api/health  → HTTP 200 (kalau ada)
□ POST /api/[endpoint] dengan payload valid → HTTP 200/201
□ POST /api/[endpoint] dengan payload kosong → HTTP 400
□ GET /api/[endpoint]/[id-tidak-ada] → HTTP 404
□ Error response format: { error: "...", code: "ERR_..." }

FRONTEND:
□ PlaywrightConsoleCapture → 0 error merah
□ CSS load (tidak ada 404 di static asset)
□ JavaScript load (tidak ada ReferenceError)
□ Form submit → response yang benar

SECURITY:
□ Secret scan clear (grep sk- | CLOUDFLARE | password di src/)
□ CORS dikonfigurasi (tidak '*' untuk endpoint sensitif)
□ Rate limiting aktif di endpoint publik

DATABASE (kalau pakai D1):
□ Migration applied (local atau production)
□ Query SELECT basic return data
□ INSERT/UPDATE idempotent (tidak duplicate di re-run)

DEPLOYMENT:
□ git status clean (tidak ada uncommited changes)
□ wrangler pages deploy → sukses
□ curl production URL → HTTP 200
□ README.md ter-update

SKOR: [X]/[Total] item PASS
STATUS: PASS (semua ✅) / FAIL ([list item yang gagal])
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## ⚔️ ADVERSARIAL PASS — Template

Gunakan setelah output signifikan (kode, desain, strategi):

```
🔍 ADVERSARIAL REVIEW — [nama output yang di-review]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Saya beralih ke mode reviewer kritis. Saya asumsikan output ini ada masalah.
Tujuan saya menemukan isu sebanyak mungkin sebelum deploy.]

SECURITY:
- [ ] Ada input yang tidak divalidasi?
- [ ] Ada secret yang mungkin ter-expose?
- [ ] Ada SQL/injection vector?

LOGIC:
- [ ] Ada edge case yang tidak dihandle?
- [ ] Kalau DB kosong → apa yang terjadi?
- [ ] Kalau request masal bersamaan → race condition?

PERFORMANCE:
- [ ] Query tanpa LIMIT di tabel yang bisa besar?
- [ ] N+1 query problem?
- [ ] Static asset tidak di-cache?

UX:
- [ ] Error message user-friendly?
- [ ] Loading state ada?
- [ ] Mobile friendly?

FINDINGS:
[list isu yang ditemukan, dari paling kritis]

VERDICT: PASS / FAIL (dengan [X] isu critical, [Y] isu minor)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## 📐 RUBRIK 2 — API Endpoint Checklist

```
API ENDPOINT RUBRIC — [nama endpoint]

METHOD & STATUS:
□ Happy path → HTTP 200/201 + body yang benar
□ Missing required field → HTTP 400 + pesan jelas
□ Invalid format (email, angka) → HTTP 400
□ Unauthorized → HTTP 401
□ Not found → HTTP 404
□ Server error → HTTP 500 + pesan generik (TANPA stack trace)

DATA:
□ Response JSON valid (valid JSON, tidak malformed)
□ Tipe data field sesuai ekspektasi (string, number, boolean)
□ Field yang tidak perlu tidak di-expose (password hash, internal ID)

IDEMPOTENCY:
□ GET endpoint → idempotent (bisa dipanggil berkali-kali)
□ POST buat data → tidak duplikat kalau dipanggil 2x dengan data sama
```

## 📊 RUBRIK 3 — GTM Landing Page

```
LANDING PAGE RUBRIC

KONTEN:
□ Headline mengandung benefit konkret (bukan fitur abstrak)
□ Subheadline memperjelas siapa target audience
□ CTA jelas dan actionable ("Daftar Gratis" bukan "Click Here")
□ Tidak ada placeholder text [bracket] yang tertinggal

SEO:
□ <title> 40-60 karakter, mengandung keyword utama
□ <meta description> 120-160 karakter
□ OG image ada (1200x630)
□ H1 ada, unik, mengandung keyword

FORM:
□ Email validation di client (format) + server (format + unique)
□ Success message muncul setelah submit
□ Error message muncul kalau email sudah terdaftar
□ Submit button disabled saat loading

PRIVACY (UU PDP):
□ Ada kalimat singkat tentang privasi di bawah form
□ Link ke privacy policy kalau ada

PERFORMANCE:
□ PlaywrightConsoleCapture → 0 error
□ Page load <3 detik (visual check)
```

## 🏆 PAIRWISE COMPARISON — Template

```
PAIRWISE: [Opsi A] vs [Opsi B]
Konteks: [apa yang sedang dibandingkan]

Kriteria          | A    | B    | Winner
─────────────────|──────|──────|───────
[Kriteria 1]     | [+/-]| [+/-]| [A/B]
[Kriteria 2]     | [+/-]| [+/-]| [A/B]
[Kriteria 3]     | [+/-]| [+/-]| [A/B]

ALASAN PEMENANG: [A/B] unggul karena [alasan konkret]
```

## Gotchas

- Self-preferential bias nyata: kalau kamu yang nulis kode = sulit verifikasi objektif
- Solusi: deliberate role switch ("sekarang saya reviewer kritis, bukan developer")
- DoD rubric harus COUNT bukan "kira-kira" — kalau 34/36 item pass, itu bukan PASS
- Adversarial pass yang baik = menemukan isu, bukan mengonfirmasi tidak ada isu
- "Itu sudah jelas benar" = tanda bahaya self-preferential bias
