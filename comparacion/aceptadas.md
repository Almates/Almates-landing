# Diferencias aceptadas

Cada fila que supere la tolerancia y se dé por buena se apunta aquí: página, ancho, sección y motivo.

## Tarea 7: Menú y pie

- Sin diferencias pendientes. Las de la cabecera de la portada (fondo transparente sobre secciones sin migrar y enlace «Demo» oculto) se resolvieron con el hero (Tarea 9) y la demo (Tarea 10): `header` en `/` y `/es/` da 0,00 % en los cuatro anchos con el comando normal.

## Tarea 9: Hero y sistema por capas

- Sin diferencias pendientes. El enlace «Probar la demo» ya aparece al montarse la demo (Tarea 10): `#home` en `/` y `/es/` da 0,00 % en los cuatro anchos con el comando normal.

## Tarea 10: Demo y recorrido

- Sin diferencias pendientes. `#demo` (estado inicial con movimiento reducido, modo manual): 0,00–0,01 % en los cuatro anchos y las dos lenguas.
- Comprobado aparte, fuera de `comparar:capturas`: el recorrido automático pausado en siete momentos de reposo (375, 768, 1280 y 1440 px, las dos lenguas, con la inclinación de `motion.js` anulada en las dos webs porque se migra en la Tarea 16) da 0,00–0,17 %; lo poco que difiere es la barra de avance del paso, que siempre se mueve y se pausa con unos milisegundos de diferencia. El modo manual paso a paso (avanzar, elegir opciones, cola, Atrás, Repetir, pasos de arriba y vistas del móvil) da 0,00–0,01 % con el mismo aviso para lectores de pantalla y el mismo foco.

## Tareas 11, 12 y 13: Sistemas, servicios, usos, proyectos y tecnologías

- `#services`, `#use-cases` y `#technologies` en `/` y `/es/`: 0,00 % en los cuatro anchos (tecnologías hasta 0,13 % en 1280 y 1440 px, por el antialiasing de los logos).
- `#projects`: 0,00 % en los cuatro anchos.
- Comprobado aparte: con ventana de 1280 × 900 y movimiento sin reducir, los cuatro pisos de Servicios se apilan pegajosos en las mismas posiciones que en `dist/` (cinco posiciones de desplazamiento).
- Las capturas se hacen con `reducedMotion: 'reduce'`. La entrada del panal de tecnologías (`dist/motion.js`) y el desplazamiento de las ventanas de Servicios (`data-velocidad`) no se han portado todavía (Tarea 16): con movimiento reducido las dos webs muestran el mismo estado.

## Tareas 14 y 15: Proceso

- `#process` en `/` y `/es/` con movimiento reducido: 0,00–0,07 % en los cuatro anchos. El DOM de las cuatro láminas visibles es idéntico al de `dist/` (mismo contenido de cada SVG, mismo texto de la sección).
- Comprobado aparte, con movimiento: cada escena congelada con un reloj virtual en tres instantes de su guion (1280 y 375 px, las dos lenguas): 0,00–0,49 %. Lo que más difiere es Prototipo a los 6,6 s, cuando los dos bloques de la derecha se cruzan a unos 160 px/s: Motion 14 (`dist/`) arranca la escena con la hora del último cuadro y va entre 0,3 y 1 cuadro por delante (de 0,9 a 3 px, distinto en cada ejecución de `dist/`), así que esa fila oscila entre 0,3 % y 1,2 % según la ejecución. No se ve a simple vista.

## Rediseño del hero, de proyectos y de los fondos oscuros (fuera del plan de migración)

Cambio de diseño aprobado aparte, después de migrar las secciones: ya no se compara con `dist/`, sino con el prototipo aprobado.

- `#home` en `/` y `/es/`: hero nuevo sobre negro, con la cascada de luz en WebGL (`components/portada/cascada.tsx`), los textos a la izquierda, la ventana de la aplicación donde choca la luz y la capa del fondo que se revela alrededor del puntero. Sustituye a la aurora y al sistema por capas: difiere entero, en los cuatro anchos.
- `header` en la portada: sobre el hero va oscura y transparente, con el logo blanco y el botón de contacto azul.
- `#projects`: tarjetas de grafito con su color, brillo que sigue al puntero, entrada al asomar y pantallas que trabajan solas. Difiere entera.
- Fondos que eran azul marino (`#0b1d39`, `#07142a`) pasan a negro y gris: servicios, barra de la demo y del recorrido, menú del móvil, panel lateral de las pantallas de sistemas, bloque oscuro de las páginas de servicio y pie. Los botones y los estados pulsados pasan de marino a azul (`#174edd`, `#1440c4` al pasar por encima). Difieren en esas zonas.
- `#demo` ya no existe: la demo de pedidos se quitó de la portada junto con su enlace «Demo» del menú. El segundo botón del hero lleva ahora a Usos («Ver qué automatizamos»).
- `#use-cases` va justo después del hero y es una rejilla de seis tarjetas oscuras con mini interfaces animadas, sobre fondo claro. Difiere entera.
