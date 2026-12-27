#!/usr/bin/env bash
# Lo que comparten los instaladores.
set -euo pipefail
AQUI="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TALLER="$("$AQUI/estudio" donde)"
di() { printf '%s\n' "$*"; }
para() { printf 'No sigo: %s\n' "$*" >&2; exit 1; }
necesita() { command -v "$1" >/dev/null || para "falta $1. $2"; }
disco() { mkdir -p "$TALLER"; local l; l=$(df -Pk "$TALLER" | awk 'NR==2{print int($4/1048576)}'); [ "$l" -ge "$1" ] || para "hacen falta $1 GB libres y hay $l"; di "Disco: $l GB libres"; }
memoria() { local m; m=$(awk '/MemAvailable/{print int($2/1048576)}' /proc/meminfo); [ "$m" -ge "$1" ] || para "hacen falta $1 GB de memoria libre y hay $m. Apaga antes lo que no uses: world stop"; di "Memoria: $m GB libres"; }
# Baja un repo en una versión fija: lo que se probó es lo que se instala.
traer() { local url=$1 sha=$2 dir=$3; if [ -d "$dir/.git" ]; then di "Ya estaba: $dir"; else mkdir -p "$dir"; git -C "$dir" init -q; git -C "$dir" remote add origin "$url"; fi
  [ "$(git -C "$dir" rev-parse HEAD 2>/dev/null || true)" = "$sha" ] || { git -C "$dir" fetch -q --depth 1 origin "$sha"; git -C "$dir" checkout -q --detach FETCH_HEAD; }; }
# En el World Computer los archivos son del usuario 10200.
dueno() { if [ "$(id -u)" = 0 ] && [[ "$TALLER" == /srv/agntia-world/* ]]; then chown -R 10200:10200 "$TALLER"; fi; }
