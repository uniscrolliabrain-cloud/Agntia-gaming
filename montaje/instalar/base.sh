#!/usr/bin/env bash
# Crea las carpetas del estudio en el servidor y comprueba qué hay instalado. Empieza por aquí.
. "$(dirname "${BASH_SOURCE[0]}")/_comun.sh"
necesita node "Instala Node 18 o más."; necesita git ""
mkdir -p "$TALLER"/{pedidos,referencias,armario,muneco,vehiculo,objeto,lugar,movimiento,sonido,musica,voz,mediateca,herramientas,entrada}; dueno
di "Carpetas del estudio: $TALLER"
for p in blender ffmpeg docker gltf-transform world; do command -v "$p" >/dev/null && di "  está    $p" || di "  no está $p"; done
if command -v docker >/dev/null && docker image inspect agntia-world/fabrica:local >/dev/null 2>&1; then di "  está    Blender, dentro del World Computer"; fi
"$AQUI/estudio" revisar
