#!/usr/bin/env bash
# ============================================================
# 🔱 SOVEREIGN BOOT LOOP — loader
# Owner: Reza Estes / Haidar Faras + Gyss (spousal 50/50)
# Doctrine: MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 · D-1 Truth-Lock
#
# Usage:
#   bash boot.sh            -> load + report (default)
#   bash boot.sh --full     -> load + cat semua isi SKILL.md (untuk agent baca penuh)
#   bash boot.sh --install  -> extract ZIP skill baru dari uploaded_files lalu register
# ============================================================
set -uo pipefail

ROOT="/home/user/webapp"
SKILLS_DIR="$ROOT/skills"
TEAM_DIR="$ROOT/agentic-team-skills"
CTX_DIR="$ROOT/context"
UPLOAD="/home/user/uploaded_files"

cd "$ROOT" 2>/dev/null || { echo "❌ Workspace $ROOT tidak ditemukan"; exit 1; }

MODE="${1:-report}"

# ---------- --install: extract ZIP skill baru ----------
if [ "$MODE" = "--install" ]; then
  echo "📦 INSTALL MODE — scan ZIP skill di $UPLOAD"
  TEAM_NAMES="sovereign-orchestrator sovereign-cofounder sovereign-cto sovereign-cmo sovereign-cpo sovereign-cfo sovereign-coo sovereign-squad-engineering sovereign-squad-product sovereign-squad-marketing sovereign-squad-sales-cs sovereign-squad-opsfinance sovereign-specialists sovereign-team-boot sovereign-hermes-memory sovereign-claw-actuation"
  found=0
  for z in "$UPLOAD"/sovereign-*.zip; do
    [ -f "$z" ] || continue
    base=$(basename "$z" .zip)
    tmp=$(mktemp -d)
    if unzip -o -q "$z" -d "$tmp" 2>/dev/null; then
      src=$(find "$tmp" -name SKILL.md | head -1)
      if [ -n "$src" ]; then
        if echo "$TEAM_NAMES" | grep -qw "$base"; then
          mkdir -p "$TEAM_DIR/$base"; cp "$src" "$TEAM_DIR/$base/SKILL.md"
          echo "  + WHO  : $base"
        else
          mkdir -p "$SKILLS_DIR/$base"; cp "$src" "$SKILLS_DIR/$base/SKILL.md"
          echo "  + HOW  : $base"
        fi
        found=$((found+1))
      fi
    fi
    rm -rf "$tmp"
  done
  echo "✅ $found skill ter-register. Jalankan 'bash boot.sh' untuk load."
  exit 0
fi

# ---------- header ----------
echo "═══════════════════════════════════════════════════════════════"
echo "🔱 SOVEREIGN BOOT — $(date '+%Y-%m-%d %H:%M')"
echo "   Doctrine: MASTER-ARCHITECT v5.0+v7.0+v8.0 · D-1 Truth-Lock"
echo "═══════════════════════════════════════════════════════════════"

# ---------- count skills ----------
how_count=$(ls -d "$SKILLS_DIR"/*/ 2>/dev/null | wc -l | tr -d ' ')
who_count=$(ls -d "$TEAM_DIR"/*/ 2>/dev/null | wc -l | tr -d ' ')

echo ""
echo "📚 SKILLS HOW (skills/ — BAGAIMANA eksekusi): $how_count"
for d in "$SKILLS_DIR"/*/; do
  [ -d "$d" ] || continue
  name=$(basename "$d")
  ver=$(grep -m1 '^version:' "$d/SKILL.md" 2>/dev/null | awk '{print $2}')
  echo "   - $name ${ver:+(v$ver)}"
done

echo ""
echo "👔 SKILLS WHO (agentic-team-skills/ — SIAPA memutuskan): $who_count"
for d in "$TEAM_DIR"/*/; do
  [ -d "$d" ] || continue
  name=$(basename "$d")
  ver=$(grep -m1 '^version:' "$d/SKILL.md" 2>/dev/null | awk '{print $2}')
  echo "   - $name ${ver:+(v$ver)}"
done

# ---------- context ----------
echo ""
echo "📦 KONTEKS BRAND (context/):"
for d in "$CTX_DIR"/*/; do
  [ -d "$d" ] || continue
  n=$(ls "$d" 2>/dev/null | wc -l | tr -d ' ')
  echo "   - $(basename "$d")/ : $n dokumen"
done

# ---------- git state ----------
echo ""
echo "🗂  WORKSPACE:"
if [ -d "$ROOT/.git" ]; then
  last=$(git -C "$ROOT" log -1 --oneline 2>/dev/null)
  branch=$(git -C "$ROOT" branch --show-current 2>/dev/null)
  echo "   - git branch : ${branch:-?} · last commit: ${last:-none}"
else
  echo "   - git        : belum init"
fi

# ---------- doctrine reminder ----------
echo ""
echo "🔒 DOCTRINE LOCK AKTIF:"
echo "   1. Capture-not-Generate — foto asli user TIDAK di-AI-generate"
echo "   2. Privasi Gyss MUTLAK — identitas/foto/IG Gyss TIDAK di konten eksternal"
echo "   3. GYSS-CONSENT-PACK = blocker S-0 sebelum foto Gyss masuk R2"
echo "   4. Zero-cost bootstrap · Indonesia-first · Brutal-honest · Auditable"

# ---------- full dump mode ----------
if [ "$MODE" = "--full" ]; then
  echo ""
  echo "═══════════════════════════════════════════════════════════════"
  echo "📖 FULL SKILL DUMP (agent: baca & pegang sebagai instruksi aktif)"
  echo "═══════════════════════════════════════════════════════════════"
  for f in "$SKILLS_DIR"/*/SKILL.md "$TEAM_DIR"/*/SKILL.md; do
    [ -f "$f" ] || continue
    echo ""; echo "================ $f ================"; cat "$f"
  done
fi

# ---------- next-step hint ----------
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "✅ BOOT OK — $((how_count + who_count)) skill ter-load."
echo "   Agent: baca BOOT.md untuk routing. Jalankan 'bash boot.sh --full'"
echo "   bila perlu isi penuh tiap SKILL.md."
echo "   Siap perintah: full cycle / deploy / push / rapat c-suite / ..."
echo "═══════════════════════════════════════════════════════════════"
