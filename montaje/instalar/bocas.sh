#!/usr/bin/env bash
# Instala HeadAudio (boca en directo) y Rhubarb (boca de audios grabados).
. "$(dirname "${BASH_SOURCE[0]}")/_comun.sh"
necesita git ""; necesita curl ""; necesita python3 ""
H="$TALLER/herramientas"; traer https://github.com/met4citizen/HeadAudio fda35c9b21197001787ddebdc877e0cd05ffc52e "$H/headaudio"
if [ ! -x "$H/rhubarb/rhubarb" ]; then
  T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
  curl -fsSL -o "$T/r.zip" https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.14.0/Rhubarb-Lip-Sync-1.14.0-Linux.zip
  echo "a9a9074862cff47b2d59b8bf399a678a3b0b74f9452ad6ad94cb292913dd8667  $T/r.zip" | sha256sum -c --quiet || para "el archivo de Rhubarb no es el que se probó"
  python3 -m zipfile -e "$T/r.zip" "$T/x"; rm -rf "$H/rhubarb"; mv "$T/x"/Rhubarb* "$H/rhubarb"; chmod +x "$H/rhubarb/rhubarb"
fi
dueno; "$H/rhubarb/rhubarb" --version
di "Para un audio en español:  $H/rhubarb/rhubarb -r phonetic -f json voz.wav"
