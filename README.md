# Almates · Sitio de servicios de software

Abre `dist/index.html` o inicia un servidor dentro de esta carpeta con el siguiente comando.

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

La vista local queda en http://127.0.0.1:4173/. El sitio se puede alojar como archivos estáticos. Las fuentes Manrope e IBM Plex Mono y sus licencias están en `dist/tipografias/`.

## Secciones

1. **Portada.** Fondo blanco con una aurora de hilos finos que ondea y cambia de color y de brillo. Delante, un sistema abierto en tres capas: la interfaz en web y móvil, las conexiones con IA y los datos. Entra como una sola pieza, se abre, gira un poco con el puntero y se cierra al bajar. Es decorativo y no se centra en ningún sector.
2. **Problema.** Un correo, una hoja de cálculo, un mensaje y una nota se ordenan en la ficha de un cliente a medida que bajas. Cada dato conserva la etiqueta de donde salió. El ejemplo vale para cualquier sector; el de pedidos está en la demo.
3. **Demo.** Tiene dos modos. «Ver el recorrido» reproduce sola la aplicación en unos 36 segundos, con puntero, cámara y subtítulos. La velocidad se cambia con `ritmo`, en `dist/recorrido.js`. Se puede pausar, saltar a un paso o tomar el mando con un clic, y se detiene fuera de pantalla. «Probarlo tú» deja la aplicación en manos del visitante. Es una aplicación de pedidos con tres casos. En el 1052 hay un artículo sin código y faltan dos ratones. El 1053 pasa sin incidencias. En el 1054 un precio no coincide con la tarifa. Cada decisión cambia el total, la reserva, el historial y la respuesta al cliente.
4. **Servicios.** Tres paneles que se apilan y dejan su título a la vista.
5. **Usos.** Seis tareas, cómo se hacen a mano y cómo quedan con el sistema.
6. **Proyectos.** Siete casos contados por tipo de sistema, sin nombrar clientes ni lugares. Cada uno lleva una pantalla recreada, el recorrido técnico, las decisiones con lo que aportan y las tecnologías. «Necesito algo parecido» marca el tipo de proyecto en el formulario. Sin JavaScript se leen los siete seguidos.
7. **Tecnologías.** Panel de abeja con 27 logos. Al pasar el cursor o tocar una celda sale su nombre. Para añadir o quitar uno se cambia su `<li>` y el archivo en `dist/assets/tecnologias/`. En escritorio las filas son de 5 y 6 celdas, y en móvil de 4 y 5: con 27 logos quedan completas en los dos casos. Las licencias de los dibujos están en `LICENCIAS.txt`, en esa carpeta.
8. **Proceso.** Cuatro fases con lo que recibe el cliente y lo que necesitamos de él.
9. **Garantías, preguntas y contacto.** El contacto es un solo cuadro con tipo de proyecto, texto, programas y datos de contacto, y tres ejemplos que lo rellenan. Los ejemplos están en `examples`, en `dist/main.js`.

La demo es una simulación con datos escritos en `dist/demo.js`. No llama a ningún modelo de IA ni a ningún servicio. Para añadir un pedido, copia uno de la lista `pedidos` y cambia sus líneas y sus opciones. Al recargar se reinicia.

## Conectar el formulario

El envío está preparado, pero falta la dirección del sistema que lo recibe. Se pone en `ENVIO`, al principio del bloque del formulario en `dist/main.js`. Mientras esté vacía no se envía nada y el cuadro pide escribir por correo.

Se envía un `POST` en JSON con estos campos:

    {
      "tipo": "una automatización con IA",
      "tarea": "Texto libre, hasta 1000 caracteres",
      "programas": ["correo", "Excel"],
      "nombre": "Obligatorio",
      "correo": "Obligatorio",
      "empresa": "Puede llegar vacío",
      "telefono": "Puede llegar vacío",
      "privacidad": "Fecha de la versión de la política que aceptó"
    }

