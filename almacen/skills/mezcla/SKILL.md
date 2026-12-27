---
name: mezcla
description: "Mezclar voz, música y efectos."
---

# Mezcla

1. Voz primero. La música baja sola cuando alguien habla.
2. Vídeo: -14 LUFS y pico de -1 dB. Juego: -18 LUFS.
3. Escucha en el altavoz del móvil y con cascos.
4. `ffmpeg -i mezcla.wav -af loudnorm=I=-14:TP=-1:LRA=11 final.wav`
