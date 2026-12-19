# AlmaTech · Sitio de servicios de software

Abre `dist/index.html` o inicia un servidor dentro de esta carpeta con el siguiente comando.

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

La vista local queda en http://127.0.0.1:4173/. El sitio se puede alojar como archivos estáticos. Las fuentes Manrope e IBM Plex Mono y sus licencias están en `dist/tipografias/`.

## Recorrido

1. Pulsa **Probar demo** y elige el pedido 1049. En móvil, utiliza el selector situado junto al título.
2. Pulsa **Extraer con IA** y **Consultar inventario**. Solo hay 12 ratones para un pedido de 14. Vuelve a editar, reduce la cantidad a 12, consulta el inventario y confirma.
3. Baja a **Servicios**. La vista del portal refleja la confirmación. La API de ejemplo muestra los ratones reservados y el inventario restante. La extracción conserva las 14 unidades del documento original.
4. Explora las cuatro fases de **Proceso** con las flechas o los nombres de cada fase.
5. En **Contacto** puedes copiar el correo o preparar un borrador en tu aplicación de correo. El destinatario es almatech@tecalmates.com. El envío siempre lo hace la persona que escribe.

La demo simula la extracción, la API y la reserva con datos locales. No utiliza claves, envía documentos ni modifica un inventario externo. Al recargar se reinicia el ejemplo. La preferencia de movimiento reducido del sistema desactiva el paralaje, las animaciones y el avance automático por sección.

## Archivos

- `dist/index.html` contiene la estructura, el contenido y las ilustraciones SVG.
- `dist/main.js` gestiona la demostración, las muestras de servicios, la navegación y el contacto.
- `dist/scene.js` dibuja los pulsos de luz y las partículas visibles en la portada. Se detiene fuera de pantalla.
- `dist/styles.css` define la composición y el movimiento. `dist/demo.css` contiene los estilos del simulador. `dist/assets/almatech.css` conserva los colores y fuentes de la marca.
- `design/light.cjs` genera las dos texturas de luz originales. Los archivos WebP ya vienen incluidos. Para regenerarlos, ejecuta `node design/light.cjs` con Node y sharp 0.35 disponibles.

## Referencias de diseño

El mensaje y la paleta parten de la página 15 del manual de AlmaTech. La nueva composición da más espacio al producto. [Huly](https://huly.io/) inspiró la iluminación y la jerarquía de la portada. [Raycast](https://www.raycast.com/) sirvió de referencia para mostrar una función mediante controles que se pueden probar. [Lusion](https://lusion.co/) inspiró los cambios de profundidad al desplazarse entre secciones. Los gráficos y la demo se crearon para AlmaTech.
