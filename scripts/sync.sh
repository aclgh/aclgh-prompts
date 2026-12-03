#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
SKILLS_SRC="${REPO_ROOT}/skills"

DRY_RUN=0
UNINSTALL=0

usage() {
  cat <<'EOF'
Usage: ./scripts/sync.sh [--dry-run | --uninstall | --help]

Symlink every skill under skills/<name>/ (containing SKILL.md) into:
  - ~/.gemini/config/skills/<name>
  - ~/.agents/skills/<name> (if ~/.agents/skills exists)
EOF
}

for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --uninstall) UNINSTALL=1 ;;
    -h|--help) usage; exit 0 ;;
    *)
      echo "[ERROR] Unknown option: $arg" >&2
      usage >&2
      exit 1
      ;;
  esac
done

TARGETS=("$HOME/.gemini/config/skills")
if [[ -d "$HOME/.agents/skills" ]]; then
  TARGETS+=("$HOME/.agents/skills")
fi

if [[ ! -d "$SKILLS_SRC" ]]; then
  echo "[INFO] No skills directory found at $SKILLS_SRC"
  exit 0
fi

shopt -s nullglob
skill_dirs=("$SKILLS_SRC"/*/)
shopt -u nullglob

if [[ ${#skill_dirs[@]} -eq 0 ]]; then
  echo "[INFO] No skills found under $SKILLS_SRC"
  exit 0
fi

for skill_dir in "${skill_dirs[@]}"; do
  skill_dir="${skill_dir%/}"
  [[ -f "$skill_dir/SKILL.md" ]] || continue
  skill_name="$(basename "$skill_dir")"

  for target_root in "${TARGETS[@]}"; do
    link_path="${target_root}/${skill_name}"

    if [[ $UNINSTALL -eq 1 ]]; then
      if [[ -L "$link_path" ]]; then
        current_target="$(readlink "$link_path")"
        if [[ "$current_target" == "$skill_dir" ]]; then
          if [[ $DRY_RUN -eq 1 ]]; then
            echo "[DRY-RUN] rm \"$link_path\""
          else
            rm "$link_path"
            echo "[REMOVED] $link_path"
          fi
        else
          echo "[SKIP] $link_path points elsewhere ($current_target)"
        fi
      fi
      continue
    fi

    if [[ ! -d "$target_root" ]]; then
      if [[ $DRY_RUN -eq 1 ]]; then
        echo "[DRY-RUN] mkdir -p \"$target_root\""
      else
        mkdir -p "$target_root"
      fi
    fi

    if [[ -L "$link_path" ]]; then
      current_target="$(readlink "$link_path")"
      if [[ "$current_target" == "$skill_dir" ]]; then
        echo "[OK] $link_path -> $skill_dir"
        continue
      fi
      if [[ $DRY_RUN -eq 1 ]]; then
        echo "[DRY-RUN] ln -sfn \"$skill_dir\" \"$link_path\""
      else
        ln -sfn "$skill_dir" "$link_path"
        echo "[UPDATED] $link_path -> $skill_dir"
      fi
    elif [[ -e "$link_path" ]]; then
      echo "[WARN] $link_path exists and is not a symlink; skipping"
    else
      if [[ $DRY_RUN -eq 1 ]]; then
        echo "[DRY-RUN] ln -s \"$skill_dir\" \"$link_path\""
      else
        ln -s "$skill_dir" "$link_path"
        echo "[LINKED] $link_path -> $skill_dir"
      fi
    fi
  done
done
