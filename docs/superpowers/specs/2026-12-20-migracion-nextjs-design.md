# Migración de la landing de Almates a Next.js

Fecha: 2026-12-20 · Rama: `nextjs` · Estado: diseño aprobado, pendiente de plan

## Objetivo

Pasar la landing actual (HTML, CSS y JS generados con `paginas/generar.py`) a un proyecto de React con Next.js, desplegado en AWS Amplify.

Motivos, según el usuario:

1. Mantenerla más fácil, con componentes y un stack que el equipo domina.
2. Tener espacio para partes dinámicas, como el formulario conectado al sistema interno.
3. Poder crecer a más páginas: casos, servicios, landings de campaña.
4. Que el código muestre el stack con el que trabaja Almates.

## Alcance

Es una migración 1:1. La web publicada no cambia a la vista: mismo diseño, textos, rutas, SEO y animaciones, en inglés y en español. Los rediseños vienen después, ya sobre Next.js.

Fuera de alcance:

- Cambios de diseño o de textos.
- Formulario nuevo o conexión al sistema interno.
- Analítica nueva. Se conserva el interruptor actual de Umami, apagado.
- Blog o páginas nuevas.

## Decisiones

| Tema | Decisión | Descartado |
|---|---|---|
| Framework | Next.js (App Router) con TypeScript | React con Vite (SPA): peor SEO y rutas por idioma a mano |
| Render | Estático, con `output: 'export'` | Servidor desde el inicio: hoy nada lo necesita |
| Estilos | Tailwind CSS v4, reescribiendo el CSS actual | CSS actual en CSS Modules |
| Animaciones | `motion` (la versión de React de la librería actual) | — |
| Idiomas | Diccionarios tipados propios | Librerías de i18n |

Pasar a render en servidor más adelante consiste en quitar `output: 'export'`. Amplify admite Next.js en servidor sin reescribir nada.

## 1. Estructura y despliegue

- **Repositorio:** Almates/Almates-landing. El trabajo va en la rama `nextjs`. `main` sigue publicando la web estática hasta el cambio, y la web estática queda en el historial.
- **Build:** `next build` genera `out/`.
- **Rutas:** las mismas de hoy, con la extensión `.html`.

  | Inglés | Español |
  |---|---|
  | `/` | `/es/` |
  | `/custom-software.html` | `/es/software-a-medida.html` |
  | `/system-integration.html` | `/es/integracion-de-sistemas.html` |
  | `/ai-automation.html` | `/es/automatizacion-con-ia.html` |
  | `/privacy.html` | `/es/privacidad.html` |
  | `/terms.html` | `/es/terminos.html` |
  | `/cookies.html` | `/es/cookies.html` |

  Además de estas rutas está `/404.html`. Por dentro, las rutas salen de un segmento de idioma con `generateStaticParams`. La forma exacta de conservar `.html` en el export (rutas con la extensión en el nombre del segmento o un paso posterior al build que renombre) se decide y se comprueba al principio de la implementación, porque condiciona todo lo demás.
- **Carpetas:**
  - `app/`: páginas, layouts, `sitemap.ts`, `robots.ts`, `not-found.tsx`.
  - `components/`: un componente por sección. Hero, Demo, Servicios, Usos, Proyectos, Tecnologías, Proceso, Preguntas, Contacto, Menú y Pie, más los de las páginas de servicio y las legales.
  - `content/`: diccionarios y datos legales.
  - `public/`: imágenes, iconos, favicons, tipografía Manrope y tarjetas sociales.
  - `lib/`: idioma, tabla de rutas equivalentes y analítica.
- **Lo que se elimina:** `paginas/` (el generador, `idiomas.py` e `ingles.txt`) y `dist/`. Sus funciones pasan a Next: sitemap, robots, `hreflang`, metadatos y Open Graph con `generateMetadata`, y el aviso de datos legales.
- **Amplify:** `amplify.yml` ejecuta `npm ci` y `npm run build`, y publica `out/`. Hay que añadir en la consola una regla de reescritura: origen `/<*>`, destino `/404.html`, tipo 404.

## 2. Textos e idiomas

- `content/en.ts` y `content/es.ts` cumplen el mismo tipo `Dictionary`. Si falta un texto en un idioma, la comprobación de tipos falla al compilar.
- Organización por sección: `meta`, `menu`, `hero`, `demo`, `services`, `useCases`, `projects`, `technologies`, `process`, `faq`, `contact`, `footer`, `servicePages`, `legal`, `notFound`.
- Los servicios, los casos, las preguntas, las tecnologías y los textos de las escenas de Proceso son listas de datos dentro del diccionario, y los componentes las recorren.
- Cada página es un componente de servidor. Carga el diccionario de su idioma y pasa a cada sección solo su parte. Los componentes de cliente reciben sus textos por props. Desaparecen `t('…')` y `en.js`.
- Una tabla de rutas equivalentes en `lib/` alimenta el selector de idioma, las etiquetas `hreflang` y el sitemap.
- **Datos legales:** van en un archivo aparte con campos opcionales (titular, identificación, domicilio y ley aplicable). Si falta alguno, el build muestra el aviso «FALTA ANTES DE PUBLICAR: …», como hoy, pero no se detiene.
- **Migración de textos:** un script de una sola vez lee `ingles.txt` y las plantillas actuales y genera los dos diccionarios. Después se revisan a mano. Ese script no se queda en el repositorio.

