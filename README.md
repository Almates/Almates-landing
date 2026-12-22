# Almates · Sitio de servicios de software

## 1. Qué es y requisitos

Sitio de presentación de Almates: software a medida, integración de sistemas, automatización con IA y soporte. Incluye portada, tres páginas de servicio y páginas legales en inglés y español.

Está construido con Next.js 16 y su App Router, React 19, TypeScript y Tailwind CSS 4. Las animaciones usan `motion`, CSS y WebGL. `next.config.ts` configura `output: 'export'`: la publicación consiste en archivos estáticos dentro de `out/`.

Necesitas **Node.js 24 y npm**. El paso posterior a la compilación importa archivos TypeScript directamente desde Node, sin una compilación independiente de esos archivos. Amplify también está configurado para Node 24.

## 2. Arrancar

Desde la raíz del repositorio:

```sh
npm install
npm run dev
```

El servidor de desarrollo escucha en el puerto **4176**:

- Inglés: <http://localhost:4176/>.
- Español: <http://localhost:4176/es/>.

Las páginas interiores se enlazan con extensión `.html`. En desarrollo, las reescrituras de `next.config.ts` hacen que esos mismos enlaces funcionen con las rutas de Next.

## 3. Compilar y servir

```sh
npm run build
npm run comprobar:export
npm run servir:despues
```

`npm run build` ejecuta `next build` y, si termina correctamente, `node scripts/despues-del-build.mjs`. Next genera `out/`. El paso posterior:

- Crea `out/es/` si hace falta.
- Mueve `out/es.html` a `out/es/index.html`, si existe, para publicar la portada española en `/es/`.
- Mueve también `out/es.txt` a `out/es/index.txt`, si existe, para acompañar el cambio de ruta con su archivo de datos de Next.
- Informa de si la analítica está activa y enumera los datos legales obligatorios pendientes. Este aviso legal no hace fallar el proceso.

`npm run comprobar:export` ejecuta `scripts/comprobar-export.mjs`: comprueba los HTML previstos en ambos idiomas, su atributo `<html lang>`, la 404, `sitemap.xml` y `robots.txt`. También comprueba que no quede `out/es.html`. Sale con error si falta alguno de esos archivos o falla una de esas comprobaciones. No compila por su cuenta ni revisa el contenido completo de cada página.

`npm run servir:despues` sirve `out/` en <http://127.0.0.1:4177/> mediante `scripts/servir.mjs`. Las carpetas sirven su `index.html`; las rutas inexistentes devuelven `404.html` con estado HTTP 404. Después de cambiar código, textos o configuración, vuelve a compilar para actualizar lo que sirve este comando.

## 4. Idiomas y textos

El inglés ocupa la raíz y el español `/es/`. Las correspondencias están en `PAGINAS`, dentro de `lib/rutas.ts`. Por ejemplo:

| Página | Inglés | Español |
| --- | --- | --- |
| Inicio | `/` | `/es/` |
| Software | `/custom-software.html` | `/es/software-a-medida.html` |
| Integración | `/system-integration.html` | `/es/integracion-de-sistemas.html` |
| Automatización | `/ai-automation.html` | `/es/automatizacion-con-ia.html` |

Los textos de las secciones están en `content/`, con **los dos idiomas juntos en cada archivo**. Normalmente se exporta un objeto tipado como `Bilingue<Textos>`, con claves `en` y `es`. El componente selecciona su contenido con `[idioma]`.

Para cambiar un texto:

1. Localiza el archivo de su sección; la sección 10 recoge las correspondencias.
2. Cambia el campo en `es` y su equivalente en `en`, conservando la estructura y los tipos. Por ejemplo, los botones del hero están en `hero.es.cta` y `hero.en.cta`, dentro de `content/hero.ts`.
3. Revisa ambas versiones en desarrollo y vuelve a compilar para comprobar el resultado estático.

