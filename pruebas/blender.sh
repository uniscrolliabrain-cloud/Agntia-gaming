#!/usr/bin/env bash
# Prueba de verdad las plantillas en Blender. Tarda unos minutos. Uso: pruebas/blender.sh [carpeta]
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"; S="$(mkdir -p "${1:-$(mktemp -d)}" && cd "${1:-.}" && pwd)"; E="$R/plantillas/blender/ejemplos"; M="$R/herramientas/revisar-modelo.mjs"
for m in tito lola bruno; do "$R/estudio" blender muneco "$E/$m.json" "$S/$m"; node "$M" "$S/$m/$m.glb" --tipo muneco | tail -1; node "$M" "$S/$m/$m-lejos.glb" --tipo lejos | tail -1; done
for v in skate patinete bici moto quad; do "$R/estudio" blender vehiculo "$E/$v.json" "$S/$v"; node "$M" "$S/$v/$v.glb" --tipo vehiculo | tail -1
  for m in tito lola; do "$R/estudio" blender montar "$S/$m/$m.glb" "$S/$v/$v.glb" "$S/montar/$m-$v.glb"; node "$M" "$S/montar/$m-$v.glb" --tipo movimiento | tail -1; done; done
for o in lavadora tendedero cocina cesto fregona; do "$R/estudio" blender objeto "$E/$o.json" "$S/$o"; node "$M" "$S/$o/$o.glb" | tail -1; done
echo "Míralo en $S"
