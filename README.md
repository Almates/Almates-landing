# Almates · Sitio de servicios de software

Abre `dist/index.html` o inicia un servidor dentro de esta carpeta con el siguiente comando.

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

La vista local queda en http://127.0.0.1:4173/. El sitio se puede alojar como archivos estáticos. Las fuentes Manrope e IBM Plex Mono y sus licencias están en `dist/tipografias/`.

## Secciones

1. **Portada.** Fondo blanco con una aurora de hilos finos que ondea y cambia de color y de brillo. Delante, una pantalla de pedidos con volumen: gira un poco con el puntero, se endereza al bajar y cuatro de sus piezas salen de ella. Esa pantalla es decorativa.
2. **Problema.** Un correo, un PDF, una hoja y una llamada se ordenan en un solo pedido a medida que bajas.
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
      "telefono": "Puede llegar vacío"
    }

- Cualquier respuesta 2xx muestra la confirmación. Otra respuesta, un corte de red o más de 15 segundos muestran un aviso y conservan lo escrito.
- Si el sistema está en otro dominio, tiene que permitir el origen de la web (CORS).
- El sistema debe validar los campos otra vez y limitar los envíos repetidos. La comprobación del navegador no basta contra el spam.
- Antes de activarlo, publica la política de privacidad y enlázala junto al botón.

## Dominio

`dist/index.html` usa https://tecalmates.com/ en `canonical`, `og:url` y `og:image`. Si cambia el dominio, actualiza esas tres líneas.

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
- `dist/portada.js` mueve la ventana de la portada. `dist/portada.css` contiene sus estilos y la cabecera clara.