`content/portada.ts` contiene los títulos y descripciones para buscadores, las etiquetas sociales y los textos del JSON-LD de la portada. `content/servicios.ts` contiene las tres páginas de servicio; `content/sistemas.ts`, los casos y las pantallas recreadas. Los nombres compartidos de los enlaces, el menú y el pie están en `content/enlaces.ts`, `content/menu.ts` y `content/pie.ts`.

Los textos legales están en `content/legal/` y usan JSX para enlaces, listas y datos interpolados. Algunos textos auxiliares también están junto al componente que los usa, como las etiquetas de la ficha legal y el mensaje de la 404. La 404 global está escrita solo en inglés en `app/global-not-found.tsx`.

## 5. Cómo añadir una página

El patrón existente de software a medida sirve de referencia:

- `PAGINAS.software`, en `lib/rutas.ts`, declara las dos URLs publicadas.
- `app/(en)/custom-software/page.tsx` exporta `metadatosServicio('software', 'en')` y devuelve `<PaginaServicio idioma="en" servicio="software" />`.
- `app/(es)/es/software-a-medida/page.tsx` hace lo mismo con `es`.
- `components/servicio/pagina-servicio.tsx` comparte la presentación y lee `servicios[idioma][servicio]` de `content/servicios.ts`.

Para una página nueva:

1. Añade una clave a `PAGINAS` con sus rutas `en` y `es`. Conserva la extensión `.html` para una página interior.
2. Crea su `page.tsx` en `app/(en)/<nombre-en>/` y en `app/(es)/es/<nombre-es>/`. Los nombres de carpeta no llevan `.html`; los grupos entre paréntesis no forman parte de la URL.
3. Crea el contenido bilingüe en `content/`, con una interfaz común y un objeto `Bilingue<T>`. Si la página encaja en un contenido existente, amplía ese archivo.
4. Comparte la presentación en un componente que reciba `idioma`. Las dos páginas de entrada eligen el idioma y exportan sus metadatos. Usa `metadatos()` de `lib/metadatos.ts` con la nueva clave para generar las URLs canónicas y las alternativas de idioma; `MarcoPagina` aporta menú y pie.
5. Añade los enlaces desde donde deba ser accesible. Una entrada en `PAGINAS` no añade automáticamente un elemento al menú ni al pie.
6. Si debe aparecer en el sitemap, añádela a la lista correspondiente de `app/sitemap.ts`. Amplía también las rutas esperadas en `scripts/comprobar-export.mjs` y las pruebas que enumeran o cuentan páginas, como `lib/rutas.test.ts`.
7. Comprueba las dos URLs exportadas y el cambio de idioma.

Los layouts `app/(en)/layout.tsx` y `app/(es)/layout.tsx` envuelven las páginas con `Documento` y establecen el idioma del HTML. Para añadir otro servicio a la plantilla existente, revisa además sus registros y tipos: `IdServicio`, `PANTALLAS`, `ORDEN`, `FONDOS_PLANO` y la navegación de `lib/navegacion.ts`. Esa plantilla tiene tres servicios declarados de forma explícita.

## 6. Datos legales y analítica

### Datos legales

La ficha de privacidad y términos usa los datos públicos de `DATOS_LEGALES` en `lib/legal.ts`.

| Campo | Uso |
| --- | --- |
| `titular` | Nombre legal de la empresa o persona responsable. |
| `identificacion` | Número de registro de la Secretaría de Estado de Texas. El EIN queda fuera de la web. |
| `domicilio` | Ubicación de la empresa que se muestra en la web. |
| `ley.es` y `ley.en` | Ley aplicable, redactada en ambos idiomas. |
| `correo` | Contacto que utilizan los textos legales. |
| `conservacion.es` y `conservacion.en` | Plazo de conservación que promete la política de privacidad. |
| `plazo.es` y `plazo.en` | Plazo de respuesta a solicitudes sobre datos personales. |
| `fecha` | Fecha de versión de los textos legales, en formato `AAAA-MM-DD`. |

`faltan()` y `legalesCompletos()` comprueban que `titular`, `identificacion`, `domicilio` y las dos versiones de `ley` tengan contenido. La revisión jurídica de los textos se hace por separado.

