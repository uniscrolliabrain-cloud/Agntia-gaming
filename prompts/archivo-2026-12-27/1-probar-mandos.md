# Probar los mandos de Gaming (hecho)

```
Repo agente, rama feat/mandos-gran-mundo (commit 18ae60c2, sale de antesala).
El código está escrito y compila. Tu trabajo es PROBARLO EN PANTALLA y arreglar
lo que falle. No lo rehagas ni montes nada aparte.

ANTES: lee AGENTS.md, y en apps/web/src/workspaces/world-studio-v1 lee
GRAN_MUNDO.md (última sección), live/GranMundo.tsx, live/GranVista.tsx,
live/construido.ts, live/RodajePanel.tsx y live/open-engine.ts.

CÓMO: arranca la app de verdad en local, con datos de prueba y sin tocar
producción. Navegador con WebGL, en 390x844, 360x640 y 844x390 (tumbado).
Haz captura de cada pantalla y MÍRALA.

COMPRUEBA:
1. Gaming abre en Construir, se ve el mundo y no hay errores en consola.
2. Los botones de la izquierda cambian al mantener o deslizar.
3. Poner casa, árbol, coche y vecino. Tocar, mover, girar, escalar, pintar,
   duplicar, borrar y deshacer.
4. Panel: las 3 pestañas. Hora, clima, luz y gravedad se notan.
5. Personajes: cambiar mi ropa y guardar se ve en el mundo.
6. Jugar: nada tapa al personaje, corre con la palanca a fondo y los paneles
   se leen bien en claro y en oscuro.
7. Vista desde dentro: entrar y salir, andar, saltar, en barca, en criatura.
8. Subir a un coche, conducir y bajar: se queda donde lo dejas.
9. Rodaje: montar cámaras, grabar, ver la toma, de pie y tumbado. Botón Girar.
10. Un mundo antiguo (v1) convertido: su pueblo sale en el prado, cerca de
    x -850, z -25, y no en el lago.
11. Guardar, salir y volver a entrar: todo sigue.
12. Siguen funcionando mapa, criaturas, misiones, sala, sonido, mastermind
    y Elia.

AL ACABAR: pruebas de bringTown y clearSpot, tipos, test:web, audits y build.
PR hacia antesala, nunca a main. NO lo fusiones: espera mi sí.
```

Esta lista sirve de guía para probar cualquier cambio grande de Gaming.
