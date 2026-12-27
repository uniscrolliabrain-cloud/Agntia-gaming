"""Crea un efecto de sonido. Uso: uv run python efecto.py "descripción en inglés" segundos salida.wav"""
import sys

if len(sys.argv) != 4:
    sys.exit(__doc__)
import torchaudio
from stable_audio_3 import StableAudioModel

texto, segundos, salida = sys.argv[1], float(sys.argv[2]), sys.argv[3]
if not 0.5 <= segundos <= 120:
    sys.exit("Entre 0,5 y 120 segundos")
modelo = StableAudioModel.from_pretrained("small-sfx")
audio = modelo.generate(prompt=texto, duration=segundos)
audio = audio[0] if audio.ndim == 3 else audio
torchaudio.save(salida, audio.float().cpu().clamp(-1, 1), 44100)
print("guardado", salida)
