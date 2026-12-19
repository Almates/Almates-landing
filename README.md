# AlmaTech · Landing

Abre `dist/index.html` o inicia un servidor dentro de esta carpeta.

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

La vista local queda en http://127.0.0.1:4173/. El sitio es estático. El contenido de `dist/` puede publicarse sin instalar dependencias.

## Estructura

- `index.html` contiene la portada, el selector de pedidos, los tres servicios, el proceso y el contacto.
- `main.js` gestiona la demo, las muestras de servicios, el menú y las transiciones de scroll.
- `scene.js` dibuja las ondas de fondo. Detiene la animación fuera de la portada y si se activa el movimiento reducido.
- `styles.css` define la maquetación. `demo.css` estiliza el panel de pedidos y `assets/almatech.css` conserva los colores y fuentes del manual.
- `tipografias/` incluye las fuentes locales y sus licencias.

## Probar el recorrido

Elige el pedido 1049 y pulsa «Extraer con IA». Consulta el inventario. Ajusta los ratones de 14 a 12 para poder confirmar. Al bajar a Servicios, la vista del portal y la respuesta de la API reflejan el cambio. El ejemplo de IA conserva las cantidades originales.

La demo usa datos locales de ejemplo y simula la extracción. Ningún archivo se carga ni se modifica un inventario real. El estado se reinicia al recargar. El enlace de contacto abre el cliente de correo para escribir a almatech@tecalmates.com.

Las referencias de diseño son [Linear](https://linear.app/) para las interfaces de producto y [Stripe](https://stripe.com/es) para los ejemplos por servicio. El contenido y los gráficos se crearon para AlmaTech.
