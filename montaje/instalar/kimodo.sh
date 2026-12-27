#!/usr/bin/env bash
# Instala Kimodo: escribes un movimiento y lo crea. Baja unos 9 GB y gasta hasta 8 GB de memoria.
. "$(dirname "${BASH_SOURCE[0]}")/_comun.sh"
necesita docker "Instala Docker."; necesita git ""; D="$TALLER/herramientas/kimodo"
case "${1:-}" in apagar) docker compose -f "$D/docker-compose.yml" -f "$AQUI/montaje/kimodo.yml" stop; exit ;; esac
disco 20; memoria 7
traer https://github.com/localai-org/kimodo.cpp 75ed52d2d3ec767a9bac79d11060b65d99f61a89 "$D"; git -C "$D" submodule update -q --init --recursive --depth 1
docker compose -f "$D/docker-compose.yml" -f "$AQUI/montaje/kimodo.yml" up -d --build
di "Encendido en el puerto 8094, solo dentro del servidor. La primera vez tarda: baja los modelos."
di "Cómo va:      docker logs -f kimodo"
di "Para verlo en el móvil, desde Termux:  ssh -L 8094:127.0.0.1:8094 agntia   y abre http://localhost:8094"
di "Cuando acabes, apágalo: ./estudio montar kimodo apagar"
