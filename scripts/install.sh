#!/usr/bin/env bash
set -euo pipefail

# install problem-solver-skills safely by creating non-destructive symlinks

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
SKILLS_SRC="${REPO_ROOT}/skills"

TARGET=""
CUSTOM_DIR=""
DRY_RUN=0

usage() {
  cat <<'EOF'
Usage: ./scripts/install.sh --target <antigravity|claude|codex|cursor|custom> [custom_dir] [--dry-run]

Options:
  --target <name>   Harness target: antigravity, claude, codex, cursor, or custom
  --dry-run         Show planned symlinks and collisions without writing anything
  -h, --help        Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      [[ $# -ge 2 ]] || { echo "Error: --target requires a value" >&2; exit 2; }
      TARGET="$2"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      if [[ "$TARGET" == "custom" && -z "$CUSTOM_DIR" ]]; then
        CUSTOM_DIR="$1"
        shift
      else
        echo "Error: unknown argument '$1'" >&2
        usage >&2
        exit 2
      fi
      ;;
  esac
done

case "$TARGET" in
  antigravity) DEST="${HOME}/.gemini/config/skills" ;;
  claude)      DEST="${HOME}/.claude/skills" ;;
  codex)       DEST="${HOME}/.agents/skills" ;;
  cursor)      DEST="${HOME}/.cursor/skills" ;;
  custom)
    [[ -n "$CUSTOM_DIR" ]] || { echo "Error: --target custom requires a directory path" >&2; exit 2; }
    DEST="$CUSTOM_DIR"
    ;;
  *)
    echo "Error: invalid or missing --target" >&2
    usage >&2
    exit 2
    ;;
esac

if [[ ! -d "$SKILLS_SRC" ]]; then
  echo "Error: skills directory not found at ${SKILLS_SRC}" >&2
  exit 1
fi

if [[ "$DRY_RUN" -eq 0 ]]; then
  mkdir -p "$DEST"
fi

linked=0
skipped_existing=0
collisions=0

for skill_path in "${SKILLS_SRC}"/*; do
  [[ -d "$skill_path" ]] || continue
  skill_name="$(basename "$skill_path")"
  target_link="${DEST}/${skill_name}"

  if [[ -L "$target_link" ]]; then
    current_target="$(readlink "$target_link")"
    if [[ "$current_target" == "$skill_path" ]]; then
      echo "OK (already linked): ${skill_name}"
      ((skipped_existing += 1))
    else
      echo "COLLISION (symlink points elsewhere, skipped): ${target_link} -> ${current_target}"
      ((collisions += 1))
    fi
  elif [[ -e "$target_link" ]]; then
    echo "COLLISION (non-symlink already exists, skipped): ${target_link}"
    ((collisions += 1))
  else
    if [[ "$DRY_RUN" -eq 1 ]]; then
      echo "DRY-RUN link: ${target_link} -> ${skill_path}"
    else
      ln -s "$skill_path" "$target_link"
      echo "Linked: ${target_link} -> ${skill_path}"
    fi
    ((linked += 1))
  fi
done

echo "Summary: target=${DEST} linked=${linked} already_linked=${skipped_existing} collisions=${collisions} dry_run=${DRY_RUN}"
