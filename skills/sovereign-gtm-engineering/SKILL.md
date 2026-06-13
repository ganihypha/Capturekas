---
name: sovereign-gtm-engineering
version: 2.0.0
description: >-
  GTM engineering: landing page, waitlist/lead capture ke D1, pricing
  page, SEO/OG meta, konten copy Indonesia-first, semua free-tier
  Cloudflare. Terinspirasi kisah CLAFTS Anthropic (AE non-coder bangun
  tool GTM internal dengan Claude). Trigger: "buat landing page", "waitlist",
  "lead capture", "pricing page", "GTM", "halaman marketing", "funnel",
  "SEO", "OG meta", "landing sub-brand", "halaman produk".
metadata:
  category: code-scaffolding
  skill_category: "5-code-scaffolding-templates"
  version_pack: "SOVEREIGN-SKILLS-PACK-v5.0"
  owner: "Reza Estes / Haidar Faras + Gyss (spousal 50/50)"
  doctrine: "MASTER-ARCHITECT-PROMPT v8.0 · D-1 Truth-Lock · Indonesia-first"
  generated: "2026-06-12"
  supersedes: "sovereign-gtm-engineering v1.0.0 (v4.0)"
  inspiration: "how Anthropic uses Claude for GTM — CLAFTS, voice tuning, bookend skills"
---

# sovereign-gtm-engineering v2.0.0 — GTM ENGINEERING

> Terinspirasi kisah CLAFTS (Anthropic GTM blog): non-coder → bangun tool GTM
> internal sendiri, ratusan iterasi system prompt, 80% sales org adopsi.
> **Pelajaran**: akurasi + voice tuning + iterasi = kunci GTM tool yang adopted.

## 🏗️ SCAFFOLD LANDING PAGE — Template Hono

### Route di `src/index.tsx`:

```typescript
// Landing page route
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>[Nama Brand] — [Tagline]</title>
      <!-- SEO -->
      <meta name="description" content="[Deskripsi 150 karakter]">
      <meta name="keywords" content="[keyword, indonesia, umkm]">
      <!-- OG / Social -->
      <meta property="og:title" content="[Nama Brand] — [Tagline]">
      <meta property="og:description" content="[Deskripsi OG]">
      <meta property="og:image" content="https://[domain]/static/og-image.png">
      <meta property="og:url" content="https://[domain]">
      <meta name="twitter:card" content="summary_large_image">
      <!-- Styles -->
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
      <link rel="stylesheet" href="/static/styles.css">
    </head>
    <body class="bg-white">
      <!-- HERO -->
      <section id="hero" class="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1A1A1A] to-[#2D2D2D]">
        <div class="text-center px-6 max-w-4xl mx-auto">
          <h1 class="text-5xl font-bold text-white mb-4">[Headline utama]</h1>
          <p class="text-xl text-gray-300 mb-8">[Subheadline — manfaat konkret]</p>
          <form id="waitlist-form" class="flex gap-3 justify-center flex-wrap">
            <input type="email" id="email-input" placeholder="email@kamu.com"
              class="px-4 py-3 rounded-lg text-gray-800 w-64" required>
            <button type="submit"
              class="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-lg transition">
              Daftar Gratis
            </button>
          </form>
          <p id="form-msg" class="text-green-400 mt-4 hidden">✅ Terdaftar! Kami akan hubungi kamu.</p>
        </div>
      </section>
      
      <!-- FEATURES -->
      <section id="features" class="py-20 px-6 max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-center mb-12">[Judul fitur]</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Feature cards disini -->
        </div>
      </section>
      
      <!-- PRICING -->
      <section id="pricing" class="py-20 bg-gray-50 px-6">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl font-bold mb-12">Harga Transparan</h2>
          <!-- Pricing cards -->
        </div>
      </section>

      <script src="/static/app.js"></script>
      <script>
        document.getElementById('waitlist-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('email-input').value;
          const res = await fetch('/api/waitlist', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ email })
          });
          if (res.ok) {
            document.getElementById('form-msg').classList.remove('hidden');
            document.getElementById('waitlist-form').classList.add('hidden');
          }
        });
      </script>
    </body>
    </html>
  `);
});
```

## 🗄️ WAITLIST API — D1 Backend

```typescript
// Tabel waitlist (migration)
// CREATE TABLE waitlist (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   email TEXT UNIQUE NOT NULL,
//   created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
//   source TEXT DEFAULT 'landing'
// );

app.post('/api/waitlist', async (c) => {
  const { email, source } = await c.req.json();
  if (!email || !email.includes('@')) {
    return c.json({ error: 'Email tidak valid' }, 400);
  }
  try {
    await c.env.DB.prepare(
      'INSERT OR IGNORE INTO waitlist (email, source) VALUES (?, ?)'
    ).bind(email, source || 'landing').run();
    return c.json({ success: true, message: 'Terdaftar!' });
  } catch (e) {
    return c.json({ error: 'Terjadi kesalahan' }, 500);
  }
});

// Admin: lihat waitlist (proteksi dengan simple token)
app.get('/api/admin/waitlist', async (c) => {
  const token = c.req.header('x-admin-token');
  if (token !== c.env.ADMIN_TOKEN) return c.json({ error: 'Unauthorized' }, 401);
  const result = await c.env.DB.prepare('SELECT * FROM waitlist ORDER BY created_at DESC').all();
  return c.json(result.results);
});
```

## 💰 PRICING PATTERN — Indonesia-first

```
Tiers standar SparkMind sub-brand:
- Free: [X fitur] gratis selamanya
- Starter: Rp [XX.000]/bulan — [manfaat utama]
- Pro: Rp [XX.000]/bulan — [manfaat lengkap]
- Brand Partner: Rp [XXX.000]/bulan — [manfaat premium]

Payment: Duitku (MoR Indonesia) — free di Y1
Currency: IDR selalu. USD hanya kalau user minta.
```

## 📊 KONTEN COPY — Voice Tuning (GTM best practice Anthropic)

```
VOICE GUIDE SparkMind:
- Bahasa: Campur Indonesia-English teknis (bukan formal resmi)
- Tone: Friendly, actionable, tidak lebay
- Headline: manfaat konkret, bukan fitur abstrak
- CTA: "Daftar Gratis" > "Get Started" > "Sign Up"
- Angka konkret: "hemat 10 jam/minggu" bukan "hemat banyak waktu"
- Social proof: jumlah UMKM, foto produk, testimoni singkat
- Iterasi: tulis 3 variasi headline → pilih yang paling konkret
```

## 🔍 SEO CHECKLIST

```
□ <title> mengandung keyword utama (maks 60 karakter)
□ <meta description> 120-160 karakter
□ OG image 1200x630px ada di public/static/
□ Heading hierarchy benar (H1 → H2 → H3)
□ Alt text semua gambar terisi
□ Sitemap.xml (opsional tapi bagus)
□ robots.txt ada
□ Page speed: Tailwind CDN OK, hindari banyak JS eksternal
```

## Gotchas

- Email waitlist = data pribadi → butuh privacy notice (UU PDP)
- Duitku integration = butuh KYC, siapkan dokumen badan usaha
- Tailwind CDN = OK untuk landing; produksi scaling → pertimbangkan purge
- OG image harus public URL, bukan localhost
- Rate limit endpoint /api/waitlist untuk cegah spam (invoke sovereign-enterprise-patterns)
