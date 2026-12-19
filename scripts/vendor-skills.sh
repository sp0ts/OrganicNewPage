#!/usr/bin/env bash
# Copia las skills del proyecto en .claude/skills/ desde commits fijos de sus repos.
# Así funcionan igual en claude.ai/code (nube), en Claude Desktop y en GitHub Actions,
# sin depender de lo instalado en cada computador. Para actualizar una skill: cambia su commit y vuelve a ejecutar.
# Uso (desde la raíz del repo): bash scripts/vendor-skills.sh [--with-optional]
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
DEST="$ROOT/.claude/skills"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

fetch_repo() { # repo commit → imprime la carpeta local
  local repo="$1" commit="$2" dir="$TMP/${1//\//_}-${2:0:7}"
  if [ ! -d "$dir" ]; then
    git init -q "$dir"
    git -C "$dir" remote add origin "https://github.com/$repo.git"
    git -C "$dir" fetch -q --depth 1 origin "$commit"
    git -C "$dir" checkout -q FETCH_HEAD
  fi
  printf '%s' "$dir"
}

vendor() { # repo commit ruta-en-repo nombre-skill
  local repo="$1" commit="$2" src="$3" name="$4" dir
  dir="$(fetch_repo "$repo" "$commit")"
  [ -f "$dir/$src/SKILL.md" ] || { echo "ERROR: $repo@$commit no tiene $src/SKILL.md" >&2; exit 1; }
  rm -rf "${DEST:?}/$name"
  mkdir -p "$DEST"
  cp -R "$dir/$src" "$DEST/$name"
  if [ -z "$(find "$DEST/$name" -maxdepth 1 -iname 'license*' -print -quit)" ]; then
    for lic in LICENSE LICENSE.md LICENSE.txt; do
      if [ -f "$dir/$lic" ]; then
        cp "$dir/$lic" "$DEST/$name/LICENSE"
        break
      fi
    done
  fi
  printf 'https://github.com/%s/tree/%s/%s\n' "$repo" "$commit" "$src" > "$DEST/$name/SOURCE.txt"
  echo "OK  $name  <-  $repo@${commit:0:7}"
}

# Núcleo
vendor Jumpseller/ai                       4296cf2a4372605b2232972eb9d4c77b0d98377b skills/jumpseller-liquid                        jumpseller-liquid
vendor Jumpseller/ai                       4296cf2a4372605b2232972eb9d4c77b0d98377b skills/jumpseller-cli                           jumpseller-cli
vendor anthropics/claude-plugins-official  c9308d8f85c0dd11919e9c9620743e5246980241 plugins/frontend-design/skills/frontend-design frontend-design
vendor pbakaus/impeccable                  46fe6de8d5e75961bf8c950f2b6126ca9044c7a6 .claude/skills/impeccable                       impeccable

# Opcionales: animación y microinteracciones; auditoría responsive manual
if [ "${1:-}" = "--with-optional" ]; then
  vendor emilkowalski/skills 82d613b20ae1ef6e8c1951232d8f8edabf784f95 skills/emil-design-eng emil-design-eng
fi

echo
echo "Skills en $DEST:"
ls -1 "$DEST"
echo "Revisa el diff y haz commit de .claude/skills/."
