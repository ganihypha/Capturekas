// src/index.tsx — CaptureKas entry. Mount auth + api (+ pages, share, img di CP-4/CP-5).
import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import type { AppEnv } from './types'
import { auth } from './auth'
import { api } from './api'

const app = new Hono<AppEnv>()

app.route('/api/auth', auth)
app.route('/api', api)

// Static assets (manifest, sw, app.js) — public/static/* + root files
app.use('/static/*', serveStatic({ root: './public' }))
app.use('/manifest.json', serveStatic({ path: './public/manifest.json' }))
app.use('/sw.js', serveStatic({ path: './public/sw.js' }))

app.get('/health', (c) => c.json({ ok: true, app: 'capturekas' }))

// SPA shell — Warm Film. Frontend logic di /static/app.js (vanilla, no build).
app.get('/', (c) => c.html(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1">
  <meta name="theme-color" content="#FAF6F0">
  <meta name="description" content="CaptureKas — setiap momen hobby, terabadikan dan tertata.">
  <link rel="manifest" href="/manifest.json">
  <link rel="apple-touch-icon" href="/static/apple-touch-icon.png">
  <link rel="icon" href="/static/icon-192.png">
  <title>CaptureKas</title>
  <link rel="stylesheet" href="/static/style.css">
</head>
<body>
  <div id="app"><div class="center muted" style="padding:80px"><span class="spin"></span></div></div>
  <script src="/static/app.js" defer></script>
</body>
</html>`))

export default app
