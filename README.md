# Almates · Sitio de servicios de software

Abre `dist/index.html` o inicia un servidor dentro de esta carpeta con el siguiente comando.

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

La vista local queda en http://127.0.0.1:4173/. El sitio se puede alojar como archivos estáticos. Las fuentes Manrope e IBM Plex Mono y sus licencias están en `dist/tipografias/`.

## Secciones

1. **Portada.** La foto de arquitectura del manual de marca, separada en tres niveles que se mueven a distinta velocidad al bajar y con el puntero.
2. **Problema.** Un correo, un PDF, una hoja y una llamada se ordenan en un solo pedido a medida que bajas.
3. **Demo.** Una aplicación de pedidos con tres casos. En el 1052 hay un artículo sin código y faltan dos ratones. El 1053 pasa sin incidencias. En el 1054 un precio no coincide con la tarifa. Cada decisión cambia el total, la reserva, el historial y la respuesta al cliente.
4. **Servicios.** Tres paneles que se apilan y dejan su título a la vista.
5. **Usos.** Seis tareas, cómo se hacen a mano y cómo quedan con el sistema.
6. **Proyectos.** Siete casos contados por tipo de sistema, sin nombrar clientes ni lugares. Cada uno lleva una pantalla recreada, el recorrido técnico, las decisiones con lo que aportan y las tecnologías. «Necesito algo parecido» marca el tipo de proyecto en el formulario. Sin JavaScript se leen los siete seguidos.
7. **Tecnologías.** Agrupadas por capa.
8. **Proceso.** Cuatro fases con lo que recibe el cliente y lo que necesitamos de él.
9. **Garantías, preguntas y contacto.** El formulario redacta a la vista un borrador para almatech@tecalmates.com. Se puede abrir en la aplicación de correo o copiar. La página no envía nada.

La demo es una simulación con datos escritos en `dist/demo.js`. No llama a ningún modelo de IA ni a ningún servicio. Para añadir un pedido, copia uno de la lista `pedidos` y cambia sus líneas y sus opciones. Al recargar se reinicia.

## Dominio

`dist/index.html` usa https://tecalmates.com/ en `canonical`, `og:url` y `og:image`. Si cambia el dominio, actualiza esas tres líneas.

## Movimiento

`dist/motion.js` reúne todos los efectos ligados al desplazamiento. La preferencia de movimiento reducido del sistema los desactiva y muestra cada escena en su estado final. En pantallas de menos de 961 px, la escena del problema y los paneles de servicios no se quedan fijos.

## Archivos

- `dist/index.html` contiene la estructura y el contenido.
- `dist/demo.js` gestiona la demostración y define los atajos que usan los otros dos archivos, así que debe cargarse primero.
- `dist/main.js` gestiona el menú, el correo y el formulario.
- `dist/styles.css` define la composición. `dist/demo.css` contiene los de la demo. `dist/assets/almates.css` conserva los colores y fuentes de la marca.
- `design/capas.py` genera `nivel-1.webp`, `nivel-2.webp` y `nivel-3.webp` a partir de `identidad/recursos/arquitectura.png`. Requiere Python con Pillow y numpy.