Mientras falte alguno, **privacidad y términos**, en los dos idiomas, llevan `noindex`, no tienen canonical ni alternativas `hreflang` y quedan fuera del sitemap. Los datos vacíos que se muestran en las páginas aparecen resaltados como pendientes. Al completar todos los obligatorios y recompilar, se elimina esa restricción de indexación, se añaden canonical y alternativas y ambas páginas entran en el sitemap. Esto permite su indexación; no garantiza que un buscador las indexe.

La política de cookies siempre es indexable y está incluida en el sitemap, aunque falten esos datos. `components/legal/pagina-legal.tsx` omite las etiquetas Open Graph y Twitter de todas las páginas legales, incluso cuando son indexables.

Los valores se incorporan a los textos de `content/legal/` y a la ficha de `components/legal/ficha-titular.tsx`. Cambia `fecha` cuando cambie un texto legal: se muestra como fecha de versión, se entrega al formulario como valor de `privacidad` y se usa como `lastModified` de **todas** las entradas de `app/sitemap.ts`.

### Analítica

`ANALITICA_ID`, en `lib/analitica.ts`, está vacío. `MIDE` se calcula a partir de esa constante. Con el valor actual no se incluye el script de Umami y los textos de privacidad y cookies indican que no se miden visitas.

Para activarla, registra el sitio en Umami Cloud, escribe su identificador en `ANALITICA_ID` y recompila. `components/documento.tsx` incluirá `https://cloud.umami.is/script.js` con `defer`, el identificador, los dominios permitidos, respeto de la señal «No rastrear» y exclusión de los parámetros de búsqueda de la URL. Los textos de privacidad y cookies cambiarán para describir el uso de Umami sin cookies, los datos estadísticos y su participación como proveedor. Revisa esos textos y actualiza su fecha de versión al hacer el cambio.

Los dominios del script están escritos en `data-domains` dentro de `components/documento.tsx`; no se calculan desde `WEB`.

## 7. Conectar el formulario

La dirección receptora se configura en `ENVIO`, al principio de `components/portada/contacto-cliente.tsx`. Está vacía: después de validar los campos, el formulario muestra un aviso para escribir por correo y no hace ninguna petición. La recepción y el almacenamiento de mensajes deben implementarse en el sistema al que apunte esa dirección.

Con una dirección configurada, el navegador envía un **POST con `Content-Type: application/json`**. Este es un ejemplo del cuerpo, con todos sus campos:

```json
{
  "idioma": "es",
  "tipo": "una automatización con IA",
  "tarea": "Recibimos pedidos en PDF y copiamos sus líneas al ERP.",
  "programas": ["correo", "un ERP"],
  "nombre": "Ana Pérez",
  "correo": "ana@example.com",
  "empresa": "",
  "telefono": "",
  "privacidad": "2026-12-22"
}
```

- `idioma` es `en` o `es`. Los valores de `tipo` y `programas` llegan siempre en español, aunque las etiquetas visibles estén en inglés. Sus opciones están tipadas en `content/contacto.ts`.
- `tarea`, `nombre` y `correo` son obligatorios, además de la aceptación de privacidad. La tarea admite hasta 1000 caracteres en la interfaz; los campos de contacto, hasta 120 cada uno. `empresa` y `telefono` pueden ser cadenas vacías y `programas` puede ser una lista vacía.
- `privacidad` es una cadena con la fecha de versión aceptada, tomada de `DATOS_LEGALES.fecha`. No es un booleano ni la fecha del envío.
- Cualquier respuesta **2xx** muestra la confirmación. El cliente no interpreta el cuerpo de la respuesta. Otra respuesta, un corte de red o el agotamiento del límite de **15 segundos** muestran un aviso y conservan lo escrito para reintentar en la misma página.
- Mientras se envía, se desactiva el botón y se evita otro envío simultáneo desde ese formulario.

En el sistema receptor:

