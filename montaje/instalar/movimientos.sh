#!/usr/bin/env bash
# Baja las 2.435 grabaciones de CMU: nadar, bailar, barrer, conducir. Ocupa unos 4 GB.
. "$(dirname "${BASH_SOURCE[0]}")/_comun.sh"
necesita git ""; disco 8
traer https://github.com/una-dinosauria/cmu-mocap 09a07f54f3bbb58797325f009282d0b2048a2871 "$TALLER/movimiento/cmu"; dueno
di "Listo: $(find "$TALLER/movimiento/cmu/data" -name '*.bvh' | wc -l) movimientos."
di "Para usar uno: ./estudio buscar nadar"
