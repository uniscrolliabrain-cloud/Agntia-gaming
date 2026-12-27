# Descargas

Las rutas `estudio/…` y `recursos/…` están dentro de tu servidor: `/srv/agntia-world/proyectos/estudio` y `/srv/agntia-world/recursos`.

**Orden:** primero lo que baja solo, luego lo que pide un botón. Al acabar una: `./estudio bajado <nombre> --prueba "qué has comprobado"`.

## Bajan solas

### ○ 2.548 grabaciones de movimientos reales

- **De dónde:** https://github.com/una-dinosauria/cmu-mocap
- **Licencia:** Libre, también en productos; no revender suelto
- **Pesa:** 4,2 GB
- **Cómo:** `./estudio montar movimientos`
- **Dónde se guarda:** `estudio/movimiento/cmu`
- **Está bien si:** ./estudio buscar nadar
- **Quién:** Claude en el servidor · paso 1.3

### ○ HeadAudio y Rhubarb: mover la boca con la voz

- **De dónde:** https://github.com/met4citizen/HeadAudio
- **Licencia:** MIT
- **Pesa:** menos de 100 MB
- **Cómo:** `./estudio montar bocas`
- **Dónde se guarda:** `estudio/herramientas`
- **Está bien si:** Sale la versión de Rhubarb
- **Quién:** Claude en el servidor · paso 1.3

### ○ Stable Audio 3 Small-SFX: sonidos escritos

- **De dónde:** https://github.com/Stability-AI/stable-audio-3
- **Licencia:** Gratis hasta 1 M$ de ventas al año
- **Pesa:** unos 12 GB
- **Cómo:** `./estudio montar efectos-ia`
- **Dónde se guarda:** `estudio/herramientas/stable-audio-3`
- **Está bien si:** Crear un sonido de 3 segundos y oírlo
- **Quién:** Claude en el servidor · paso 1.3
- **Ojo:** Puede pedir cuenta de Hugging Face y aceptar su licencia. Sin probar.

### ○ Kimodo: movimientos escritos

- **De dónde:** https://github.com/localai-org/kimodo.cpp
- **Licencia:** Apache-2.0; solo modelos SOMA
- **Pesa:** unos 9 GB
- **Cómo:** `./estudio montar kimodo`
- **Dónde se guarda:** `estudio/herramientas/kimodo`
- **Está bien si:** Crear "a person rides a skateboard" y verlo
- **Quién:** Claude en el servidor · paso 1.6
- **Ojo:** Pide 7 GB de memoria libre. Sin probar.

### ○ Animales con movimiento, de Quaternius

- **De dónde:** https://quaternius.com/packs/ultimateanimatedanimals.html
- **Licencia:** CC0
- **Pesa:** míralo en su página
- **Cómo:** `world download asset-animated-animals-quaternius && world optimize asset-animated-animals-quaternius`
- **Dónde se guarda:** `recursos/originals/asset-animated-animals-quaternius`
- **Está bien si:** ./estudio buscar perro, después de actualizar la lista
- **Quién:** Claude en el servidor · paso 1.4
- **Ojo:** El World Computer ya lo tiene en su lista.

### ○ Arena, ladrillo, yeso, azulejo, tela, nieve y barro

- **De dónde:** https://ambientcg.com
- **Licencia:** CC0
- **Pesa:** míralo en su página
- **Cómo:** `Añadir los nombres a tools/world/packs.json de agntia-world y world download`
- **Dónde se guarda:** `recursos/originals/asset-ambientcg`
- **Está bien si:** La foto de cada textura
- **Quién:** Archivero · paso 1.4
- **Ojo:** Hay que elegir los nombres en la web.

## Piden que pulses un botón

### ○ KayKit Character Animations: 161 movimientos

- **De dónde:** https://kaylousberg.itch.io/kaykit-character-animations
- **Licencia:** CC0
- **Pesa:** míralo en su página
- **Cómo:** Botón Download, y «No thanks» si pide donativo
- **Dónde se guarda:** `estudio/entrada/kaykit-movimientos`
- **Está bien si:** Pasar «andar» a Tito
- **Quién:** Alfonso baja, archivero ordena · paso 1.5

### ○ Sonniss GDC 2026: efectos profesionales

- **De dónde:** https://gdc.sonniss.com
- **Licencia:** Libre de derechos; no repartir sueltos
- **Pesa:** 7,47 GB
- **Cómo:** Copiar los enlaces de descarga y dárselos a Claude en el servidor
- **Dónde se guarda:** `estudio/entrada/sonniss`
- **Está bien si:** Oír uno de cada carpeta
- **Quién:** Alfonso copia enlaces, sonidista elige · paso 1.5
- **Ojo:** No lo bajes al móvil: pesa mucho.

### ○ Más de 80 muebles, con baño y cocina

- **De dónde:** https://poly.pizza/bundle/Ultimate-House-Interior-Pack-2SXnFbwFzm
- **Licencia:** CC0
- **Pesa:** míralo en su página
- **Cómo:** Botón Download
- **Dónde se guarda:** `estudio/entrada/quaternius-casa`
- **Está bien si:** La foto de la lavadora al lado de la nuestra
- **Quién:** Alfonso baja, archivero ordena · paso 1.5

### ○ Peces, algas, coral y cofre

- **De dónde:** https://mint.gg/free-3d-models
- **Licencia:** CC0
- **Pesa:** unos MB cada uno
- **Cómo:** Buscar fish, coral, seaweed y treasure chest
- **Dónde se guarda:** `estudio/entrada/mint`
- **Está bien si:** Menos de 4.000 triángulos después de aligerar
- **Quién:** Alfonso baja, archivero ordena · paso 7.1
- **Ojo:** Hechos con IA y pesados: hay que aligerarlos. No he comprobado que estén esas piezas.

### ○ Sonidos sueltos que no estén en Sonniss

- **De dónde:** https://freesound.org
- **Licencia:** Solo con el filtro Creative Commons 0
- **Pesa:** míralo en su página
- **Cómo:** Buscar con el filtro puesto
- **Dónde se guarda:** `estudio/entrada/freesound`
- **Está bien si:** La licencia de cada uno, apuntada
- **Quién:** Sonidista · paso 8.1
- **Ojo:** Pide cuenta.

## Cómo llega del móvil al servidor

Bájalo en el móvil y usa la orden de [05-subir-fotos](../prompts/05-subir-fotos.md): también manda archivos zip.

<!-- Esta hoja la escribe «./estudio escribir». Cambia el .json, no esto. -->
