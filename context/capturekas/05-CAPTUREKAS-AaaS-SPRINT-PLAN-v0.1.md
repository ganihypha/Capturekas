# 05-CAPTUREKAS-AaaS-SPRINT-PLAN-v0.1.md

**OWNER**: Reza Estes / Haidar Faras + Gyss (spousal 50/50)
**DOCTRINE**: MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 OVERRIDE-LOCK · D-1 Truth-Lock
**DATE**: 2026-06-12 · **STATUS**: DRAFT v0.1 · TURN-2-DELIVERABLE · CANONICAL
**Bundle ID**: `CAPTUREKAS-AaaS-TURN2-BUNDLE-v0.1`
**Parent**: SB v0.1 §4 Roadmap Gated + 04-MASTER-ARCHITECT + 02-SD §4 T1-T8
**Time budget absolut**: **≤ 5 jam/minggu HARD CAP** (02-SD §2 aturan prioritas: BarberKas > MomentKas Gate 1 > CaptureKas)

═══════════════════════════════════════════════════════════════
🔒 KONTEKS KALENDER (D-1 HONEST — INI YANG BIKIN SPRINT INI UNIK)
═══════════════════════════════════════════════════════════════

| Tanggal | Event | Dampak ke CaptureKas |
|---|---|---|
| 2026-06-12 (D+0) | CaptureKas Turn-1 lock + NO-PIVOT start | Paper exercise BOLEH jalan |
| 2026-07-08 | **MomentKas Gate 1 verdict** (render ≥85%) + NO-PIVOT MomentKas selesai | Minggu 2026-07-06→07-12 = CaptureKas jam ≈ 0 (all-in MomentKas Gate 1) |
| 2026-07-12 | NO-PIVOT CaptureKas selesai | — |
| Ongoing | BarberKas v8.0 paying gate = PRIMARY | Setiap konflik jadwal → CaptureKas yang mengalah, by doctrine |

**Konsekuensi**: sprint plan ini pakai **elastic week** — target per-minggu, bukan per-hari. Slip 1 minggu karena BarberKas/MomentKas = BUKAN failure, dicatat di sprint log saja.

═══════════════════════════════════════════════════════════════

## §1. SPRINT MAP OVERVIEW (D+0 → D+60)

```
S-0 "Consent First"     D+0  → D+7    ≤ 3 jam   GATE: Appendix A-C signed
S-1 "Skeleton"          D+7  → D+14   ≤ 5 jam   infra + auth + hobby/sesi CRUD
S-2 "Photo Flow"        D+14 → D+21   ≤ 5 jam   upload pipeline + R2 + thumb
S-3 "Story Magic"       D+21 → D+28   ≤ 5 jam   caption queue + story view → GATE C1
S-R "Reveal"            D+28 → D+35   ≤ 2 jam   Gyss reveal (surprise protocol 02-SD §3.6)
S-4..7 "Beta-of-1"      D+35 → D+60   ≤ 2 jam/mgg observasi + fix kecil → GATE C2 eval D+63
```

**Total build time honest**: ~20 jam build + ~10 jam observasi/iterate = sesuai cap.

---

## §2. SPRINT-0 (D+0 → D+7) — "CONSENT FIRST" 🔒 BLOCKER

