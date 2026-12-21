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
- Comprobado aparte, con movimiento: cada escena congelada con un reloj virtual en tres instantes de su guion (1280 y 375 px, las dos lenguas, 48 capturas): 0,00–0,47 % salvo Prototipo a los 6,6 s en 1280 px (1,1–1,2 %). En ese instante los dos bloques de la derecha se cruzan a unos 160 px/s y Motion 14 (`dist/`) arranca la escena con la hora del último cuadro, así que va entre 0,3 y 1 cuadro por delante (desplazamiento de 0,9 a 3 px que cambia de una ejecución a otra en `dist/`; en la versión nueva siempre da lo mismo). No se ve a simple vista.