## 3. Componentes, Tailwind y animaciones

- **Tokens en `@theme`:**
  - Colores: navy #0B1D39, cobalt #174EDD, sky #8EBEFF, cloud #F1F5FA, verde #0a6b52, ámbar #fff1d9 y #c86f06.
  - También los radios, las sombras y los espaciados que use el CSS actual.
- **Tipografía:** Manrope con `next/font/local`, desde el `woff2` actual.
- **Servidor por defecto.** Solo llevan `"use client"` estos componentes:

  | Componente | Viene de | Notas |
  |---|---|---|
  | Aurora | `aurora.js` | WebGL dentro de `useEffect`. Se usa en el hero y en contacto |
  | Demo | `demo.js`, `recorrido.js` | Estado de React |
  | Menú | `menu.js` | Desplegable de servicios y menú del móvil |
  | Proceso | `proceso.js`, `proceso.css` | Ver más abajo |
  | Apariciones al hacer scroll | `motion.js`, `portada.js`, `main.js`, `servicio.js` | `useInView` y `useScroll` |

- **Proceso:**
  - Las cuatro escenas SVG pasan a JSX y el guion `[inicio, [desde, hasta, valor, curva], …]` se conserva como datos.
  - Se ejecuta con `animate` de `motion`, con la misma duración por escena: 10, 11, 12 y 12 s. Se mantiene `damping: 0` para que la opacidad y el movimiento compartan reloj.
  - Solo se anima la escena visible y activa.
  - Con `useReducedMotion` se muestra el fotograma fijo.
  - Por debajo de 961 px, las escenas van dentro de cada fase, como hoy.
- **CSS fuera de Tailwind:** las máscaras radiales, los fondos de puntos, los degradados de SVG y los `keyframes` que Tailwind no exprese bien van en `app/globals.css`, dentro de `@layer components`. Todo lo demás va con clases en el componente.
- **Dependencias:** solo `next`, `react`, `react-dom`, `tailwindcss` y `motion`, más las de desarrollo: TypeScript, ESLint y Playwright.

## 4. Verificación y paso a producción

- **Paridad visual:**
  - Un script de Playwright captura las 15 páginas en las dos versiones: la estática servida desde `dist/` de `main` y la de Next servida desde `out/`.
  - Anchos de 375, 768, 1280 y 1440 px, con `reducedMotion: 'reduce'`.
  - Calcula la diferencia de píxeles con un margen de tolerancia. Las páginas que lo superen se revisan a ojo y se corrigen.
- **Paridad de SEO:** otro script compara, página a página, el título, la descripción, el canonical, el `hreflang`, Open Graph, Twitter y el JSON-LD, si lo hay. También compara las URLs del sitemap y `robots.txt`. Tienen que coincidir.
- **Funcionamiento:**
  - Menú y desplegable.
  - Selector de idioma, que debe llevar a la página equivalente.
  - Demo.
  - Escenas de Proceso, que deben animarse y quedarse fijas con movimiento reducido.
  - Enlaces `mailto`.
  - 404.
  - Ningún error en la consola.
- **Calidad:** `next build`, `tsc` y ESLint sin errores. Lighthouse (rendimiento, accesibilidad, SEO) igual o mejor que la versión estática.
- **Paso a producción:**
  1. Conectar la rama `nextjs` en Amplify como segunda rama y probar en su URL de prueba.
  2. Con el visto bueno del usuario, fusionar en `main`.
  3. Si algo falla, revertir el merge, y vuelve la versión estática.
- **Reparto:** el script de los diccionarios y la conversión de SVG a JSX se delegan a Codex y se revisa su resultado. La arquitectura, los componentes y las animaciones quedan en Claude.

## Riesgos

- **Rutas con `.html` en el export estático:** es lo primero que se resuelve (ver la sección 1).
- **Diferencias visuales por la reescritura en Tailwind:** las cubre la comparación de capturas. Algunas se aceptarán a ojo.
- **Tamaño del JavaScript:** WebGL, `motion` y la demo pasan a ir en el bundle de React. Hay que vigilarlo con Lighthouse y cargar Aurora y Proceso de forma diferida si hace falta.
