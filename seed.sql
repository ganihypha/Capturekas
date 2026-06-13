-- seed.sql · CaptureKas v0.1 dummy data (CP-1)
-- PIN hash = SHA-256(pin + ':' + salt), salt 'dev-salt' (lihat .dev.vars).
-- Reza PIN=123456 (admin), Gyss PIN=000000 (owner, PLACEHOLDER — final di-set saat S-R Reveal).
-- Foto TIDAK di-seed (upload dummy via UI saat CP-6). Byte foto Gyss = GATED S-0.

INSERT OR IGNORE INTO users (id, display_name, role, pin_hash, created_at) VALUES
  ('usr_reza', 'Reza', 'admin', 'b12e3aaaef8d1bdb56cd76979c8f0f666a593a08272fcac8a6c4e3cdff60522c', 1749700000000),
  ('usr_gyss', 'Gyss', 'owner', '8100950e34fe515529fd00c2a29a0be479377101b1bb5449de4bacc40dd6f33b', 1749700000000);

INSERT OR IGNORE INTO hobbies (id, user_id, name, emoji, color_hex, sort_order, created_at) VALUES
  ('hob_tes', 'usr_gyss', 'Tes', '☕', '#D98E73', 0, 1749700000000);

INSERT OR IGNORE INTO ai_budget (month, neurons_used, rupiah_est, cap_rupiah, last_updated) VALUES
  ('2026-06', 0, 0, 25000, 1749700000000);