1. Si está en otro dominio, configura CORS para permitir el origen de la web, el POST y la cabecera `Content-Type`, incluida la petición previa que corresponda.
2. Valida de nuevo los campos, tipos, opciones, longitudes, correo y versión aceptada. Aplica límites a los envíos repetidos; la comprobación del navegador no basta para evitar abusos.
3. Guarda `privacidad` y la fecha del envío registrada por el servidor, junto con el mensaje, para conservar la prueba de autorización.
4. Implementa la conservación y el borrado, y la atención de solicitudes de acceso, copia, corrección, retirada de autorización y eliminación que promete `content/legal/privacidad.tsx`.

La política actual permite conservar los mensajes mientras dure la conversación y hasta 12 meses después del último mensaje; después promete borrarlos. También promete responder las solicitudes en un máximo de 10 días hábiles, con las salvedades que explica para contratos y obligaciones legales. Esos plazos salen de `lib/legal.ts`; el sistema receptor debe poder cumplir los valores que se publiquen.

Los textos del formulario, sus ejemplos y el correo alternativo están en `content/contacto.ts`. Sin JavaScript, el formulario queda oculto y permanece el enlace de correo.

## 8. Despliegue en AWS Amplify

`amplify.yml` define este flujo:

1. Instala y selecciona Node 24 con `nvm`.
2. Instala las dependencias con `npm ci`.
3. Ejecuta `npm run build` y `npm run comprobar:export`.
4. Publica todos los archivos de `out/`. Conserva en caché `node_modules/` y `.next/cache/`.

En las reglas de reescritura de Amplify, configura la respuesta para rutas inexistentes:

| Origen | Destino | Tipo |
| --- | --- | --- |
| `/<*>` | `/404.html` | `404 (Rewrite)` |

Esta regla no está declarada en `amplify.yml`; hay que configurarla en Amplify. La página global de error está en `app/global-not-found.tsx` y se exporta en inglés.

Antes de publicar:

- Completa los datos legales y pide a un abogado que revise los textos en ambos idiomas y los plazos que se prometen.
- Comprueba que el alojamiento y cualquier servicio añadido no introduzcan cookies: la política publicada dice que la web no las usa.
- Revisa `WEB` en `lib/rutas.ts`, actualmente `https://tecalmates.com`. De él salen las URLs absolutas de rutas, metadatos y sitemap. Si cambia el dominio, revisa también la URL del sitemap escrita en `app/robots.ts`, `data-domains` de Umami en `components/documento.tsx` y el dominio citado en `content/legal/terminos.tsx`.
- Da de alta el dominio en Google Search Console y envía `sitemap.xml`.
- Comprueba las páginas en ambos idiomas, los enlaces `.html`, el selector de idioma y una ruta inexistente con estado HTTP 404.
- Verifica el formulario con el sistema receptor si activas `ENVIO`, y la configuración y los textos legales si activas Umami.
- Ejecuta las comprobaciones de la sección siguiente sobre una compilación actualizada.

## 9. Pruebas

```sh
npm test
npm run typecheck
npm run lint
```

`npm test` ejecuta Vitest una vez. `vitest.config.ts` descubre archivos `*.test.ts`; las pruebas actuales están junto a las utilidades de `lib/` y cubren rutas, metadatos, datos legales, formato, guiones y coordinación del scroll. `typecheck` ejecuta `tsc --noEmit`; `lint`, `eslint .`.

Para las pruebas de navegador, primero genera la web:

```sh
npm run build
npm run comprobar:export
npm run e2e
```

Si todavía falta el navegador de Playwright, instálalo con `npx playwright install chromium`.

`playwright.config.ts` usa `tests/e2e/` y <http://127.0.0.1:4177/>. Arranca automáticamente `scripts/servir.mjs out 4177`, o reutiliza un servidor ya abierto en ese puerto. **No hace el build**: debe existir un `out/` actualizado.

