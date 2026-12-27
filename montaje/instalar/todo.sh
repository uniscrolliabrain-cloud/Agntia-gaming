#!/usr/bin/env bash
# Monta la cocina entera, una cosa detrás de otra. Si algo falla, sigue y te lo dice al final.
. "$(dirname "${BASH_SOURCE[0]}")/_comun.sh"
MAL=()
for c in base movimientos bocas efectos-ia kimodo; do di ""; di "── $c"; bash "$AQUI/montaje/instalar/$c.sh" || MAL+=("$c"); done
di ""; di "── Lo que tienes que bajar tú, porque piden pulsar un botón"
"$AQUI/estudio" fuentes a-mano
[ ${#MAL[@]} = 0 ] && di "TODO MONTADO" || { di "Falta: ${MAL[*]}"; exit 1; }
