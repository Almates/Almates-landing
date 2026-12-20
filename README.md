# Almates · Sitio de servicios de software

Abre `dist/index.html` o inicia un servidor dentro de esta carpeta con el siguiente comando.

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

La vista local queda en http://127.0.0.1:4173/. El sitio se puede alojar como archivos estáticos. Las fuentes Manrope e IBM Plex Mono y sus licencias están en `dist/tipografias/`.

## Idiomas

El inglés es el idioma principal y ocupa la raíz de la web. El español está en `/es/`. Cada página enlaza con la misma página en el otro idioma desde la cabecera y el pie, y conserva el apartado. No se cambia de idioma solo ni se guarda la elección, porque la web no guarda nada en el navegador.

Todo se escribe en español y se traduce en `paginas/ingles.txt`: una línea en español, debajo la inglesa y una en blanco. Las líneas que empiezan por `= ` se escriben igual en los dos idiomas. Los importes se convierten solos, de `1.936,00 €` a `$1,936.00`.

Para cambiar un texto:

1. Cámbialo en su archivo de origen: `portada.html`, `servicios.py`, `sistemas.html` o `generar.py`, en `paginas/`, o dentro de `t('…')` en los scripts de `dist/`.
2. Cambia la pareja en `paginas/ingles.txt`.
3. Ejecuta `python paginas/generar.py`. Si falta alguna traducción, no genera nada y dice cuáles.

La traducción es por texto completo: si una frase aparece en dos sitios, se traduce igual en los dos. Los nombres de los archivos en inglés y de los apartados legales están al principio de `paginas/idiomas.py`.

La imagen que se ve al compartir un enlace es `dist/assets/tarjeta-social.png` en inglés y `tarjeta-social-es.png` en español.

## Secciones

1. **Portada.** Fondo blanco con una aurora de hilos finos que ondea y cambia de color y de brillo. Delante, un sistema abierto en tres capas: la interfaz en web y móvil, las conexiones con IA y los datos. Entra como una sola pieza, se abre, gira un poco con el puntero y se cierra al bajar. Es decorativo y no se centra en ningún sector.
2. **Demo.** Tiene dos modos. «Ver el recorrido» reproduce sola la aplicación en unos 36 segundos, con puntero, cámara y subtítulos. La velocidad se cambia con `ritmo`, en `dist/recorrido.js`. Se puede pausar, saltar a un paso o tomar el mando con un clic, y se detiene fuera de pantalla. «Probarlo tú» deja la aplicación en manos del visitante. Es una aplicación de pedidos con tres casos. En el 1052 el cliente pide «los de siempre» y faltan dos ratones. La ventana enseña poco texto a propósito: cada paso se entiende con un subtítulo corto. El 1053 pasa sin incidencias. En el 1054 un precio no coincide con la tarifa. Cada decisión cambia el total, la reserva, el historial y la respuesta al cliente.
3. **Servicios.** Cuatro paneles que se apilan y dejan su título a la vista. El cuarto es soporte, para lo que construimos y para sistemas hechos por otros.
4. **Usos.** Seis tareas, cómo se hacen a mano y cómo quedan con el sistema.
5. **Proyectos.** Tres tarjetas, una por página de servicio, con un trozo de pantalla recreada. La explicación de cada sistema está en su página de servicio, no en la portada. Las tarjetas se generan: la pantalla y la frase se eligen con `pantalla` y `tarjeta`, en `paginas/servicios.py`.
6. **Tecnologías.** Panel de abeja con 27 logos. Van en blanco y negro; al pasar el cursor o tocar una celda salen su color y su nombre. Los logos de un solo tono claro llevan la clase `silueta`, que los deja en negro, y los que pierden detalle llevan `matices`. Para añadir o quitar uno se cambia su `<li>` y el archivo en `dist/assets/tecnologias/`. En escritorio las filas son de 5 y 6 celdas, y en móvil de 4 y 5: con 27 logos quedan completas en los dos casos. Las licencias de los dibujos están en `LICENCIAS.txt`, en esa carpeta.
7. **Proceso.** Cuatro fases con lo que recibe el cliente y lo que necesitamos de él. Cada fase tiene una lámina animada en bucle, y las cuatro siguen al mismo sistema: las herramientas sueltas se ordenan en un mapa, se arma la pantalla, se programa y se conecta, y el equipo empieza a usarla. En escritorio la lámina se queda fija al lado y cambia con la fase; en móvil va dentro de cada una.
8. **Garantías, preguntas y contacto.** El contacto es un solo cuadro con tipo de proyecto, texto, programas y datos de contacto, y tres ejemplos que lo rellenan. Los ejemplos están en `examples`, en `dist/main.js`.

La demo es una simulación con datos escritos en `dist/demo.js`. No llama a ningún modelo de IA ni a ningún servicio. Para añadir un pedido, copia uno de la lista `pedidos` y cambia sus líneas y sus opciones. Al recargar se reinicia.

## Conectar el formulario

El envío está preparado, pero falta la dirección del sistema que lo recibe. Se pone en `ENVIO`, al principio del bloque del formulario en `dist/main.js`. Mientras esté vacía no se envía nada y el cuadro pide escribir por correo.

Se envía un `POST` en JSON con estos campos:

    {
      "idioma": "en",
      "tipo": "una automatización con IA",
      "tarea": "Texto libre, hasta 1000 caracteres",
      "programas": ["correo", "Excel"],
      "nombre": "Obligatorio",
      "correo": "Obligatorio",
      "empresa": "Puede llegar vacío",
      "telefono": "Puede llegar vacío",
      "privacidad": "Fecha de la versión de la política que aceptó"
    }