Las pruebas actuales revisan el selector de idioma, el menú móvil, Proceso con movimiento normal y reducido, el asunto del enlace de correo, la respuesta 404, los enlaces profundos a secciones, la preselección del tipo de proyecto y la cascada del hero con su alternativa sin WebGL y su estado reducido. `tests/e2e/base.ts` vigila excepciones de página y errores de consola; exceptúa los avisos de carga de recursos que puede provocar la prueba de 404. No hay en estos archivos una prueba de recepción real del POST del formulario.

## 10. La portada, sección por sección

`components/portada/portada.tsx` monta las siguientes nueve secciones en este orden. Usos va inmediatamente después del hero. La portada ya no incluye una sección de demo.

La composición usa utilidades Tailwind en los componentes. `app/globals.css` define colores, tipografías, medidas comunes y reglas compartidas; importa además `app/hero.css`, `app/usos.css` y `app/proyectos.css`. Para cambiar el aspecto de una sección, revisa tanto sus clases como el CSS indicado a continuación.

### 10.1. Hero

Muestra el titular, los enlaces a Contacto y Usos, una ventana decorativa de aplicación con tareas, agenda y mensajes, y una franja con los cuatro servicios. Una cascada de luz WebGL cae sobre el borde de la ventana; el puntero revela tarjetas en una capa del fondo.

- Componentes: `components/portada/hero.tsx` y `components/portada/cascada.tsx`; el dibujo de la luz está en `components/portada/cascada-shaders.ts`.
- Contenido: `content/hero.ts`; los nombres de los servicios de la franja salen de `content/enlaces.ts`.
- Estilos: `app/hero.css`, principalmente las clases `hx-*`, y las utilidades de `hero.tsx`.

Cambia el titular, los botones y los datos de muestra en el contenido bilingüe. Modifica la ventana en `hero.tsx`, su composición en el CSS y los colores o la forma de la luz en los shaders. `cascada.tsx` mide texto y ventana para situar el haz sin cruzar los textos ni los enlaces del menú. Sin WebGL se oculta el lienzo y quedan la ventana y el fondo oscuro.

### 10.2. Usos

Presenta seis tarjetas: reservas, pedidos, facturas, solicitudes, tienda y almacén, y control interno. Cada una compara el trabajo manual con el resultado del sistema y muestra una mini interfaz animada. Son ejemplos visuales: reservas que se confirman, códigos que se escriben, importes extraídos, correos clasificados y datos sincronizados.

- Componentes: `components/portada/usos.tsx` y `components/portada/usos-vivos.tsx`.
- Contenido: `content/usos.ts`, con `filas` y `pantallas` en ambos idiomas.
- Estilos: `app/usos.css`; la rejilla pasa a dos columnas y después a una al estrechar la pantalla.

Edita los textos y los datos de muestra en el contenido. El orden de sus seis filas coincide con `CLASES` y los casos de `Pantalla` en `usos.tsx`: si cambias la estructura o el número de tarjetas, ajusta también esa correspondencia y el tipo del contenido. Los tiempos y la secuencia están en `usos-vivos.tsx`; sus bucles esperan cuando la sección queda fuera de pantalla.

### 10.3. Servicios

Muestra cuatro paneles: desarrollo full-stack, backend, integración de IA y soporte. Cada uno incluye explicación, tres puntos, un enlace y una pantalla de muestra. Los tres primeros enlazan a páginas interiores; soporte lleva al contacto y selecciona ese tipo de proyecto.

- Componentes: `components/portada/servicios.tsx`, `components/portada/flotante.tsx` y el enlace al scroll de `components/portada/ligado.ts`.
- Contenido: `content/servicios-portada.ts`, incluidos `ENLACES_PISOS`, `TIPO_SOPORTE`, los cuatro `pisos` y sus `muestras`.
- Estilos: utilidades de `servicios.tsx`, colores de `app/globals.css` y su variante `apilado`.

Edita los paneles y las muestras en el contenido. Para cambiar su aspecto, revisa `PISOS` y la construcción de las muestras en el componente. Las ventanas tienen un desplazamiento suave ligado al scroll. El apilado pegajoso solo se activa desde 961 px de ancho, con al menos 810 px de alto y sin movimiento reducido.

### 10.4. Proyectos vivos

