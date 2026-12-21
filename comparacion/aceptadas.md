# Diferencias aceptadas

Cada fila que supere la tolerancia y se dé por buena se apunta aquí: página, ancho, sección y motivo.

## Tarea 7: Menú y pie

- Sin diferencias pendientes. Las de la cabecera de la portada (fondo transparente sobre secciones sin migrar y enlace «Demo» oculto) se resolvieron con el hero (Tarea 9) y la demo (Tarea 10): `header` en `/` y `/es/` da 0,00 % en los cuatro anchos con el comando normal.

## Tarea 9: Hero y sistema por capas

- Sin diferencias pendientes. El enlace «Probar la demo» ya aparece al montarse la demo (Tarea 10): `#home` en `/` y `/es/` da 0,00 % en los cuatro anchos con el comando normal.

## Tarea 10: Demo y recorrido

- Sin diferencias pendientes. `#demo` (estado inicial con movimiento reducido, modo manual): 0,00–0,01 % en los cuatro anchos y las dos lenguas.
- Comprobado aparte, fuera de `comparar:capturas`: el recorrido automático pausado en siete momentos de reposo (375, 768, 1280 y 1440 px, las dos lenguas, con la inclinación de `motion.js` anulada en las dos webs porque se migra en la Tarea 16) da 0,00–0,17 %; lo poco que difiere es la barra de avance del paso, que siempre se mueve y se pausa con unos milisegundos de diferencia. El modo manual paso a paso (avanzar, elegir opciones, cola, Atrás, Repetir, pasos de arriba y vistas del móvil) da 0,00–0,01 % con el mismo aviso para lectores de pantalla y el mismo foco.
