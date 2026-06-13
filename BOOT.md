# 🔱 SOVEREIGN BOOT LOOP — Entry Point Sesi Baru

> **Owner**: Reza Estes / Haidar Faras + Gyss (spousal 50/50)
> **Doctrine**: MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 OVERRIDE-LOCK · D-1 Truth-Lock
> **Fungsi**: Satu kalimat trigger → semua doctrine + skill + konteks brand ter-load → agent standby/lanjut kerja.
> **Kenapa ada**: Menghentikan capek prompting manual tiap sesi/tiap hari di genspark.ai/ai_developer.

═══════════════════════════════════════════════════════════════
## ⚡ CARA PAKAI (UNTUK REZA — BACA INI SAJA)
═══════════════════════════════════════════════════════════════

**Tiap buka sesi baru di genspark.ai/ai_developer, paste 1 kalimat ini:**

```
Boot sovereign. Baca BOOT.md di /home/user/webapp, jalankan bash boot.sh, load semua skill + konteks, lalu lapor status dan standby.
```

Selesai. Agent akan otomatis:
1. Jalankan `boot.sh` → load 25 skill + doctrine + konteks CaptureKas/MomentKas
2. Lapor status boot (skill loaded, plan akun, last commit, project aktif)
3. Standby — atau langsung lanjut kalau kalimatmu sudah mengandung perintah kerja.

**Mau langsung kerja?** Tambahkan perintah di akhir kalimat, contoh:
```
Boot sovereign, jalankan boot.sh, lalu lanjut full cycle CaptureTKas dari sprint terakhir.
```

═══════════════════════════════════════════════════════════════
## 🤖 INSTRUKSI UNTUK AGENT (WAJIB DIIKUTI SAAT BOOT)
═══════════════════════════════════════════════════════════════

Saat user memicu boot, JALANKAN urutan EXACT ini — jangan skip:

### Langkah 1 — Jalankan loader
```bash
cd /home/user/webapp && bash boot.sh
```
Output `boot.sh` = daftar semua skill + ringkas konteks. BACA seluruhnya
dan PEGANG sebagai instruksi aktif sesi ini.

### Langkah 2 — Load skill sebagai playbook aktif
Dua pack saling melengkapi (composing skills, ala Anthropic):
- **`skills/`** (SOVEREIGN-SKILLS) = **BAGAIMANA** eksekusi teknis (code → deploy → verify)
- **`agentic-team-skills/`** = **SIAPA** yang memutuskan (CTO/CFO/CMO/COO/CPO + squads)

Baca tiap `SKILL.md`, pegang isinya sebagai instruksi aktif.

### Langkah 3 — Urutan prioritas jika konflik antar-skill
```
zero-trust (keamanan) > verify-rubric (DoD) > skill spesifik fase
> orchestrator/fullstack-cycle (orkestrator) > team C-Suite/squad
> default system
```
**7 Non-Negotiables doctrine SELALU menang.**

### Langkah 4 — Laporan boot (1 blok singkat ke user)
```
🔱 SOVEREIGN BOOT OK
- Skills loaded : <n> HOW + <m> WHO
- Workspace     : <ada/kosong> · last commit: <oneline>
- Project aktif : <CaptureKas / MomentKas / lain>
- Siap          : sebut perintah ("full cycle" / "deploy" / "push" / "rapat c-suite" / ...)
```

### Langkah 5 — Auto-continue
Jika kalimat user SUDAH mengandung perintah kerja (mis. "...lalu lanjut
full cycle" / "resume dan deploy") → JANGAN berhenti di laporan boot.
Langsung eksekusi skill yang relevan.

═══════════════════════════════════════════════════════════════
## 🧭 ROUTING TABLE (perintah user → skill)
═══════════════════════════════════════════════════════════════

| User bilang | Skill / Role |
|---|---|
| "full cycle" / "kerjakan semua" / "selesaikan" | `sovereign-fullstack-cycle`* / `sovereign-workflow-ops` |
| "jalankan" / "restart" / "log" / "reset db" | `sovereign-workflow-ops` |
| "deploy" / "production" / "BYOK" | `sovereign-cf-byok-deploy` |
| "push github" / "buat repo" | `sovereign-github-push` |
| "pecah tugas" / "paralel" / "tugas besar" | `sovereign-orchestration-patterns` |
| "verifikasi" / "review" / "DoD" / "sudah benar?" | `sovereign-verify-rubric` |
| "aman?" / "secret" / "zero trust" / "scan" | `sovereign-zero-trust` |
| "review pelajaran" / "dreaming" | `sovereign-memory-dreaming` |
| "konteks MomentKas" | `sovereign-momentkas-context` |
| "arsitektur / stack / deploy strategy" | `sovereign-cto` |
| "konten / SEO / brand / growth" | `sovereign-cmo` → `squad-marketing` |
| "PRD / fitur / backlog / prioritas" | `sovereign-cpo` → `squad-product`* |
| "harga / runway / pajak / invoice" | `sovereign-cfo` → `squad-opsfinance` |
| "SOP / ops harian / triage" | `sovereign-coo` |
| "coding / build / test / fix bug" | `squad-engineering` |
| "ingat / simpan pelajaran" | `sovereign-hermes-memory` |
| "legal / PDP / security / data" | `sovereign-specialists` |
| "rapat c-suite / keputusan strategis" | `sovereign-cofounder`* memimpin, C-Suite memberi posisi |
| task multi-domain | `sovereign-orchestrator` pecah & route |
| "boot full team" / "spawn company" | `sovereign-team-boot` |

`*` = skill ada di pack besar yang ter-truncate saat upload — lihat MISSING SKILLS di bawah.

═══════════════════════════════════════════════════════════════
## 📦 KONTEKS BRAND TERSEDIA (folder context/)
═══════════════════════════════════════════════════════════════

- `context/capturekas/` — 17 dokumen CaptureKas (Turn 1-4): doctrine, master-architect, sprint, build-spec, gate reports, design system, consent pack.
- Doctrine lock penting (dari 02-SECRET-DOCTRINE §3 Gyss Protocol):
  - **Capture-not-Generate** — foto asli user TIDAK pernah di-AI-generate.
  - **Privasi Gyss MUTLAK** — foto/identitas/IG handle Gyss TIDAK pernah muncul di demo, screenshot, pitch, atau konten eksternal apapun.
  - **GYSS-CONSENT-PACK = blocker S-0** — tanpa tanda tangan, byte foto Gyss pertama DILARANG masuk R2.

═══════════════════════════════════════════════════════════════
## ⚠️ D-1 TRUTH-LOCK: BATAS PLATFORM (JUJUR)
═══════════════════════════════════════════════════════════════

1. **Skill custom ini TIDAK terdaftar otomatis di `<available_skills>` sistem genspark** — registry itu dikontrol platform, bukan kita. Jadi "loop 100% otomatis tanpa prompting sama sekali" itu **tidak mungkin** di platform ini.
2. **Yang BISA (dan ini yang dibangun)**: menekan biaya prompting jadi **1 kalimat boot** + persistensi via folder `skills/` di repo (auto-push tiap turn ke Second Brain). Sesi berikutnya, workspace auto-restore → cukup paste 1 kalimat lagi.
3. Folder `skills/` di repo = jalur persistensi paling andal. 