Muestra tres tarjetas oscuras enlazadas a los servicios: software, integración e IA. Sus pantallas recreadas animan una búsqueda de catálogo, el pago de una factura y la llegada y clasificación de correos. Un brillo sigue al puntero sobre cada tarjeta.

- Componentes: `components/portada/proyectos.tsx`, `components/portada/proyectos-vivos.tsx` y las pantallas de `components/sistemas/`, registradas en su `index.tsx`.
- Contenido: `content/proyectos.ts` para título, descripciones y nota; `content/enlaces.ts` para nombres; `content/servicios.ts` para la selección `PANTALLAS`; `content/sistemas.ts` para los datos de cada pantalla.
- Estilos: `app/proyectos.css`, las reglas compartidas `cap-*` de `app/globals.css` y las utilidades del componente.

Edita las descripciones de las tarjetas en `content/proyectos.ts` y los datos visibles dentro de las pantallas en `content/sistemas.ts`. `TARJETAS` fija el orden y los enlaces; `PANTALLAS` elige la pantalla de cada servicio y también se usa en sus páginas interiores. Cambia los tiempos en `proyectos-vivos.tsx` y los colores en el CSS. Las pantallas esperan mientras la sección está fuera de la vista.

### 10.5. Tecnologías

Combina una explicación con un panal de logotipos. Los logos entran desde el centro hacia fuera con un efecto de muelle y muestran su color y nombre al pasar el puntero.

- Componentes: `components/portada/tecnologias.tsx` y `components/portada/panal-vivo.tsx`.
- Contenido: `content/tecnologias.ts`, tanto los textos bilingües como la lista compartida `LOGOS`.
- Estilos: bloque `.panal` de `app/globals.css` y utilidades del componente.
- Archivos de imagen y licencias: `public/assets/tecnologias/`.

Cambia la introducción en el contenido. Para añadir o sustituir un logo, actualiza `LOGOS`, su SVG y la información de licencia; `estilo` permite silueta, matices o formato apaisado. Ajusta la entrada en `panal-vivo.tsx` y la geometría del panal en el CSS.

### 10.6. Proceso

Explica Análisis, Prototipo, Desarrollo y Lanzamiento. Cada fase muestra qué se hace, qué recibe el cliente y qué necesita aportar. Las cuatro láminas SVG cuentan estas escenas:

| Fase | Qué muestra la escena | Bucle |
| --- | --- | --- |
| Análisis | Herramientas dispersas se ordenan en un mapa, una lupa localiza el trabajo manual que atasca el proceso y se marca por dónde empezar. | 10 s |
| Prototipo | Se monta una pantalla por bloques, el equipo pide colocar la agenda arriba y se muestra el acuerdo. | 11 s |
| Desarrollo | El código construye la aplicación y sus conexiones; una prueba falla, se corrige una línea y la prueba pasa. | 12 s |
| Lanzamiento | Se publica la aplicación, aparece su versión móvil, se completan tareas y se confirma que el equipo ya la usa. | 12 s |

Los textos de las fases y las etiquetas de los dibujos están en `content/proceso.ts`. Los estilos combinan utilidades en los componentes con el bloque «Escenas de Proceso» de `app/globals.css`, que pinta las clases `l-*` y `k-*`.

Los archivos de `components/portada/proceso/` se reparten así:

| Archivo | Responsabilidad |
| --- | --- |
| `proceso.tsx` | Compone los textos, las cuatro fases y las escenas. |
| `escenas.tsx` | Dibuja las piezas SVG y su estado estático terminado. Sus clases sirven de selectores a los guiones. |
| `guiones.ts` | Declara los cuatro bucles de `GUIONES`, sus duraciones y las pistas de cada pieza. |
| `laminas.tsx` | Presenta las láminas anchas o estrechas y decide si una escena puede animarse. |
| `escena.ts` | Convierte las pistas en animaciones de `motion`, las repite y gestiona pausa, reinicio y limpieza. |
| `fase.tsx` | Calcula la fase activa y el avance de la línea según el scroll, mediante `lib/cuadro-scroll.ts`. |
| `consulta.ts` | Comparte las consultas de ancho y movimiento reducido. |

