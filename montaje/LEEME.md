# Montar el servidor

Una vez, entrando en tu servidor:

```bash
cd /root && { [ -d agntia-gaming ] || gh repo clone uniscrolliabrain-cloud/agntia-gaming; } && cd agntia-gaming && git pull -q && ./estudio montar todo
```

| Orden | Qué instala | Probado |
|---|---|---|
| `./estudio montar base` | Las carpetas | Sí |
| `./estudio montar movimientos` | 2.435 grabaciones de CMU | La bajada sí; de los movimientos, cuatro |
| `./estudio montar bocas` | HeadAudio y Rhubarb | Instalar sí; con voz en español, no |
| `./estudio montar efectos-ia` | Stable Audio 3 Small-SFX | **No** |
| `./estudio montar kimodo` | Kimodo | **No** |

Todo se instala en `./estudio donde`, en versiones fijas. No abre ningún puerto a internet.

Tu servidor tiene 12 GB de memoria: **Kimodo y un render grande no caben a la vez.** Apágalo al acabar con `./estudio montar kimodo apagar`.

## Lo que pide tarjeta gráfica

TRELLIS.2 (24 GB), SkinTokens (14 GB) y FLUX.2 klein (13 GB) no caben en tu servidor. Están fichados y dormidos en `biblioteca/fuentes.json`. FLUX y SkinTokens pueden caber en Kaggle; TRELLIS.2 necesita alquilar una máquina un rato.

## Blender

`./estudio blender` usa el Blender que encuentre: el de Agntia Code, o el del World Computer.
