# Diferencias aceptadas

Cada fila que supere la tolerancia y se dé por buena se apunta aquí: página, ancho, sección y motivo.

## Tarea 7: Menú y pie

- `/` y `/es/`, sección `header`, 375, 768, 1280 y 1440 px (43–54 %): la cabecera de la portada es transparente sobre la portada. Mientras las páginas sean marcadores de posición, el fondo de la captura es otro (en la web antigua, la aurora y el titular). Se comprobó aislando la cabecera sobre fondo blanco: 0,00 % en 375 y 768 px; 0,14 % en 1280 px y 0,11 % en 1440 px, que es solo el enlace «Demo». Con «Demo» visible en las dos webs: 0,00 % en los cuatro anchos. Se vuelve a medir con el comando normal cuando exista la portada (Tarea 8 en adelante).
- Enlace «Demo» de la cabecera de la portada: `demo.js` lo muestra al cargar la demo. Hasta migrar la demo queda con `hidden` en la web nueva.

## Tarea 9: Hero y sistema por capas

- `/` y `/es/`, sección `#home`, 768 px (1,25 % / 1,31 %), 1280 px (0,70 % / 0,73 %), 1440 px (0,71 % / 0,73 %) y 375 px (21 % / 20,5 %, con la altura 67 px mayor en la web antigua): en la web antigua `demo.js` quita `hidden` al enlace «Probar la demo» al cargar, y en la nueva sigue oculto hasta migrar la demo (Tarea 10). Eso descentra el botón principal y, en 375 px, añade una fila. Con el enlace oculto en las dos webs (comparación aparte, mismas capturas): 0,00 % en 375 y 1280 px y 0,09 % en 768 y 1440 px, en las dos lenguas. Se vuelve a medir con el comando normal al migrar la demo.
- `#home`, 768 y 1440 px (0,09 %, con el enlace de demo oculto en las dos): antialiasing de los bordes de las capas con `transform-style: preserve-3d`.