Desde 961 px, las láminas se superponen en un lienzo pegajoso y se muestra la fase activa. Hasta 960 px, cada lámina va dentro de su fase, después del texto. El scroll selecciona la fase; el movimiento interno de cada escena se reproduce por tiempo. Cada lámina usa un observador de visibilidad con umbral `0.2`; su animación depende de esa visibilidad, del ancho, de la fase activa en escritorio y de que no haya movimiento reducido. Al reactivarse una animación ya creada, vuelve al principio de su guion.

Para editar un guion:

1. Localiza la escena en `GUIONES`, en el mismo orden que las fases. Cada entrada es `[duracionEnSegundos, funcion]`.
2. Busca en `escenas.tsx` la clase de la pieza. Dentro de la función del guion, `mover(selector, pistas)` selecciona piezas del SVG y les asigna propiedades animadas.
3. Cada pista contiene un valor inicial y cambios `[desde, hasta, valor, curvaOpcional]`, con tiempos en segundos. Entre cambios se conserva el último valor. Si omites la curva se usa `SUAVE`, definida en `lib/guion.ts`.

Por ejemplo, esta pista existente hace crecer una barra entre los segundos 6,2 y 7,5:

```ts
mover('.a-lento', {
  width: [0, [6.2, 7.5, 92, 'linear']],
});
```

Mantén los tiempos ordenados y dentro de la duración del bucle. Para escalonar varias piezas, `mover` acepta una función que recibe el índice y el total de nodos. `lib/guion.ts` ofrece los auxiliares `ver`, `brotar`, `recorrer` y `tocar`, además de las curvas y la conversión a fotogramas. Si cambias una clase del SVG, actualiza sus selectores; conserva un dibujo estático completo para el movimiento reducido. Comprueba el resultado en los dos idiomas y en anchos grandes y pequeños.

### 10.7. Garantías

Presenta «La IA propone. Tu equipo decide.» y cuatro compromisos: revisión antes de guardar, integración con las herramientas existentes, avances que se pueden probar y un cierre con documentación y formación. Detrás hay franjas inclinadas que se desplazan con el scroll.

- Componentes: `components/portada/garantias.tsx`, `components/portada/trama.tsx` y `components/portada/ligado.ts`.
- Contenido: `content/garantias.ts`.
- Estilos: utilidades de los componentes y variables comunes de `app/globals.css`.

Edita el titular y la lista en el contenido. Los colores, anchuras, posiciones y velocidades de las franjas se cambian en `garantias.tsx`; `trama.tsx` calcula el desplazamiento.

### 10.8. Preguntas

Muestra siete preguntas frecuentes en desplegables HTML `details`/`summary`, con la primera abierta. En pantallas anchas, el título queda pegajoso junto a la lista.

- Componente: `components/portada/preguntas.tsx`; su `PreguntaDetalle` también se utiliza en las páginas de servicio.
- Contenido: `content/preguntas.ts`.
- Estilos: utilidades del componente y reglas comunes de `app/globals.css`.

Añade o cambia las parejas `pregunta` y `respuesta` en los dos idiomas. Ajusta el aspecto y el indicador de apertura en `PreguntaDetalle`, teniendo en cuenta su uso compartido. Los desplegables funcionan sin JavaScript.

### 10.9. Contacto

Incluye una cabecera con aurora de hilos WebGL, selección del tipo de proyecto, descripción de la tarea, programas usados, datos de contacto, aceptación de privacidad, ejemplos para empezar y correo alternativo con botón de copia. El formulario muestra estados de envío, error y confirmación.

- Componentes: `components/portada/contacto.tsx`, `components/portada/contacto-cliente.tsx` y `components/aurora.tsx`; los shaders están en `components/aurora-shaders.ts`.
- Contenido: `content/contacto.ts`; la fecha de privacidad llega desde `lib/legal.ts` y el enlace legal desde `lib/rutas.ts`.
- Estilos: utilidades de esos componentes, variables de `app/globals.css` y su animación `recibir`.

