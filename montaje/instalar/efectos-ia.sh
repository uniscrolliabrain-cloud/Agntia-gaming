#!/usr/bin/env bash
# Instala Stable Audio 3 Small-SFX: escribes un sonido y lo crea, sin gráfica. Ocupa unos 12 GB.
. "$(dirname "${BASH_SOURCE[0]}")/_comun.sh"
necesita git ""; necesita curl ""; disco 18; memoria 4
command -v uv >/dev/null || { curl -LsSf https://astral.sh/uv/install.sh | sh; export PATH="$HOME/.local/bin:$PATH"; }
D="$TALLER/herramientas/stable-audio-3"; traer https://github.com/Stability-AI/stable-audio-3 4007b6f2987bcb760626c2b4ae3e3541753984e9 "$D"
cd "$D"; uv sync
di "Abre https://huggingface.co/stabilityai/stable-audio-3-small-sfx y acepta su licencia si te la pide."
uv run hf auth whoami >/dev/null 2>&1 || uv run hf auth login
cp "$AQUI/montaje/efecto.py" "$D/efecto.py"; dueno
di "Listo. Prueba:"
di "  cd $D && uv run python efecto.py \"washing machine door closing, close up\" 3 $TALLER/sonido/puerta.wav"