- Cualquier respuesta 2xx muestra la confirmación. Otra respuesta, un corte de red o más de 15 segundos muestran un aviso y conservan lo escrito.
- Si el sistema está en otro dominio, tiene que permitir el origen de la web (CORS).
- El sistema debe validar los campos otra vez y limitar los envíos repetidos. La comprobación del navegador no basta contra el spam.
- Guarda el campo `privacidad` y la fecha del envío: son la prueba de que el visitante dio su autorización.
- La política promete borrar los mensajes pasado un plazo y responder a quien pida ver o borrar sus datos. El sistema tiene que poder hacerlo.

## Páginas generadas

`paginas/generar.py` crea las páginas de servicio, la privacidad, las cookies, los términos, la página 404, `robots.txt` y `sitemap.xml`:

    python paginas/generar.py

**Servicios.** Los textos de `software-a-medida.html`, `integracion-de-sistemas.html` y `automatizacion-con-ia.html` están en `paginas/servicios.py`. Las pantallas y los recorridos de los proyectos se copian de `dist/index.html`, así que después de cambiar un caso hay que volver a generar. Sus botones abren el formulario con el tipo de proyecto ya marcado.

**Textos legales.** Los datos se cambian al principio de `paginas/generar.py`.

Mientras falte el titular, la identificación, la dirección o la ley aplicable, esos huecos salen resaltados, la página pide no ser indexada y no entra en el mapa del sitio. Al completarlos se arregla solo. Cambia también `fecha` cada vez que cambie un texto.

Para activar la analítica sin cookies, crea la web en Umami Cloud y pon su identificador en `ANALITICA_ID`. Se añade el script y cambian los textos de privacidad y cookies.

Antes de publicar:

- Completa los datos legales y pide a un abogado que revise los textos.
- Comprueba que el alojamiento no añade cookies propias. Si las añade, la política de cookies deja de ser cierta.
- Configura el alojamiento para que muestre `404.html` cuando una página no exista.
- Da de alta el dominio en Google Search Console y envía `sitemap.xml`.

## Dominio

`dist/index.html` usa https://tecalmates.com/ en `canonical`, en las etiquetas `og:` y en los datos estructurados. `paginas/generar.py` lo tiene en `WEB`. Si cambia el dominio, actualiza los dos archivos y vuelve a generar.

## Movimiento

`dist/motion.js` reúne todos los efectos ligados al desplazamiento. La preferencia de movimiento reducido del sistema los desactiva y muestra cada escena en su estado final. En pantallas de menos de 961 px, la escena del problema y los paneles de servicios no se quedan fijos.

## Archivos

- `dist/index.html` contiene la estructura y el contenido.
- `dist/demo.js` gestiona la demostración y define los atajos que usan los otros dos archivos, así que debe cargarse primero.
- `dist/recorrido.js` reproduce la demo sola. Cada escena está en la lista `escenas` con su duración y sus subtítulos. Si la librería no carga, la demo queda en modo manual.
- `dist/librerias/motion.min.js` es Motion 14.14.0 (licencia MIT), solo con `animate` y `stagger`. Está incluida en el sitio y no llama a ningún servidor.
- `dist/main.js` gestiona el menú, el correo y el formulario.
- `dist/styles.css` define la composición. `dist/demo.css` contiene los de la demo. `dist/assets/almates.css` conserva los colores y fuentes de la marca.
- `dist/aurora.js` dibuja con WebGL la aurora de la portada y del contacto. Los colores están en `tono()`, y el número de hilos, en `tender()`. Con movimiento reducido se dibuja quieta, y sin WebGL quedan unos velos de color.
- `dist/portada.js` dibuja los hilos entre capas y mueve la escena de la portada. `dist/portada.css` contiene sus estilos y la cabecera clara. El tamaño se cambia con `--e`, la separación con `--hueco` y la inclinación con `--rx` y `--rz`, en `.capas`.