Edita las etiquetas, opciones, ejemplos, mensajes y correo alternativo en el contenido. Cambia el diseño del formulario en `contacto-cliente.tsx` y la aurora en su componente y shaders. Si modificas los valores de las opciones, revisa sus tipos, la preselección desde `?type=` y el contrato del sistema receptor. La conexión del POST se explica en la sección 7. Sin WebGL quedan los velos de color del fondo.

### Movimiento reducido

La preferencia `prefers-reduced-motion: reduce` tiene efectos concretos:

- `app/globals.css` elimina las animaciones y transiciones CSS y el desplazamiento suave, incluidos los indicadores y la entrada de la confirmación del formulario.
- La cascada del hero y la aurora de Contacto dejan de animarse y muestran un fotograma quieto. Ambas pausan también su animación fuera de pantalla y con la pestaña oculta.
- Al cargar con esa preferencia, las mini interfaces de Usos y Proyectos no arrancan sus bucles y las tarjetas quedan visibles sin desplazamiento de entrada. Estos dos componentes consultan la preferencia al montar: si la cambias con la página abierta, recarga para que sus bucles JavaScript adopten el nuevo valor.
- El panal de Tecnologías se muestra sin entrada de muelle; si la preferencia se activa durante la animación, se detiene y se deja visible.
- Servicios deja de usar el apilado pegajoso. `ligado.ts` deja de calcular y elimina el desplazamiento de las ventanas y de las franjas de Garantías, también cuando la preferencia cambia con la página abierta.
- Proceso deja de reproducir los guiones y muestra el dibujo estático terminado. Si la preferencia se activa durante una escena, se detienen sus animaciones y se vuelve a montar el SVG con ese estado. La fase seleccionada y la línea de avance siguen respondiendo al scroll.

El brillo de Proyectos y la revelación del fondo del hero siguen respondiendo al puntero. La preferencia de movimiento reducido no elimina esas interacciones.

## 11. Mapa de carpetas

```text
app/
  (en)/                 Páginas y layout del inglés en la raíz
  (es)/es/              Páginas en español bajo /es/
  (es)/layout.tsx       Layout que establece el idioma español
  globals.css           Tailwind, variables y estilos compartidos
  hero.css              Ventana y capas del hero
  usos.css              Rejilla y mini interfaces de Usos
  proyectos.css         Tarjetas y pantallas vivas de Proyectos
  sitemap.ts            Páginas incluidas y alternativas de idioma
  robots.ts             Generación de robots.txt
  global-not-found.tsx  Página global de error 404
components/
  portada/              Las nueve secciones y sus interacciones
    proceso/            Láminas SVG, guiones y selección de fase
  servicio/             Plantilla compartida de páginas de servicio
  sistemas/             Pantallas recreadas con datos de ejemplo
  legal/                Plantilla legal y ficha del titular
  menu/                 Cabecera, navegación y selector de idioma
  ui/                   Botones e iconos compartidos
content/                Textos y datos bilingües por sección o página
  legal/                Privacidad, términos y cookies
lib/                    Rutas, metadatos, datos legales, analítica y utilidades
  tipografias/          Fuentes locales y sus licencias
scripts/                Compilación posterior, comprobación y servidor estático
tests/e2e/              Pruebas de navegador y vigilancia de errores
public/assets/          Imágenes, iconos, tarjetas sociales y logos de tecnologías
docs/                   Diseño y plan de la migración
comparacion/aceptadas.md Registro histórico de diferencias frente a la web anterior
out/                    Resultado generado para publicar
```

Los scripts son `despues-del-build.mjs`, `comprobar-export.mjs` y `servir.mjs`.

Las pruebas unitarias `*.test.ts` están junto al código de `lib/`. `docs/` y `comparacion/aceptadas.md` conservan decisiones e historial de la migración; para el orden y el comportamiento actual de la portada, la referencia es `components/portada/portada.tsx` y los componentes que monta.
