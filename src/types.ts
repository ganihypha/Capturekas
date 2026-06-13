// src/types.ts — Bindings + AppEnv
export type Bindings = {
  DB: D1Database
  KV: KVNamespace
  R2: R2Bucket
  AI: Ai
  CAPTUREKAS_PIN_SALT: string
  SESSION_SECRET: string
  CRON_KEY: string
}

export interface SessionUser {
  id: string
  display_name: string
  role: 'owner' | 'admin'
}

export type AppEnv = {
  Bindings: Bindings
  Variables: {
    user: SessionUser
  }
}
