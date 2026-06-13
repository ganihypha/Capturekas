-- migrations/0001_initial_schema.sql · CaptureKas v0.1
-- VERBATIM 04-MASTER-ARCHITECT §2 (8 tabel + 3 index). Tambahan diizinkan: IF NOT EXISTS.

-- Single-user beta: users table tetap dibuat (C3+ ready) tapi seed 2 row fix
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,                      -- ulid
    display_name TEXT NOT NULL,               -- 'Gyss' / 'Reza'
    role TEXT NOT NULL CHECK (role IN ('owner','admin')),  -- Gyss=owner, Reza=admin
    pin_hash TEXT NOT NULL,                   -- SHA-256(pin + salt), Web Crypto
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS hobbies (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    name TEXT NOT NULL,                       -- 'Ngafé', 'Jalan pagi', 'Baking'
    emoji TEXT,                               -- picker sederhana
    color_hex TEXT,                           -- accent per-hobby (palette Warm Film)
    sort_order INTEGER NOT NULL DEFAULT 0,
    deleted_at INTEGER,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    hobby_id TEXT NOT NULL REFERENCES hobbies(id),
    user_id TEXT NOT NULL REFERENCES users(id),
    title TEXT NOT NULL,                      -- 'Ngafé di Menoreh Coffee'
    note_user TEXT,                           -- catatan bebas Gyss
    location_label TEXT,                      -- manual / EXIF-suggested, nullable
    started_at INTEGER NOT NULL,              -- dari EXIF foto pertama / manual
    ended_at INTEGER,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','closed')),
    cover_photo_id TEXT,                      -- FK photos.id (set saat close ritual)
    deleted_at INTEGER,
    created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_hobby ON sessions(hobby_id, started_at DESC);

CREATE TABLE IF NOT EXISTS photos (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL REFERENCES sessions(id),
    user_id TEXT NOT NULL REFERENCES users(id),
    r2_key_orig TEXT NOT NULL,                -- orig/{session_id}/{photo_id}.jpg (≤1600px)
    r2_key_thumb TEXT NOT NULL,               -- thumb/{session_id}/{photo_id}.jpg (320px)
    width INTEGER, height INTEGER,
    bytes INTEGER NOT NULL,
    exif_taken_at INTEGER,                    -- nullable
    exif_lat REAL, exif_lng REAL,             -- nullable, NEVER dipublikasi via share link
    caption_ai TEXT,                          -- LLaVA draft id-ID
    caption_user TEXT,                        -- edit manual — NEVER di-overwrite AI (T3 lock)
    tags_ai TEXT,                             -- JSON array dari LLaVA
    caption_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (caption_status IN ('pending','queued','done','skipped_budget','failed')),
    sort_order INTEGER NOT NULL DEFAULT 0,
    deleted_at INTEGER,
    created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_photos_session ON photos(session_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_photos_caption_status ON photos(caption_status) WHERE caption_status IN ('pending','queued');

CREATE TABLE IF NOT EXISTS stories (          -- [P2] C5 Auto-Story; row dibuat sejak CORE utk narasi manual
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE REFERENCES sessions(id),
    narrative_ai TEXT,                        -- draft Llama (P2)
    narrative_user TEXT,                      -- edit final manusia (T3 lock: manusia = final)
    generated_at INTEGER,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS share_links (      -- T6 lock: default OFF, revocable
    id TEXT PRIMARY KEY,                      -- = secret slug 26-char ulid+random
    session_id TEXT NOT NULL REFERENCES sessions(id),
    created_by TEXT NOT NULL REFERENCES users(id),
    revoked_at INTEGER,
    expires_at INTEGER,                       -- optional TTL
    view_count INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS consent_log (      -- first-class, Gyss Protocol
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    event_type TEXT NOT NULL CHECK (event_type IN
        ('grant_beta','grant_storage','grant_ai_caption','update','revoke','data_export','purge_completed')),
    consent_version TEXT NOT NULL,            -- 'capturekas-appendix-a-2026-06-vX'
    evidence_ref TEXT,                        -- 'wa-screenshot-2026-06-xx' (file di luar sistem, private)
    detail TEXT,                              -- JSON
    timestamp INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_budget (        -- hard cap enforcement (T8 lock)
    month TEXT PRIMARY KEY,                    -- '2026-06'
    neurons_used INTEGER NOT NULL DEFAULT 0,
    rupiah_est REAL NOT NULL DEFAULT 0,
    cap_rupiah REAL NOT NULL DEFAULT 25000,
    last_updated INTEGER NOT NULL
);