- `idioma` es `en` o `es`, según la versión desde la que escribe. Los valores de `tipo` y `programas` llegan siempre en español.
- Cualquier respuesta 2xx muestra la confirmación. Otra respuesta, un corte de red o más de 15 segundos muestran un aviso y conservan lo escrito.
- Si el sistema está en otro dominio, tiene que permitir el origen de la web (CORS).
- El sistema debe validar los campos otra vez y limitar los envíos repetidos. La comprobación del navegador no basta contra el spam.
- Guarda el campo `privacidad` y la fecha del envío: son la prueba de que el visitante dio su autorización.
- La política promete borrar los mensajes pasado un plazo y responder a quien pida ver o borrar sus datos. El sistema tiene que poder hacerlo.

## Páginas generadas

`paginas/generar.py` crea todas las páginas en los dos idiomas, `en.js`, `robots.txt` y `sitemap.xml`. No edites a mano los `.html` de `dist/`: se sobrescriben.

    python paginas/generar.py

**Portada.** Está en `paginas/portada.html`. Los huecos `{{menu}}`, `{{tarjetas}}`, `{{pie}}`, `{{fecha}}` y `{{analitica}}` los rellena el generador.

**Servicios.** Los textos de las tres páginas de servicio están en `paginas/servicios.py`. Los siete sistemas están en `paginas/sistemas.html`, contados por tipo, sin nombrar clientes ni lugares y sin fechas ni estado. Cada página enseña los de su lista `casos`, con el recorrido técnico y un desplegable con las decisiones y las tecnologías. Después de cambiar uno hay que volver a generar. Sus botones abren el formulario con el tipo de proyecto ya marcado.

**Textos legales.** Los datos se cambian al principio de `paginas/generar.py`. La ley aplicable, el plazo y la conservación llevan su versión inglesa al lado (`ley_en`, `plazo_en`, `conservacion_en`).

Mientras falte el titular, la identificación, la dirección o la ley aplicable, esos huecos salen resaltados, la página pide no ser indexada y no entra en el mapa del sitio. Al completarlos se arregla solo. Cambia también `fecha` cada vez que cambie un texto.

Para activar la analítica sin cookies, crea la web en Umami Cloud y pon su identificador en `ANALITICA_ID`. Se añade el script y cambian los textos de privacidad y cookies.

Antes de publicar:

- Completa los datos legales y pide a un abogado que revise los textos en los dos idiomas.
- Comprueba que el alojamiento no añade cookies propias. Si las añade, la política de cookies deja de ser cierta.
- Configura el alojamiento para que muestre `404.html` cuando una página no exista. Está solo en inglés y enlaza con la portada en español.
- Da de alta el dominio en Google Search Console y envía `sitemap.xml`.

## Dominio

El dominio está en `WEB`, en `paginas/idiomas.py`, y en las etiquetas `canonical` y `og:` y los datos estructurados de `paginas/portada.html`. Si cambia, actualiza los dos archivos y vuelve a generar.

## Movimiento

`dist/motion.js` reúne todos los efectos ligados al desplazamiento. La preferencia de movimiento reducido del sistema los desactiva y muestra cada escena en su estado final. En pantallas de menos de 961 px, los paneles de servicios no se quedan fijos.

## Archivos

- `paginas/portada.html` contiene la estructura y el contenido de la portada. `dist/index.html` y `dist/es/index.html` salen de ahí.
- `paginas/idiomas.py` convierte cada página en su versión inglesa y española.
- `dist/en.js` lleva los textos de los scripts en inglés. Se genera, y solo lo cargan las páginas inglesas.
- `dist/demo.js` gestiona la demostración y define los atajos que usan los otros dos archivos, así que debe cargarse primero.
- `dist/recorrido.js` reproduce la demo sola. Cada escena está en la lista `escenas` con su duración y sus subtítulos. Si la librería no carga, la demo queda en modo manual.
- `dist/librerias/motion.min.js` es Motion 14.14.0 (licencia MIT), solo con `animate` y `stagger`. Está incluida en el sitio y no llama a ningún servidor.
- `dist/menu.js` gestiona la cabecera de todas las páginas: el menú del móvil y el desplegable de Servicios. Sus enlaces se escriben en `menu()`, en `paginas/generar.py`, y son iguales en todas las páginas. El pie se escribe en `pie()`, en el mismo archivo, y también es igual en todas las páginas. La columna «Sistemas» sale sola de `paginas/sistemas.html` y cada enlace lleva a ese sistema en su página de servicio.
- `dist/main.js` gestiona el correo y el formulario.
- `dist/styles.css` define la composición. `dist/demo.css` contiene los de la demo. `dist/assets/almates.css` conserva los colores y fuentes de la marca.
- `dist/proceso.js` mueve con Motion las cuatro láminas de Proceso. Los dibujos son los SVG de `.canvas`, en `paginas/portada.html`, y muestran la escena terminada, que es lo que se ve con movimiento reducido. Cada guion es una lista de piezas con su valor inicial y sus cambios, en segundos: `[desde, hasta, valor, curva]`. El número que encabeza cada guion es lo que dura el bucle. Solo corre la lámina que se ve. Los estilos están en `dist/proceso.css`.
- `dist/aurora.js` dibuja con WebGL la aurora de la portada y del contacto. Los colores están en `tono()`, y el número de hilos, en `tender()`. Con movimiento reducido se dibuja quieta, y sin WebGL quedan unos velos de color.
- `dist/portada.js` dibuja los hilos entre capas y mueve la escena de la portada. `dist/portada.css` contiene sus estilos y la cabecera clara. El tamaño se cambia con `--e`, la separación con `--hueco` y la inclinación con `--rx` y `--rz`, en `.capas`.