> TIDAK ADA satu byte pun foto Gyss masuk R2 sebelum sprint ini selesai. (SB §0 red flag #6)

| # | Task | Jam | Output |
|---|---|---|---|
| 0.1 | Tulis Appendix A-C consent pack final (template di 14-GATE-C2-PACK §2) | 0.5 | dokumen siap tanda tangan |
| 0.2 | Percakapan santai dengan Gyss: konsen beta tester #0, penyimpanan foto, AI caption, hak withdraw + purge, validasi nama "CaptureKas" + palette Warm Film | 1.0 | WA screenshot + sign |
| 0.3 | Log ke `consent_log` design (paper) + simpan evidence private | 0.5 | evidence_ref tercatat |
| 0.4 | Provision: subdomain DNS `capturekas.sparkmind.web.id`, R2 bucket `capturekas-photos`, D1 `capturekas-production`, KV namespace | 1.0 | infra kosong siap |
| **Exit gate S-0** | Konsen signed + nama/palette Gyss-approved (atau revisi) | | ✅/❌ |

**KALAU GYSS BILANG TIDAK** (nama jelek / nggak mau / nggak nyaman): hormati penuh → revisi sesuai maunya dia ATAU park project tanpa drama. Veto tanpa debat (02-SD §3.3).

**Surprise protocol tension (D-1 honest)**: 02-SD §3.6 ingin reveal sebagai hadiah jadi, TAPI konsen wajib duluan. Resolusi v0.1: **konsen dibicarakan sebagai "aku lagi bikinin kamu sesuatu buat foto-foto hobby-mu, boleh ya aku simpan fotomu di storage privat + AI bantu caption"** — konsen dapat, detail produk tetap surprise. Dua-duanya jalan.

---

## §3. SPRINT-1 (D+7 → D+14) — "SKELETON"

| # | Task | Jam | Ref |
|---|---|---|---|
| 1.1 | Hono project scaffold + Pages deploy hijau + PWA manifest | 1.0 | MA §7 |
| 1.2 | D1 migrations 0001 apply (local + prod) + seed 2 users (PIN) | 1.0 | MA §2 |
| 1.3 | Auth: PIN login → KV session + rate limit | 1.5 | MA §6 |
| 1.4 | Hobby CRUD + Sesi create/list (API + UI minimal Warm Film) | 1.5 | MA §4 |
| **Exit**: login di HP → buat hobby → buat sesi, deployed di subdomain | ~5.0 | |

## §4. SPRINT-2 (D+14 → D+21) — "PHOTO FLOW"

| # | Task | Jam | Ref |
|---|---|---|---|
| 2.1 | Client-side pipeline: multi-pick → canvas resize 1600/320 → EXIF parse | 2.0 | MA §7, T2 lock |
| 2.2 | `POST /sessions/:id/photos` batch upload → R2 orig+thumb + D1 row | 1.5 | MA §3-4 |
| 2.3 | Grid foto per-sesi + reorder + soft-delete | 1.0 | |
| 2.4 | Close-session ritual v1 (pilih cover, set ended_at) — **stopwatch test ≤ 2 menit** | 0.5 | SB red flag #2 |
| **Exit**: 30 foto dummy ter-upload < 90 detik di HP, grid tampil | ~5.0 | |

## §5. SPRINT-3 (D+21 → D+28) — "STORY MAGIC" → 🚦 GATE C1

| # | Task | Jam | Ref |
|---|---|---|---|
| 3.1 | Caption queue + cron drain + LLaVA id-ID + budget guard | 2.0 | MA §5 |
| 3.2 | Story page per-sesi (cover, narasi placeholder, grid, caption) — Warm Film polish | 1.5 | 08-DESIGN-SYSTEM |
| 3.3 | Timeline per-hobby | 0.5 | |
| 3.4 | Export-all zip + share link (buat/revoke) + GPS strip | 1.0 | Gyss Protocol #2, T6 |
| **Exit = GATE C1 dry-run (Reza, foto dummy)**: dokumentasi 1 sesi end-to-end **< 5 menit** | ~5.0 | |

### 🚦 GATE C1 — KILL SWITCH (SB §4)
- **Kriteria**: 1 sesi nyata end-to-end (buat sesi → upload → close → story tampil dengan caption) **< 5 menit**, di HP, tanpa error.
- **Fail** → max 2 fix-cycle (14 hari). Masih fail → **PARK**, tulis post-mortem 1 halaman, jangan baper (02-SD §5).
- Eval formal dengan Gyss terjadi di S-R (sesi nyata pertama dia).

## §6. SPRINT-R (D+28 → D+35) — "REVEAL" 🎁

| # | Task | Jam |
|---|---|---|
| R.1 | Polish final + seed hobby Gyss yang sudah diketahui (Ngafé, dll — biar tidak mulai dari kosong) | 1.0 |
| R.2 | **Reveal sebagai hadiah**: momen santai, install PWA di HP dia, biarkan dia eksplor TANPA tutorial formal | 0.5 |
| R.3 | Sesi hobby nyata pertama Gyss = Gate C1 eval sesungguhnya (observasi diam-diam, JANGAN intervensi) | 0.5 |

## §7. SPRINT-4..7 (D+35 → D+60) — "BETA-OF-1" → 🚦 GATE C2 eval D+63

- Mode: **observasi pasif** + fix bug yang Gyss laporkan organik. ≤ 2 jam/minggu.
- **DILARANG**: menagih usage, push notification "ayo dokumentasi!", KPI talk ke Gyss (02-SD §3.1).
- Boleh: kalau Gyss request fitur → triage vs Separation Lock (kalau dia minta fitur publik-estetik → catat sebagai sinyal Gate 2 MomentKas, jangan build — 02-SD §5).
- [P2] C5 Auto-Story: HANYA mulai kalau Gate C1 pass DAN ada sisa jam.

### 🚦 GATE C2 (D+63)
- **Kriteria**: ≥ 1 sesi/minggu × 4 minggu berturut (metrik observasi) + NPS verbal Gyss ≥ 8 (tanya santai sekali, bukan survey).
- **Pass** → percakapan Gate C3 santai (household multi-user). **Fail** → app tetap hidup sebagai arsip, brand-candidate status DICABUT diam-diam. Bukan kegagalan.

---

## §8. KPI DASHBOARD (metrik OBSERVASI, bukan target Gyss)

| Metric | Source | Target |
|---|---|---|
| Sessions/week (Gyss) | D1 query | ≥ 1 (Gate C2) |
| Time-to-close-session | client timing log | ≤ 2 menit |
| Caption success rate | photos.caption_status | ≥ 90% done |
| AI spend/bln | ai_budget | ≤ Rp 25K |
| Reza jam/minggu | git log audit | ≤ 5 |
| Crash/error 5xx | CF analytics | 0 yang dilihat Gyss |

## §9. RISK REGISTER SPRINT-LEVEL

| Risk | Mitigasi |
|---|---|
| BarberKas/MomentKas makan semua jam | Elastic week — slip dicatat, bukan dipaksa |
| Reza over-engineer (risk ~40%, 02-SD §5) | Scope = MA §0 anti-pattern list; review tiap exit gate |
| Gyss konsen tapi nggak nyaman setelah jalan | Re-konsen kapan pun; withdraw → 30-day purge, no question |
| LLaVA caption jelek/bahasa kaku | Caption = draft (T3 lock); kualitas naik via prompt bump, bukan blocker Gate C1 |
| Upload lemot di sinyal Purwokerto | Client resize agresif + batch retry; thumb-first render |

**Lanjut ke**: `08-CAPTUREKAS-AaaS-DESIGN-SYSTEM-v0.1.md`
