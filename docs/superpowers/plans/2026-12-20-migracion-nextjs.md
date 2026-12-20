# Migración de la landing a Next.js: plan de implementación

> **Para agentes:** SUB-SKILL OBLIGATORIA: usa superpowers:subagent-driven-development (recomendado) o superpowers:executing-plans para ejecutar este plan tarea por tarea. Los pasos usan casillas (`- [ ]`) para el seguimiento.

**Objetivo:** reproducir la landing estática actual (`dist/`, generada con `paginas/generar.py`) en Next.js con Tailwind y `motion`, exportada como estático para AWS Amplify, sin cambios visibles ni de SEO.

**Arquitectura:**

- Next.js (App Router) con `output: 'export'` y dos layouts raíz en grupos de rutas: `(en)` para la raíz y `(es)` para `/es/`. Las páginas exportan a los mismos archivos `.html` que la web actual.
- Los textos viven en archivos de contenido por sección, con los dos idiomas juntos y tipados.
- Cada sección de la web es un componente. Solo las partes animadas o interactivas son componentes de cliente.
- La paridad se comprueba contra la web estática con capturas (Playwright + pixelmatch) y con una comparación de etiquetas SEO.

**Stack:**

- Next.js (última estable), React, TypeScript.
- Tailwind CSS v4 y `motion`.
- Vitest para pruebas unitarias.
- Playwright, `pixelmatch` y `pngjs` para paridad y e2e.
- Node 24, que ejecuta `.ts` directamente para los scripts.

**Diseño de referencia:** [docs/superpowers/specs/2026-12-20-migracion-nextjs-design.md](../specs/2026-12-20-migracion-nextjs-design.md)

---

## Cambios respecto al diseño

Dos decisiones del diseño se ajustan al ver el código actual. Ninguna cambia el resultado:

1. **Los textos van por sección con los dos idiomas juntos** (`content/hero.ts` exporta `{ en, es }`), en lugar de dos archivos gigantes `en.ts` y `es.ts`. El tipo `Bilingue<T>` obliga a que los dos idiomas tengan la misma forma, igual que proponía el diseño, y quien edita ve las dos versiones a la vez.
2. **No hay un script que convierta `ingles.txt` en diccionarios de golpe.** El inglés actual sale de sustituir texto en el HTML español, así que `ingles.txt` no sabe a qué sección pertenece cada frase. En su lugar, `scripts/textos.mjs` saca los textos de una sección de la web publicada en los dos idiomas y en el mismo orden, y cada tarea de componente los pasa a su archivo de contenido.

## Datos que el plan da por sabidos

- **Repositorio:** `D:\work- Almate\landing`, rama `nextjs`. `main` publica la web estática en Amplify y no se toca hasta la Tarea 22.
- **Web de referencia:** `dist/` se queda en la rama hasta la Tarea 22, porque es la base de todas las comparaciones. Se sirve en `http://127.0.0.1:4175` con `npm run servir:antes`. La versión nueva se sirve desde `out/` en `http://127.0.0.1:4177` con `npm run servir:despues`. `next dev` usa el puerto 4176.
- **Rutas (15 páginas):** las define `lib/rutas.ts` (Tarea 3). La 404 solo existe en inglés, como hoy.
- **Páginas no indexables:** son las legales mientras falten datos y la 404. Llevan `<meta name="robots" content="noindex">` y **no** llevan canonical ni `hreflang`. Las legales no entran en el sitemap mientras sean no indexables.
- **Atributos que también se traducen:** `alt`, `aria-label`, `title`, `placeholder`, `data-titulo`, las metas `description`, `og:title`, `og:description` y `og:image:alt`, y los campos `name`, `description`, `serviceType` y `areaServed` del JSON-LD.
- **Importes:** en inglés, `1.234,56 €` se escribe `$1,234.56`.
- **Anclas de las páginas legales:** tienen el mismo id en los dos idiomas. La tabla `APARTADOS` de `paginas/idiomas.py` da el id final (`responsable` → `controller`, etc.).
- **Textos de los scripts:** los que hoy van en `t('…')` tienen su traducción en `dist/en.js` (`window.EN`, de español a inglés).
- **Mejora progresiva:** la web actual añade la clase `js` a `<html>` antes de pintar, y el CSS oculta o muestra cosas según esa clase. Se conserva.

## Reglas de conversión (valen para todas las tareas de componentes)

1. **Fuente de verdad:**
   - El HTML de la sección sale de `paginas/portada.html`, `paginas/sistemas.html`, `paginas/servicios.py` o `paginas/generar.py`.
   - Sus estilos salen de `dist/styles.css`, `dist/portada.css`, `dist/demo.css`, `dist/proceso.css`, `dist/servicio.css`, `dist/legal.css` y `dist/assets/almates.css`. Búscalos por el nombre de clase con `grep -n "\.hero" dist/*.css`.
   - El comportamiento sale del `.js` de `dist/` que se cite en la tarea.
2. **Estructura:** se conservan las mismas etiquetas, ids, `aria-*`, `hidden` e `inert`. Las clases antiguas desaparecen, salvo las que lea otro código: `js` en `<html>`, `aurora` y las clases que use el CSS de `@layer components`.
3. **Estilos:** cada regla CSS pasa a clases de Tailwind en el mismo elemento. Valores:
   - Los que coincidan con un token de `@theme` usan el token (`text-marino`, `rounded-marca`).
   - Los que no, van con valor arbitrario (`gap-[0.6rem]`) o variable (`px-(--gutter)`).
   - Las media queries `max-width: N` se escriben con `max-[Npx]:` o `max-[Nrem]:`, con el mismo valor exacto. No se redondea a los breakpoints por defecto de Tailwind.
   - Lo que no se pueda expresar limpio en clases (máscaras, fondos de puntos, `::before` con contenido complejo, `@keyframes`, selectores de SVG por clase) va a `app/globals.css`, dentro de `@layer components`, con un comentario que diga qué componente lo usa.
4. **Textos:**
   - Ningún texto visible ni traducible se escribe en el JSX. Todo va en `content/<sección>.ts` como `Bilingue<…>`.
   - Si una frase tiene marcado dentro (`<br />`, `<span>`, `<strong>`), se parte en campos con nombre (`linea1`, `resalte`…) y el JSX recompone el marcado.
   - Los nombres propios (Marta, Lucía, Iván) van igual en los dos idiomas, pero también en el contenido.
5. **Enlaces:**
   - Siempre `<a href>` normal, nunca `next/link`. La web es multipágina y las rutas terminan en `.html`.
   - Las rutas internas salen de `ruta()` de `lib/rutas.ts`. Los recursos usan rutas absolutas (`/assets/…`).
6. **Cliente o servidor:** el componente es de servidor salvo que use estado, efectos, refs a DOM o `motion`. En ese caso solo la parte que lo necesita va en un archivo con `'use client'`, y recibe los textos por props.
7. **Paridad:**
   - Cada tarea termina con `npm run build`, los dos servidores en marcha y `npm run comparar:capturas -- --pagina <ruta> --seccion "<selector>"`.
   - La tarea no está hecha mientras alguna fila supere el 0,5 % de diferencia sin una explicación anotada en `comparacion/aceptadas.md`, por ejemplo «antialiasing del texto en 375 px».

## Estructura de archivos

```
landing/
├── amplify.yml                      # build de Amplify (Tarea 22)
├── package.json, package-lock.json
├── next.config.ts                   # export estático, reescritura .html en desarrollo
├── tsconfig.json, eslint.config.mjs, postcss.config.mjs, vitest.config.ts, playwright.config.ts
├── app/
│   ├── globals.css                  # Tailwind, tokens @theme, base y @layer components
│   ├── sitemap.ts, robots.ts
│   ├── global-not-found.tsx         # 404 (solo inglés)
│   ├── (en)/layout.tsx              # <html lang="en">
│   ├── (en)/page.tsx                # /
│   ├── (en)/custom-software/page.tsx, system-integration/, ai-automation/
│   ├── (en)/privacy/page.tsx, terms/, cookies/
│   ├── (es)/layout.tsx              # <html lang="es">
│   ├── (es)/es/page.tsx             # /es/
│   └── (es)/es/software-a-medida/page.tsx, integracion-de-sistemas/, automatizacion-con-ia/, privacidad/, terminos/, cookies/
├── components/
│   ├── documento.tsx                # <html>, <head> común, fuentes, clase js, analítica
│   ├── datos-estructurados.tsx      # JSON-LD
│   ├── sprite.tsx                   # símbolos SVG compartidos (#i-derecha…)
│   ├── ui/boton.tsx, ui/icono.tsx
│   ├── menu/menu.tsx, menu/menu-cliente.tsx, menu/selector-idioma.tsx
│   ├── pie.tsx
│   ├── aurora.tsx                   # WebGL, cliente
│   ├── portada/                     # hero, capas, demo, servicios, usos, proyectos, tecnologias, proceso, garantias, preguntas, contacto
│   ├── servicio/pagina-servicio.tsx
│   ├── sistemas/                    # una pantalla por caso de sistemas.html
│   └── legal/pagina-legal.tsx
├── content/                         # textos bilingües por sección + datos legales
├── lib/
│   ├── rutas.ts, rutas.test.ts
│   ├── legal.ts, legal.test.ts
│   ├── analitica.ts
│   ├── metadatos.ts, metadatos.test.ts
│   ├── guion.ts, guion.test.ts      # motor de las escenas de Proceso
│   ├── fuentes.ts
│   └── tipografias/Manrope.woff2, IBMPlexMono-Medium.woff2
├── public/assets/…                  # copia de dist/assets
├── scripts/
│   ├── despues-del-build.mjs        # es.html → es/index.html, avisos
│   ├── comprobar-export.mjs         # lista de archivos esperados en out/
│   ├── servir.mjs                   # servidor estático para dist/ y out/
│   ├── textos.mjs                   # textos de una sección en es/en
│   ├── comparar-capturas.mjs        # paridad visual
│   └── comparar-seo.mjs             # paridad de cabeceras, sitemap y robots
└── tests/e2e/*.spec.ts              # funcionamiento (Tarea 21)
```

---

### Tarea 1: Andamiaje de Next.js y prueba de las rutas `.html`

Es el riesgo principal del diseño. Si esta tarea no consigue los 17 archivos esperados en `out/`, se para todo y se replantea.

**Archivos:**

- Crear: `.gitignore`, `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`.
- Crear: `app/globals.css` (provisional), `components/documento.tsx` (provisional), `app/(en)/layout.tsx`, `app/(es)/layout.tsx`, `app/global-not-found.tsx`.
- Crear: las 14 páginas provisionales de la estructura.
- Crear: `scripts/comprobar-export.mjs` y `scripts/despues-del-build.mjs`.

- [ ] **Paso 1: `.gitignore`**

```gitignore
node_modules/
.next/
out/
next-env.d.ts
comparacion/*
!comparacion/aceptadas.md
test-results/
playwright-report/
*.tsbuildinfo
```

- [ ] **Paso 2: `package.json`**

```json
{
  "name": "almates-landing",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --port 4176",
    "build": "next build && node scripts/despues-del-build.mjs",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "comprobar:export": "node scripts/comprobar-export.mjs",
    "servir:antes": "node scripts/servir.mjs dist 4175",
    "servir:despues": "node scripts/servir.mjs out 4177",
    "textos": "node scripts/textos.mjs",
    "comparar:capturas": "node scripts/comparar-capturas.mjs",
    "comparar:seo": "node scripts/comparar-seo.mjs",
    "e2e": "playwright test"
  }
}
```

- [ ] **Paso 3: instalar dependencias**

```bash
npm install next@latest react@latest react-dom@latest motion@latest
npm install -D typescript @types/node @types/react @types/react-dom tailwindcss @tailwindcss/postcss eslint eslint-config-next vitest @playwright/test playwright pixelmatch pngjs
npx playwright install chromium
```

Esperado: `package-lock.json` creado y sin errores. Anota en el mensaje de commit las versiones de `next`, `react`, `tailwindcss` y `motion` que se instalaron.

- [ ] **Paso 4: escribir la prueba del export antes que el código**

`scripts/comprobar-export.mjs`:

```js
// Comprueba que el export de Next deja en out/ los mismos archivos que publica la web estática.
import { existsSync, readFileSync } from 'node:fs';

const PAGINAS = {
  en: ['index.html', 'custom-software.html', 'system-integration.html', 'ai-automation.html',
    'privacy.html', 'terms.html', 'cookies.html', '404.html'],
  es: ['es/index.html', 'es/software-a-medida.html', 'es/integracion-de-sistemas.html',
    'es/automatizacion-con-ia.html', 'es/privacidad.html', 'es/terminos.html', 'es/cookies.html'],
};
const OTROS = ['sitemap.xml', 'robots.txt'];

const fallos = [];
for (const [idioma, archivos] of Object.entries(PAGINAS)) {
  for (const archivo of archivos) {
    const ruta = `out/${archivo}`;
    if (!existsSync(ruta)) { fallos.push(`Falta ${ruta}`); continue; }
    if (!readFileSync(ruta, 'utf8').includes(`<html lang="${idioma}"`)) fallos.push(`${ruta} no tiene <html lang="${idioma}">`);
  }
}
for (const archivo of OTROS) if (!existsSync(`out/${archivo}`)) fallos.push(`Falta out/${archivo}`);
if (existsSync('out/es.html')) fallos.push('Sobra out/es.html: tendría que ser out/es/index.html');

if (fallos.length) {
  console.error(fallos.join('\n'));
  process.exit(1);
}
console.log(`Export correcto: ${PAGINAS.en.length + PAGINAS.es.length} páginas y ${OTROS.length} archivos más.`);
```

- [ ] **Paso 5: comprobar que falla**

Ejecuta `npm run comprobar:export`. Esperado: sale con código 1 y empieza por `Falta out/index.html`.

- [ ] **Paso 6: configuración**

`next.config.ts`:

```ts
import type { NextConfig } from 'next';

const desarrollo = process.env.NODE_ENV === 'development';

const config: NextConfig = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  // La web publica archivos .html, pero next dev sirve las rutas sin extensión.
  // En desarrollo se reescriben para que los mismos enlaces funcionen en los dos casos.
  ...(desarrollo && {
    async rewrites() {
      return [
        { source: '/es/:pagina([\\w-]+)\\.html', destination: '/es/:pagina' },
        { source: '/:pagina([\\w-]+)\\.html', destination: '/:pagina' },
      ];
    },
  }),
};

export default config;
```

`tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules", "out", "dist", "paginas"]
}
```

`verbatimModuleSyntax` obliga a escribir `import type`. Eso permite que Node 24 ejecute los `.ts` de `lib/` desde los scripts sin compilarlos.

`postcss.config.mjs`:

```js
export default { plugins: { '@tailwindcss/postcss': {} } };
```

`eslint.config.mjs`:

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'dist/**', 'paginas/**', 'design/**', 'next-env.d.ts']),
]);
```

Si la versión instalada de `eslint-config-next` no exporta esas rutas, copia el `eslint.config.mjs` que genera `npx create-next-app@latest` en una carpeta temporal del scratchpad y añádele el mismo `globalIgnores`.

- [ ] **Paso 7: documento y layouts provisionales**

`app/globals.css` (provisional; la Tarea 4 lo completa):

```css
@import "tailwindcss";
@source not "../dist";
@source not "../paginas";
@source not "../docs";
@source not "../design";
```

Sin estas líneas `@source not`, Tailwind v4 lee el HTML antiguo de `dist/` y genera clases que no usa nadie.

`components/documento.tsx` (provisional):

```tsx
import type { ReactNode } from 'react';
import type { Idioma } from '@/lib/rutas';
import '@/app/globals.css';

export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={idioma} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

`suppressHydrationWarning` hace falta porque el script añade la clase `js` antes de que React hidrate.

`lib/rutas.ts` (mínimo, para que compile; la Tarea 3 lo completa con pruebas):

```ts
export const IDIOMAS = ['en', 'es'] as const;
export type Idioma = (typeof IDIOMAS)[number];
```

`app/(en)/layout.tsx`:

```tsx
import type { ReactNode } from 'react';
import { Documento } from '@/components/documento';

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="en">{children}</Documento>;
}
```

`app/(es)/layout.tsx`:

```tsx
import type { ReactNode } from 'react';
import { Documento } from '@/components/documento';

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="es">{children}</Documento>;
}
```

`app/global-not-found.tsx`:

```tsx
import { Documento } from '@/components/documento';

export default function GlobalNotFound() {
  return (
    <Documento idioma="en">
      <main>404</main>
    </Documento>
  );
}
```

- [ ] **Paso 8: las 14 páginas provisionales**

Crea cada una con este contenido, cambiando solo el texto del `<main>` por la ruta:

```tsx
export default function Pagina() {
  return <main>/custom-software.html</main>;
}
```

Las rutas son:

- `app/(en)/page.tsx`
- `app/(en)/custom-software/page.tsx`
- `app/(en)/system-integration/page.tsx`
- `app/(en)/ai-automation/page.tsx`
- `app/(en)/privacy/page.tsx`
- `app/(en)/terms/page.tsx`
- `app/(en)/cookies/page.tsx`
- `app/(es)/es/page.tsx`
- `app/(es)/es/software-a-medida/page.tsx`
- `app/(es)/es/integracion-de-sistemas/page.tsx`
- `app/(es)/es/automatizacion-con-ia/page.tsx`
- `app/(es)/es/privacidad/page.tsx`
- `app/(es)/es/terminos/page.tsx`
- `app/(es)/es/cookies/page.tsx`

- [ ] **Paso 9: sitemap y robots mínimos**

`app/robots.ts`:

```ts
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://tecalmates.com/sitemap.xml' };
}
```

`app/sitemap.ts` (provisional; la Tarea 6 lo completa):

```ts
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://tecalmates.com/' }];
}
```

- [ ] **Paso 10: paso posterior al build**

`scripts/despues-del-build.mjs` (por ahora solo mueve `/es/`; la Tarea 6 añade los avisos):

```js
// Next exporta /es como out/es.html. La web publica /es/ como carpeta con index.html.
import { existsSync, renameSync } from 'node:fs';

if (existsSync('out/es.html')) renameSync('out/es.html', 'out/es/index.html');
if (existsSync('out/es.txt')) renameSync('out/es.txt', 'out/es/index.txt');
```

- [ ] **Paso 11: compilar y comprobar**

```bash
npm run build
npm run comprobar:export
```

Esperado: `Export correcto: 15 páginas y 2 archivos más.`

Si falta `out/404.html`, puede ser que la versión instalada de Next no admita `experimental.globalNotFound` (lo dirá un aviso en el build). En ese caso:

1. Borra el flag y `app/global-not-found.tsx`.
2. Crea `app/(en)/pagina-no-encontrada/page.tsx` con el contenido de la 404.
3. Añade a `scripts/despues-del-build.mjs`:
   `renameSync('out/pagina-no-encontrada.html', 'out/404.html')`.

Vuelve a ejecutar los dos comandos hasta que pase.

- [ ] **Paso 12: comprobar el desarrollo**

Ejecuta `npm run dev` en segundo plano y abre `http://localhost:4176/custom-software.html` y `http://localhost:4176/es/software-a-medida.html`. Esperado: cada una muestra su ruta en el `<main>`.

Si las reescrituras no funcionan con `output: 'export'` en desarrollo, quita el bloque `rewrites`. Las comprobaciones de enlaces se harán siempre sobre `out/` servido con `npm run servir:despues`. Anótalo en el README en la Tarea 22.

- [ ] **Paso 13: commit**

```bash
git add .gitignore package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs eslint.config.mjs app components lib scripts
git commit -m "Andamiaje de Next.js con export estático y rutas .html"
```

---

### Tarea 2: Herramientas de paridad: servidor, textos y capturas

**Archivos:**

- Crear: `scripts/servir.mjs`, `scripts/textos.mjs`, `scripts/comparar-capturas.mjs`, `comparacion/aceptadas.md`.

- [ ] **Paso 1: servidor estático**

`scripts/servir.mjs`:

```js
// Sirve una carpeta como lo haría el alojamiento: /ruta/ → index.html y 404.html si no existe.
// Uso: node scripts/servir.mjs <carpeta> <puerto>
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const [carpeta = 'out', puerto = '4177'] = process.argv.slice(2);
const raiz = resolve(carpeta);
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp', '.jpg': 'image/jpeg',
};

async function leer(ruta) {
  let archivo = join(raiz, normalize(decodeURIComponent(ruta)));
  if (archivo !== raiz && !archivo.startsWith(raiz + sep)) return null;
  try {
    if ((await stat(archivo)).isDirectory()) archivo = join(archivo, 'index.html');
    return { archivo, datos: await readFile(archivo) };
  } catch {
    return null;
  }
}

createServer(async (peticion, respuesta) => {
  const { pathname } = new URL(peticion.url, 'http://local');
  const encontrado = await leer(pathname);
  if (encontrado) {
    respuesta.writeHead(200, { 'content-type': TIPOS[extname(encontrado.archivo)] ?? 'application/octet-stream' });
    return respuesta.end(encontrado.datos);
  }
  const perdida = await leer('/404.html');
  respuesta.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  respuesta.end(perdida?.datos ?? 'No encontrado');
}).listen(Number(puerto), '127.0.0.1', () => console.log(`Sirviendo ${carpeta} en http://127.0.0.1:${puerto}`));
```

Comprueba que funciona: ejecuta `npm run servir:antes` en segundo plano y luego `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:4175/es/` (esperado `200`) y lo mismo con `/no-existe` (esperado `404`).

- [ ] **Paso 2: extractor de textos**

`scripts/textos.mjs`:

```js
// Saca los textos de una sección de la web estática en español y en inglés, en el mismo orden.
// Uso: node scripts/textos.mjs "<selector>" [ruta en español, por defecto /es/]
// Necesita npm run servir:antes en marcha. Imprime JSON: [{ "es": "…", "en": "…" }, …]
import { chromium } from 'playwright';

const [selector, rutaEs = '/es/'] = process.argv.slice(2);
if (!selector) { console.error('Uso: node scripts/textos.mjs "<selector>" [ruta en español]'); process.exit(2); }

const PARES = {
  '/es/': '/', '/es/software-a-medida.html': '/custom-software.html',
  '/es/integracion-de-sistemas.html': '/system-integration.html', '/es/automatizacion-con-ia.html': '/ai-automation.html',
  '/es/privacidad.html': '/privacy.html', '/es/terminos.html': '/terms.html', '/es/cookies.html': '/cookies.html',
};
const BASE = 'http://127.0.0.1:4175';

function extraer(sel) {
  const raiz = document.querySelector(sel);
  if (!raiz) return null;
  const textos = [];
  const tieneLetras = (t) => /\p{L}/u.test(t);
  const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let nodo = recorrido.currentNode; nodo; nodo = recorrido.nextNode()) {
    if (nodo.nodeType === Node.TEXT_NODE) {
      const texto = nodo.textContent.replace(/\s+/g, ' ').trim();
      if (tieneLetras(texto) && !nodo.parentElement.closest('script, style')) textos.push(texto);
    } else {
      for (const atributo of ['alt', 'aria-label', 'title', 'placeholder', 'data-titulo']) {
        const valor = nodo.getAttribute(atributo);
        if (valor && tieneLetras(valor)) textos.push(`[${atributo}] ${valor}`);
      }
    }
  }
  return textos;
}

const navegador = await chromium.launch();
const pagina = await navegador.newPage();
const leer = async (ruta) => {
  await pagina.goto(BASE + ruta);
  return pagina.evaluate(extraer, selector);
};
const es = await leer(rutaEs);
const en = await leer(PARES[rutaEs] ?? rutaEs);
await navegador.close();

if (!es || !en) { console.error(`No existe ${selector} en ${rutaEs}`); process.exit(1); }
if (es.length !== en.length) console.error(`Aviso: ${es.length} textos en español y ${en.length} en inglés. Revisa el orden a mano.`);
console.log(JSON.stringify(es.map((texto, i) => ({ es: texto, en: en[i] ?? null })), null, 2));
```

Comprueba que funciona, con `servir:antes` en marcha: `npm run textos -- "#home h1"`. Esperado: dos pares, `{"es": "Un solo equipo,", "en": "One team,"}` y `{"es": "de la interfaz a los datos.", …}` o con el `<span>` separado en otro par.

- [ ] **Paso 3: comparador de capturas**

`scripts/comparar-capturas.mjs`:

```js
// Compara capturas de la web estática (4175) y de la de Next (4177).
// Uso: node scripts/comparar-capturas.mjs [--pagina /ruta] [--ancho 1280] [--seccion "#process"]
// Deja las diferencias en comparacion/ y sale con código 1 si alguna supera la tolerancia.
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const ANTES = 'http://127.0.0.1:4175';
const DESPUES = 'http://127.0.0.1:4177';
const PAGINAS = ['/', '/custom-software.html', '/system-integration.html', '/ai-automation.html', '/privacy.html',
  '/terms.html', '/cookies.html', '/404.html', '/es/', '/es/software-a-medida.html', '/es/integracion-de-sistemas.html',
  '/es/automatizacion-con-ia.html', '/es/privacidad.html', '/es/terminos.html', '/es/cookies.html'];
const ANCHOS = [375, 768, 1280, 1440];
const TOLERANCIA = 0.005;
// La aurora es WebGL y cambia en cada fotograma: no se compara.
const OCULTAR = '.aurora canvas, [data-aurora] canvas { visibility: hidden !important; }';

const opcion = (nombre) => { const i = process.argv.indexOf(`--${nombre}`); return i > 0 ? process.argv[i + 1] : undefined; };
const paginas = opcion('pagina') ? [opcion('pagina')] : PAGINAS;
const anchos = opcion('ancho') ? [Number(opcion('ancho'))] : ANCHOS;
const seccion = opcion('seccion');

const navegador = await chromium.launch();
const contexto = await navegador.newContext({ reducedMotion: 'reduce', deviceScaleFactor: 1 });

async function capturar(base, ruta, ancho) {
  const pagina = await contexto.newPage();
  await pagina.setViewportSize({ width: ancho, height: 900 });
  await pagina.goto(base + ruta, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.addStyleTag({ content: OCULTAR });
  const imagen = seccion
    ? await pagina.locator(seccion).first().screenshot()
    : await pagina.screenshot({ fullPage: true });
  await pagina.close();
  return PNG.sync.read(imagen);
}

function recortar(png, ancho, alto) {
  const salida = new PNG({ width: ancho, height: alto });
  PNG.bitblt(png, salida, 0, 0, ancho, alto, 0, 0);
  return salida;
}

mkdirSync('comparacion', { recursive: true });
const filas = [];
for (const ruta of paginas) {
  for (const ancho of anchos) {
    const a = await capturar(ANTES, ruta, ancho);
    const b = await capturar(DESPUES, ruta, ancho);
    const w = Math.min(a.width, b.width);
    const h = Math.min(a.height, b.height);
    const diferencia = new PNG({ width: w, height: h });
    const distintos = pixelmatch(recortar(a, w, h).data, recortar(b, w, h).data, diferencia.data, w, h, { threshold: 0.1 });
    const proporcion = distintos / (w * h);
    const nombre = `${ruta.replace(/[/.]+/g, '-').replace(/^-|-$/g, '') || 'inicio'}-${ancho}${seccion ? '-seccion' : ''}`;
    writeFileSync(`comparacion/${nombre}.png`, PNG.sync.write(diferencia));
    const tamano = a.width === b.width && a.height === b.height ? '' : ` tamaño ${a.width}×${a.height} → ${b.width}×${b.height}`;
    filas.push({ nombre, proporcion, tamano, falla: proporcion > TOLERANCIA || tamano !== '' });
  }
}
await navegador.close();

for (const f of filas) console.log(`${f.falla ? 'FALLA' : 'ok   '} ${f.nombre}: ${(f.proporcion * 100).toFixed(2)} %${f.tamano}`);
process.exit(filas.some((f) => f.falla) ? 1 : 0);
```

`comparacion/aceptadas.md`:

```markdown
# Diferencias aceptadas

Cada fila que supere la tolerancia y se dé por buena se apunta aquí: página, ancho, sección y motivo.
```

- [ ] **Paso 4: comprobar que la comparación detecta diferencias**

Con los dos servidores en marcha (`servir:antes` y `servir:despues`, tras `npm run build`), ejecuta `npm run comparar:capturas -- --pagina / --ancho 1280`. Esperado: `FALLA inicio-1280`, porque la página nueva aún es provisional, y una imagen en `comparacion/inicio-1280.png`.

- [ ] **Paso 5: commit**

```bash
git add scripts/servir.mjs scripts/textos.mjs scripts/comparar-capturas.mjs comparacion/aceptadas.md
git commit -m "Herramientas de paridad: servidor, textos y capturas"
```

---

### Tarea 3: Rutas e idiomas (`lib/rutas.ts`)

**Archivos:**

- Crear: `vitest.config.ts`, `lib/rutas.test.ts`.
- Modificar: `lib/rutas.ts`.

- [ ] **Paso 1: configuración de Vitest**

`vitest.config.ts`:

```ts
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  test: { include: ['**/*.test.ts'], exclude: ['node_modules/**', 'out/**', '.next/**', 'dist/**'] },
});
```

- [ ] **Paso 2: prueba que falla**

`lib/rutas.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { alternativas, otroIdioma, PAGINAS, ruta, url } from './rutas';

describe('rutas', () => {
  it('da la ruta publicada de cada página en cada idioma', () => {
    expect(ruta('inicio', 'en')).toBe('/');
    expect(ruta('inicio', 'es')).toBe('/es/');
    expect(ruta('software', 'en')).toBe('/custom-software.html');
    expect(ruta('software', 'es')).toBe('/es/software-a-medida.html');
    expect(ruta('integracion', 'es')).toBe('/es/integracion-de-sistemas.html');
    expect(ruta('automatizacion', 'en')).toBe('/ai-automation.html');
    expect(ruta('privacidad', 'es')).toBe('/es/privacidad.html');
    expect(ruta('terminos', 'en')).toBe('/terms.html');
    expect(ruta('cookies', 'es')).toBe('/es/cookies.html');
  });

  it('cubre las 14 páginas traducidas', () => {
    expect(Object.keys(PAGINAS)).toHaveLength(7);
  });

  it('construye URLs absolutas del dominio', () => {
    expect(url('software', 'es')).toBe('https://tecalmates.com/es/software-a-medida.html');
  });

  it('da las alternativas hreflang con x-default en inglés', () => {
    expect(alternativas('software')).toEqual({
      en: 'https://tecalmates.com/custom-software.html',
      es: 'https://tecalmates.com/es/software-a-medida.html',
      'x-default': 'https://tecalmates.com/custom-software.html',
    });
  });

  it('cambia de idioma', () => {
    expect(otroIdioma('en')).toBe('es');
    expect(otroIdioma('es')).toBe('en');
  });
});
```

- [ ] **Paso 3: comprobar que falla**

Ejecuta `npm test -- lib/rutas.test.ts`. Esperado: FAIL, porque `PAGINAS`, `ruta` y las demás funciones no existen.

- [ ] **Paso 4: implementar**

`lib/rutas.ts`:

```ts
export const IDIOMAS = ['en', 'es'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const WEB = 'https://tecalmates.com';

/** Ruta publicada de cada página. El inglés ocupa la raíz y el español /es/. */
export const PAGINAS = {
  inicio: { en: '/', es: '/es/' },
  software: { en: '/custom-software.html', es: '/es/software-a-medida.html' },
  integracion: { en: '/system-integration.html', es: '/es/integracion-de-sistemas.html' },
  automatizacion: { en: '/ai-automation.html', es: '/es/automatizacion-con-ia.html' },
  privacidad: { en: '/privacy.html', es: '/es/privacidad.html' },
  terminos: { en: '/terms.html', es: '/es/terminos.html' },
  cookies: { en: '/cookies.html', es: '/es/cookies.html' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type Pagina = keyof typeof PAGINAS;

export function ruta(pagina: Pagina, idioma: Idioma): string {
  return PAGINAS[pagina][idioma];
}

export function url(pagina: Pagina, idioma: Idioma): string {
  return WEB + ruta(pagina, idioma);
}

export function otroIdioma(idioma: Idioma): Idioma {
  return idioma === 'en' ? 'es' : 'en';
}

export function alternativas(pagina: Pagina): Record<Idioma | 'x-default', string> {
  return { en: url(pagina, 'en'), es: url(pagina, 'es'), 'x-default': url(pagina, 'en') };
}

/** Textos con los dos idiomas. Obliga a que inglés y español tengan la misma forma. */
export type Bilingue<T> = Record<Idioma, T>;
```

- [ ] **Paso 5: comprobar que pasa**

Ejecuta `npm test -- lib/rutas.test.ts`. Esperado: PASS (5 pruebas).

- [ ] **Paso 6: commit**

```bash
git add vitest.config.ts lib/rutas.ts lib/rutas.test.ts
git commit -m "Rutas e idiomas con pruebas"
```

---

### Tarea 4: Tokens de marca, tipografías y base de Tailwind

**Archivos:**

- Crear: `lib/fuentes.ts` y `lib/tipografias/` (copiar `dist/tipografias/Manrope.woff2`, `dist/tipografias/IBMPlexMono-Medium.woff2` y los dos `*-OFL.txt`).
- Crear: `public/assets/` (copia de `dist/assets/` sin `almates.css`).
- Modificar: `app/globals.css`, `components/documento.tsx`.

- [ ] **Paso 1: copiar los recursos**

```bash
mkdir -p lib/tipografias public
cp dist/tipografias/* lib/tipografias/
cp -r dist/assets public/assets
rm public/assets/almates.css
```

- [ ] **Paso 2: fuentes**

`lib/fuentes.ts`:

```ts
import localFont from 'next/font/local';

export const manrope = localFont({
  src: './tipografias/Manrope.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--fuente-manrope',
});

export const plexMono = localFont({
  src: './tipografias/IBMPlexMono-Medium.woff2',
  weight: '500',
  style: 'normal',
  display: 'swap',
  variable: '--fuente-mono',
});
```

- [ ] **Paso 3: tokens y base**

`app/globals.css` completo. Los valores salen de `dist/assets/almates.css` y del `:root` de `dist/styles.css`:

```css
@import "tailwindcss";
@source not "../dist";
@source not "../paginas";
@source not "../docs";
@source not "../design";

@theme {
  --color-marino: #0b1d39;
  --color-cobalto: #174edd;
  --color-cielo: #8ebeff;
  --color-pizarra: #465b73;
  --color-nube: #f1f5fa;
  --color-linea: #d3dde9;
  --color-suave: #d3def0;
  --color-verde: #0a6b52;
  --color-ambar: #c86f06;
  --color-ambar-claro: #fff1d9;

  --font-sans: var(--fuente-manrope), Arial, sans-serif;
  --font-mono: var(--fuente-mono), Consolas, monospace;

  --radius-marca: 0.5rem;
  --ease-salida: cubic-bezier(0.16, 1, 0.3, 1);
}

@layer base {
  :root {
    --line-dark: rgba(174, 200, 255, 0.2);
    --bar: 4.5rem;
    --gutter: clamp(1.35rem, 5.5vw, 6rem);
    --band: clamp(4.5rem, 8.5vw, 8.5rem);
    --at-h1: 700 4rem/4.375rem var(--font-sans);
    --at-h2: 700 2.5rem/3rem var(--font-sans);
    --at-h3: 600 1.5rem/2rem var(--font-sans);
    --at-body: 400 1.125rem/1.75rem var(--font-sans);
    --at-button: 700 1rem/1.5rem var(--font-sans);
    --at-label: 500 0.8125rem/1.125rem var(--font-mono);
    scroll-behavior: smooth;
    scroll-padding-top: var(--bar);
  }
  @media (max-width: 47.99rem) {
    :root {
      --at-h1: 700 2.5rem/2.875rem var(--font-sans);
      --at-h2: 700 2rem/2.375rem var(--font-sans);
      --at-h3: 600 1.375rem/1.875rem var(--font-sans);
      --at-body: 400 1rem/1.625rem var(--font-sans);
      --at-label: 500 0.75rem/1rem var(--font-mono);
    }
  }
  [hidden] { display: none !important; }
  ul, ol { padding: 0; list-style: none; }
}

@utility texto-h1 { font: var(--at-h1); letter-spacing: -0.04em; }
@utility texto-h2 { font: var(--at-h2); letter-spacing: -0.04em; }
@utility texto-h3 { font: var(--at-h3); }
@utility texto-cuerpo { font: var(--at-body); }
@utility texto-etiqueta { font: var(--at-label); text-transform: uppercase; }
```

Añade a `@layer base` el resto del reset y de los estilos de `body`, `a`, `img`, `.frame`, foco y selección que hay entre el `:root` y la primera sección de `dist/styles.css`. Léelo con `sed -n '1,140p' dist/styles.css`. `.frame` pasa a un `@utility frame` con el mismo contenido. Tailwind trae su propio reset (preflight), así que **no** copies las reglas que ya hace, como `box-sizing` o los márgenes a cero. Copia solo lo que se aparte de él.

- [ ] **Paso 4: documento con fuentes**

`components/documento.tsx`:

```tsx
import type { ReactNode } from 'react';
import { manrope, plexMono } from '@/lib/fuentes';
import type { Idioma } from '@/lib/rutas';
import '@/app/globals.css';

export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={idioma} className={`${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans text-marino">{children}</body>
    </html>
  );
}
```

Comprueba que el color y la fuente de `body` coinciden con los de `dist/styles.css`. Si no, usa los de ese archivo.

- [ ] **Paso 5: botón e icono**

`components/ui/boton.tsx`, con los estilos de `.at-button` de `dist/assets/almates.css`:

```tsx
import type { ComponentProps } from 'react';

const BASE =
  'inline-flex items-center justify-center gap-3 rounded-[0.375rem] border-0 bg-cobalto px-5 py-3.5 ' +
  '[font:var(--at-button)] text-white no-underline cursor-pointer hover:bg-marino active:bg-marino ' +
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cobalto';
const OSCURO = 'hover:bg-white hover:text-marino active:bg-white active:text-marino focus-visible:outline-cielo';

export function Boton({ oscuro = false, className = '', ...props }: ComponentProps<'a'> & { oscuro?: boolean }) {
  return <a className={`${BASE} ${oscuro ? OSCURO : ''} ${className}`} {...props} />;
}
```

`components/ui/icono.tsx`:

```tsx
export function Icono({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg className={`i ${className}`} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
```

Mantiene la clase `i` porque el tamaño de los iconos sale de `.i` en `dist/styles.css`. Copia esa regla a `@layer components` en `globals.css`.

- [ ] **Paso 6: sprite de símbolos**

Crea `components/sprite.tsx` con el bloque `<svg width="0" height="0" class="sprite">…</svg>` de `paginas/portada.html`. Sácalo con `grep -n 'class="sprite"' paginas/portada.html` y lee hasta su `</svg>`. Conviértelo a JSX: `class` → `className`, `stroke-width` → `strokeWidth`, `fill-rule` → `fillRule`, etc.

```tsx
export function Sprite() {
  return (
    <svg width="0" height="0" className="sprite" aria-hidden="true">
      {/* símbolos copiados de paginas/portada.html, convertidos a JSX */}
    </svg>
  );
}
```

Delegable a Codex: «convierte este bloque SVG a JSX válido sin cambiar ningún valor». Revisa el resultado con `npm run typecheck`.

- [ ] **Paso 7: comprobar y hacer commit**

```bash
npm run typecheck && npm run build && npm run comprobar:export
git add lib/fuentes.ts lib/tipografias public app/globals.css components
git commit -m "Tokens de marca, tipografías, botón, icono y sprite"
```

Esperado: los tres comandos sin errores.

---

### Tarea 5: Datos legales y analítica

**Archivos:**

- Crear: `lib/legal.ts`, `lib/legal.test.ts`, `lib/analitica.ts`.

- [ ] **Paso 1: prueba que falla**

`lib/legal.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { DATOS_LEGALES, faltan, legalesCompletos } from './legal';

const completos = {
  ...DATOS_LEGALES,
  titular: 'Almates LLC',
  identificacion: '12-3456789',
  domicilio: 'Calle 1, Ciudad',
  ley: { es: 'las leyes de Florida', en: 'the laws of Florida' },
};

describe('datos legales', () => {
  it('lista los obligatorios que faltan, en orden', () => {
    expect(faltan(DATOS_LEGALES)).toEqual(['titular', 'identificacion', 'domicilio', 'ley']);
  });

  it('no falta nada cuando están todos', () => {
    expect(faltan(completos)).toEqual([]);
    expect(legalesCompletos(completos)).toBe(true);
  });

  it('la ley cuenta como pendiente si falta en uno de los dos idiomas', () => {
    expect(faltan({ ...completos, ley: { es: 'las leyes de Florida', en: '' } })).toEqual(['ley']);
  });
});
```

- [ ] **Paso 2: comprobar que falla**

Ejecuta `npm test -- lib/legal.test.ts`. Esperado: FAIL, porque `./legal` no existe.

- [ ] **Paso 3: implementar**

`lib/legal.ts`. Los valores salen de `DATOS` en `paginas/generar.py`:

```ts
/** Datos que aparecen en las páginas legales. Lo que esté vacío sale como «Pendiente» y esa página no se indexa. */
export const DATOS_LEGALES = {
  titular: '',            // Nombre legal de la empresa o de la persona responsable
  identificacion: '',     // Número fiscal o de registro
  domicilio: '',          // Dirección completa
  ley: { es: '', en: '' }, // «las leyes de México» / «the laws of Mexico»
  correo: 'almatech@tecalmates.com',
  conservacion: { es: '12 meses', en: '12 months' },
  plazo: { es: '10 días hábiles', en: '10 business days' },
  fecha: '2026-12-20',    // Fecha de la versión. Cámbiala cuando cambie un texto legal
};

export type DatosLegales = typeof DATOS_LEGALES;

const OBLIGATORIOS = ['titular', 'identificacion', 'domicilio', 'ley'] as const;

export function faltan(datos: DatosLegales = DATOS_LEGALES): string[] {
  return OBLIGATORIOS.filter((clave) => {
    const valor = datos[clave];
    return typeof valor === 'string' ? valor.trim() === '' : !valor.es.trim() || !valor.en.trim();
  });
}

export function legalesCompletos(datos: DatosLegales = DATOS_LEGALES): boolean {
  return faltan(datos).length === 0;
}
```

`lib/analitica.ts`, con los valores de `ANALITICA_ID` y `ETIQUETA` en `paginas/generar.py`:

```ts
/** Analítica sin cookies (Umami Cloud). Vacío = no se carga nada y los textos legales dicen que no se miden visitas. */
export const ANALITICA_ID = '';
export const MIDE = ANALITICA_ID !== '';
```

- [ ] **Paso 4: comprobar que pasa y hacer commit**

```bash
npm test -- lib/legal.test.ts
git add lib/legal.ts lib/legal.test.ts lib/analitica.ts
git commit -m "Datos legales y analítica"
```

Esperado: PASS (3 pruebas).

---

### Tarea 6: Metadatos, JSON-LD, sitemap, robots y paridad de SEO

**Archivos:**

- Crear: `scripts/comparar-seo.mjs`, `lib/metadatos.ts`, `lib/metadatos.test.ts`, `components/datos-estructurados.tsx`.
- Modificar: `app/sitemap.ts`, `components/documento.tsx`, `scripts/despues-del-build.mjs`.

- [ ] **Paso 1: comparador de SEO (es la prueba de esta tarea)**

`scripts/comparar-seo.mjs`:

```js
// Compara cabeceras SEO, JSON-LD, sitemap y robots entre la web estática (4175) y la de Next (4177).
// Uso: node scripts/comparar-seo.mjs. Sale con código 1 si falta o cambia algo; lo que sobra es solo aviso.
const ANTES = 'http://127.0.0.1:4175';
const DESPUES = 'http://127.0.0.1:4177';
const PAGINAS = ['/', '/custom-software.html', '/system-integration.html', '/ai-automation.html', '/privacy.html',
  '/terms.html', '/cookies.html', '/404.html', '/es/', '/es/software-a-medida.html', '/es/integracion-de-sistemas.html',
  '/es/automatizacion-con-ia.html', '/es/privacidad.html', '/es/terminos.html', '/es/cookies.html'];
const IGNORAR = new Set(['name:viewport']);

const ENTIDADES = { '&amp;': '&', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&lt;': '<', '&gt;': '>' };
const decodificar = (s) => s.replace(/&(amp|quot|#x27|#39|lt|gt);/g, (m) => ENTIDADES[m]);
const atributos = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decodificar(m[2])]));
const ordenar = (v) => Array.isArray(v) ? v.map(ordenar)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenar(v[k])])) : v;

function etiquetas(html) {
  const mapa = new Map();
  const poner = (clave, valor) => mapa.set(clave, [...(mapa.get(clave) ?? []), valor].sort());
  poner('title', decodificar(html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim() ?? ''));
  for (const [, s] of html.matchAll(/<meta\s+([^>]*?)\/?>/g)) {
    const a = atributos(s);
    const clave = a.name ? `name:${a.name}` : a.property ? `property:${a.property}` : null;
    if (clave && a.content !== undefined && !IGNORAR.has(clave)) poner(clave, a.content);
  }
  for (const [, s] of html.matchAll(/<link\s+([^>]*?)\/?>/g)) {
    const a = atributos(s);
    if (a.rel === 'canonical') poner('canonical', a.href);
    if (a.rel === 'alternate' && a.hreflang) poner(`alternate:${a.hreflang}`, a.href);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    poner('ld+json', JSON.stringify(ordenar(JSON.parse(json))));
  }
  return mapa;
}

const leer = async (base, ruta) => (await fetch(base + ruta)).text();
const errores = [];
const avisos = [];

for (const ruta of PAGINAS) {
  const [a, b] = await Promise.all([leer(ANTES, ruta), leer(DESPUES, ruta)]).then((h) => h.map(etiquetas));
  for (const [clave, valores] of a) {
    const nuevos = b.get(clave);
    if (!nuevos) errores.push(`${ruta}: falta ${clave} = ${valores.join(' | ')}`);
    else if (JSON.stringify(nuevos) !== JSON.stringify(valores)) {
      errores.push(`${ruta}: ${clave}\n    antes:   ${valores.join(' | ')}\n    después: ${nuevos.join(' | ')}`);
    }
  }
  for (const [clave, valores] of b) if (!a.has(clave)) avisos.push(`${ruta}: sobra ${clave} = ${valores.join(' | ')}`);
}

const entradas = (xml) => new Set([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, u]) => {
  const loc = u.match(/<loc>(.*?)<\/loc>/)[1];
  const alternas = [...u.matchAll(/<xhtml:link\s+([^>]*?)\/?>/g)].map(([, s]) => atributos(s)).map((x) => `${x.hreflang}=${x.href}`);
  return [`${loc}`, ...alternas.map((x) => `${loc} ${x}`)];
}));
const [mapaA, mapaB] = await Promise.all([leer(ANTES, '/sitemap.xml'), leer(DESPUES, '/sitemap.xml')]).then((x) => x.map(entradas));
for (const e of mapaA) if (!mapaB.has(e)) errores.push(`sitemap: falta ${e}`);
for (const e of mapaB) if (!mapaA.has(e)) errores.push(`sitemap: sobra ${e}`);

const robots = (t) => t.toLowerCase().split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
const [robotsA, robotsB] = await Promise.all([leer(ANTES, '/robots.txt'), leer(DESPUES, '/robots.txt')]);
if (robots(robotsA) !== robots(robotsB)) errores.push(`robots.txt distinto:\n${robotsA}\n---\n${robotsB}`);

for (const a of avisos) console.log(`aviso  ${a}`);
for (const e of errores) console.log(`ERROR  ${e}`);
console.log(errores.length ? `${errores.length} diferencias de SEO.` : 'SEO idéntico.');
process.exit(errores.length ? 1 : 0);
```

- [ ] **Paso 2: comprobar que falla**

Con `npm run build` hecho y los dos servidores en marcha, ejecuta `npm run comparar:seo`. Esperado: código 1 y errores del tipo `/: falta property:og:title`.

- [ ] **Paso 3: prueba unitaria de los metadatos**

`lib/metadatos.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { metadatos } from './metadatos';

const base = { titulo: 'T | Almates', descripcion: 'D', ogTitulo: 'OG', ogDescripcion: 'OGD' };

describe('metadatos', () => {
  it('una página indexable lleva canonical y hreflang absolutos', () => {
    const m = metadatos({ ...base, pagina: 'software', idioma: 'es' });
    expect(m.alternates?.canonical).toBe('https://tecalmates.com/es/software-a-medida.html');
    expect(m.alternates?.languages).toEqual({
      en: 'https://tecalmates.com/custom-software.html',
      es: 'https://tecalmates.com/es/software-a-medida.html',
      'x-default': 'https://tecalmates.com/custom-software.html',
    });
    expect(m.robots).toBeUndefined();
  });

  it('una página no indexable lleva noindex y ni canonical ni hreflang', () => {
    const m = metadatos({ ...base, pagina: 'privacidad', idioma: 'en', indexable: false });
    expect(m.robots).toEqual({ index: false });
    expect(m.alternates).toBeUndefined();
  });

  it('la tarjeta social española es la de español', () => {
    const m = metadatos({ ...base, pagina: 'inicio', idioma: 'es' });
    expect(JSON.stringify(m.openGraph)).toContain('/assets/tarjeta-social-es.png');
    expect(JSON.stringify(m.openGraph)).toContain('es_LA');
  });
});
```

- [ ] **Paso 4: implementar `lib/metadatos.ts`**

```ts
import type { Metadata } from 'next';
import { alternativas, type Idioma, type Pagina, url, WEB } from './rutas';

interface Opciones {
  pagina: Pagina;
  idioma: Idioma;
  titulo: string;
  descripcion: string;
  ogTitulo: string;
  ogDescripcion: string;
  ogAlt?: string;
  indexable?: boolean;
}

export function metadatos({ pagina, idioma, titulo, descripcion, ogTitulo, ogDescripcion, ogAlt, indexable = true }: Opciones): Metadata {
  const imagen = idioma === 'es' ? '/assets/tarjeta-social-es.png' : '/assets/tarjeta-social.png';
  return {
    metadataBase: new URL(WEB),
    title: { absolute: titulo },
    description: descripcion,
    ...(indexable
      ? { alternates: { canonical: url(pagina, idioma), languages: alternativas(pagina) } }
      : { robots: { index: false } }),
    openGraph: {
      type: 'website',
      siteName: 'Almates',
      locale: idioma === 'en' ? 'en_US' : 'es_LA',
      alternateLocale: idioma === 'en' ? 'es_LA' : 'en_US',
      title: ogTitulo,
      description: ogDescripcion,
      url: url(pagina, idioma),
      images: [{ url: imagen, width: 1200, height: 630, ...(ogAlt && { alt: ogAlt }) }],
    },
    twitter: { card: 'summary_large_image' },
    icons: {
      icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }, { url: '/assets/favicon.ico', sizes: 'any' }],
      apple: '/assets/icono-180.png',
    },
  };
}
```

`robots: { index: false }` tiene que dar exactamente `<meta name="robots" content="noindex">`. Comprueba en `out/privacy.html` lo que genera Next. Si da `noindex, follow`, prueba `robots: 'noindex'` (cadena). Ajusta la prueba del paso 3 a la forma que dé la salida correcta.

Ejecuta `npm test -- lib/metadatos.test.ts`. Esperado: PASS.

- [ ] **Paso 5: JSON-LD**

`components/datos-estructurados.tsx`:

```tsx
export function DatosEstructurados({ datos }: { datos: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />;
}
```

El contenido de cada JSON-LD sale del de la web publicada. Míralo en `dist/index.html` y `dist/custom-software.html` con `grep -o '<script type="application/ld+json">.*</script>'`. Cada página lo construye en su tarea con los textos de su archivo de contenido.

- [ ] **Paso 6: sitemap definitivo**

`app/sitemap.ts`:

```ts
import type { MetadataRoute } from 'next';
import { DATOS_LEGALES, legalesCompletos } from '@/lib/legal';
import { alternativas, IDIOMAS, type Pagina, url } from '@/lib/rutas';

export const dynamic = 'force-static';

const INDEXABLES: Pagina[] = ['inicio', 'software', 'integracion', 'automatizacion'];
const LEGALES: Pagina[] = ['privacidad', 'cookies', 'terminos'];

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = legalesCompletos() ? [...INDEXABLES, ...LEGALES] : INDEXABLES;
  return paginas.flatMap((pagina) =>
    IDIOMAS.map((idioma) => ({
      url: url(pagina, idioma),
      lastModified: DATOS_LEGALES.fecha,
      alternates: { languages: alternativas(pagina) },
    })),
  );
}
```

- [ ] **Paso 7: avisos al terminar el build**

Sustituye `scripts/despues-del-build.mjs` por:

```js
// Next exporta /es como out/es.html. La web publica /es/ como carpeta con index.html.
import { existsSync, renameSync } from 'node:fs';
import { MIDE } from '../lib/analitica.ts';
import { faltan } from '../lib/legal.ts';

if (existsSync('out/es.html')) renameSync('out/es.html', 'out/es/index.html');
if (existsSync('out/es.txt')) renameSync('out/es.txt', 'out/es/index.txt');

console.log(MIDE ? 'Analítica activa.' : 'Analítica apagada.');
const pendientes = faltan();
console.log(pendientes.length ? `FALTA ANTES DE PUBLICAR: ${pendientes.join(', ')}` : 'Datos legales completos.');
```

Esperado al ejecutar `npm run build`: termina con `Analítica apagada.` y `FALTA ANTES DE PUBLICAR: titular, identificacion, domicilio, ley`.

- [ ] **Paso 8: analítica en el documento**

Añade a `components/documento.tsx`, dentro de `<head>` y después del script de la clase `js`:

```tsx
{MIDE && (
  <script
    defer
    src="https://cloud.umami.is/script.js"
    data-website-id={ANALITICA_ID}
    data-domains="tecalmates.com,www.tecalmates.com"
    data-do-not-track="true"
    data-exclude-search="true"
  />
)}
```

Con `import { ANALITICA_ID, MIDE } from '@/lib/analitica';` al principio del archivo.

- [ ] **Paso 9: commit**

```bash
git add scripts/comparar-seo.mjs scripts/despues-del-build.mjs lib/metadatos.ts lib/metadatos.test.ts components/datos-estructurados.tsx components/documento.tsx app/sitemap.ts
git commit -m "Metadatos, JSON-LD, sitemap y comparación de SEO"
```

`comparar:seo` seguirá fallando hasta que cada página tenga sus metadatos. Cada tarea de página lo deja en verde para sus rutas.

---

### Plantilla común de las Tareas 7 a 20 (componentes)

Cada tarea de componente sigue estos pasos. Las tareas solo dicen la fuente, los archivos, el comportamiento que hay que conservar y el comando de comprobación.

1. **Sacar los textos:** con `servir:antes` en marcha, ejecuta `npm run textos -- "<selector>" <ruta-es> > comparacion/textos-<sección>.json`.
2. **Escribir el contenido:** crea `content/<sección>.ts` con un tipo que nombre cada texto y un `export const <sección>: Bilingue<Tipo>`. Ejemplo real del hero:

   ```ts
   import type { Bilingue } from '@/lib/rutas';

   export interface HeroTextos {
     titulo: { linea1: string; linea2: string; resalte: string };
     lead: string;
     cta: string;
     demo: string;
   }

   export const hero: Bilingue<HeroTextos> = {
     es: {
       titulo: { linea1: 'Un solo equipo,', linea2: 'de la interfaz', resalte: 'a los datos.' },
       lead: 'Creamos aplicaciones a medida, conectamos tus sistemas e integramos IA para que tu equipo deje de copiar datos a mano.',
       cta: 'Cuéntanos tu proyecto',
       demo: 'Probar la demo',
     },
     en: {
       titulo: { linea1: 'One team,', linea2: 'from interface', resalte: 'to data.' },
       lead: 'We build custom applications, connect your systems and integrate AI so your team can stop copying data by hand.',
       cta: 'Tell us about your project',
       demo: 'Try the demo',
     },
   };
   ```

   Los valores en inglés de `cta` y `demo` de este ejemplo se confirman con el JSON del paso 1.
3. **Escribir el componente** siguiendo las Reglas de conversión. Recibe `idioma` o directamente `textos` por props.
4. **Montarlo** en las páginas de los dos idiomas.
5. **Compilar y comparar:**

   ```bash
   npm run build && npm run comparar:capturas -- --pagina / --seccion "<selector>"
   npm run comparar:capturas -- --pagina /es/ --seccion "<selector>"
   ```

   Esperado: todas las filas `ok` o anotadas en `comparacion/aceptadas.md`.
6. **Comprobar:** `npm run typecheck && npm run lint && npm test` sin errores.
7. **Commit** con el mensaje que indique la tarea.

---

### Tarea 7: Menú, selector de idioma y pie

**Fuente:**

- `menu()` y `pie()` en `paginas/generar.py` (líneas 249-337), con el hueco `{{menu}}` y `{{pie}}` de la portada.
- `selector()` en `paginas/idiomas.py`.
- Estilos: `.mast*`, `.nav*`, `.menu-button`, `.brand`, `.foot*`, `.nav-idioma` y `.foot-idioma` en `dist/styles.css`.
- Comportamiento: `dist/menu.js`.

**Archivos:**

- Crear: `content/menu.ts`, `content/pie.ts`, `components/menu/menu.tsx` (servidor), `components/menu/menu-cliente.tsx` (cliente: abrir y cerrar, desplegable de servicios, sombra al hacer scroll, lo que haga `menu.js`), `components/menu/selector-idioma.tsx`, `components/pie.tsx`.

**Conservar:**

- En la portada, los enlaces del menú son anclas (`#services`…). En las demás páginas apuntan a `ruta('inicio', idioma) + '#services'`.
- **Selector de idioma:** enlaza a `ruta(pagina, otroIdioma(idioma))`, con `hreflang` y `lang` del otro idioma y el SVG del globo de `selector()`. Lleva la clase `nav-idioma` en el menú y `foot-idioma` en el pie. En la 404 enlaza a `/es/`.
- El pie lleva los enlaces legales con `ruta('privacidad', idioma)` y el resto.

**Montaje:** `Menu` y `Pie` reciben `idioma` y `pagina: Pagina | 'perdida'`.

**Comparar:** con `--seccion "header"` y `--seccion "footer"` en `/`, `/es/`, `/custom-software.html` y `/es/privacidad.html`. Si el elemento tiene otra etiqueta, usa el selector que dé `grep -n "<header\|<footer" dist/index.html`. Prueba también 375 px con el menú cerrado.

**Commit:** `Menú, selector de idioma y pie`

---

### Tarea 8: Aurora (WebGL)

**Fuente:** `dist/aurora.js` (178 líneas) y la regla `.aurora` de `dist/styles.css` y `dist/portada.css`.

**Archivos:** crear `components/aurora.tsx` con `'use client'`.

```tsx
'use client';

import { useEffect, useRef } from 'react';

/** Aurora de hilos de luz con WebGL. Decorativa: la usan el hero, contacto y las páginas de servicio. */
export function Aurora({ className = '' }: { className?: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = lienzo.current;
    if (!canvas) return;
    // Cuerpo de dist/aurora.js trasladado aquí. Lo que allí buscaba con $('.aurora canvas')
    // es `canvas`. Todo lo que arranque (requestAnimationFrame, observers, listeners)
    // se para en la función de limpieza de abajo.
    return () => {
      /* cancelAnimationFrame, disconnect y removeEventListener de lo creado arriba */
    };
  }, []);
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <canvas ref={lienzo} />
    </div>
  );
}
```

**Conservar:** el mismo shader, colores, velocidad y respuesta a movimiento reducido que `aurora.js`, y la pausa fuera de pantalla si la tiene. Si `aurora.js` busca varias auroras en la página, ahora cada componente gestiona la suya.

**Comprobar:** la comparación de capturas oculta el canvas. Aquí se comprueba a ojo: `npm run build`, `npm run servir:despues` y abrir `/` en el navegador integrado. Esperado: la aurora se mueve igual que en `http://127.0.0.1:4175/` y no hay errores en la consola.

**Commit:** `Aurora como componente de cliente`

---

### Tarea 9: Hero y sistema por capas

**Fuente:**

- `paginas/portada.html` líneas 183-267.
- Estilos: `.hero*`, `.capas*`, `.capa*`, `.tabla` y `.hilos` en `dist/portada.css` y `dist/styles.css`.
- Comportamiento: `dist/portada.js` (94 líneas, capas e hilos).

**Archivos:**

- Crear: `content/hero.ts` (ejemplo completo en la plantilla, más los textos de las capas: Clientes, Citas…).
- Crear: `components/portada/hero.tsx` (servidor) y `components/portada/capas.tsx` (cliente si `portada.js` anima los hilos `data-hilos`; si no, servidor).

**Conservar:**

- `id="home"`, `aria-labelledby="titular"`, el enlace de demo con `hidden` y las capas con `aria-hidden` e `inert`.
- La variable `--n` de cada capa va como `style={{ '--n': -1 } as React.CSSProperties}`.

**Montar:** `<Aurora />` dentro del hero.

**Comparar:** con `--seccion "#home"`.

**Commit:** `Hero y sistema por capas`

---

### Tarea 10: Demo y recorrido

**Fuente:**

- `paginas/portada.html` líneas 270-321 (la sección empieza con `hidden`).
- Estilos: `dist/demo.css` (898 líneas).
- Comportamiento: `dist/demo.js` (371 líneas) y `dist/recorrido.js` (453 líneas).
- Textos de los scripts: los `t('…')` de los dos archivos, con su traducción en `dist/en.js`.

**Archivos:**

- Crear: `content/demo.ts`, con los textos de la sección y los de los scripts.
- Crear: `components/portada/demo.tsx` (servidor: el marco), `components/portada/demo-cliente.tsx` (estado de la demo) y `components/portada/recorrido.tsx` (cliente).

**Conservar:**

- Qué muestra la sección y cuándo deja de estar `hidden`, y el enlace «Probar la demo» del hero.
- Cada paso del recorrido y su temporización, y el respeto a movimiento reducido.
- Las utilidades `$`, `$$` y `reduceMotion` de `demo.js` desaparecen: se usan refs y `useReducedMotion` de `motion/react`.

**Comparar:**

- Con `--seccion "#demo"` (si sigue `hidden`, la captura falla: compara el estado visible tras activarla).
- Además, prueba a mano en el navegador integrado un recorrido completo en las dos versiones.

**Commit:** `Demo y recorrido en React`

---

### Tarea 11: Pantallas de los sistemas (`sistemas.html`)

**Fuente:** `paginas/sistemas.html` (136 líneas). Cada `<article id="…">` es un caso con `h3`, `p`, el plano (`.caso-plano…`), `.caso-flujo`, `.caso-claves` y la lista de tecnologías. La función `caso()` de `generar.py` explica cómo se trocea.

**Archivos:**

- Crear: `content/sistemas.ts`, con `Bilingue<Record<IdCaso, { titulo; resumen; flujo: string[]; claves: { termino; definicion }[]; tecnologias: string[] }>>`.
- Crear: `components/sistemas/<id>.tsx`, un componente por plano con la pantalla en JSX, más `components/sistemas/index.tsx`, que exporta `PLANOS: Record<IdCaso, (p: { idioma: Idioma }) => JSX.Element>`.

**Delegable a Codex:** «convierte cada plano de `paginas/sistemas.html` a un componente JSX con los textos sacados a `content/sistemas.ts` en los dos idiomas (usa `npm run textos` sobre las páginas de servicio para el inglés), sin cambiar estructura ni clases». Revisa el diff entero.

**Estilos:** los planos tienen mucho CSS en `dist/servicio.css` y `dist/portada.css` (`.sistema-pantalla`, `.caso-*`). Por su tamaño, sus reglas pueden ir a `@layer components`, en un bloque con el comentario `/* Pantallas de sistemas */`, en lugar de a clases de Tailwind. Es una excepción aceptada a la regla 3, porque los planos son dibujos de interfaz, no maquetación de la web.

**Comparar:** se hace en las Tareas 12 y 18, que los usan.

**Commit:** `Pantallas de los sistemas como componentes`

---

### Tarea 12: Servicios, usos y proyectos (portada)

**Fuente:**

- `paginas/portada.html`: líneas 324-446 (`#services`), 449-497 (`#use-cases`) y 500-506 (`#projects`, con el hueco `{{tarjetas}}`).
- `tarjetas()` en `generar.py` y los campos `tipo`, `enlace`, `tarjeta` y `pantalla` de `SERVICIOS` en `paginas/servicios.py`.
- Estilos: `.servicios*`, `.usos*`, `.proyectos*`, `.sistemas` y `.sistema*`.

**Archivos:**

- Crear: `content/servicios-portada.ts`, `content/usos.ts`, `content/proyectos.ts`.
- Crear: `components/portada/servicios.tsx`, `components/portada/usos.tsx`, `components/portada/proyectos.tsx`.

**Conservar:** cada tarjeta de proyecto enlaza a `ruta(<página del servicio>, idioma)` y muestra `PLANOS[pantalla]` dentro de `.sistema-pantalla` con `aria-hidden`.

**Comparar:** con `--seccion "#services"`, `"#use-cases"` y `"#projects"`.

**Commit:** `Servicios, usos y proyectos de la portada`

---

### Tarea 13: Tecnologías

**Fuente:** `paginas/portada.html` líneas 509-550, los iconos de `public/assets/tecnologias/` y los estilos `.tecnologias*`.

**Archivos:** crear `content/tecnologias.ts` y `components/portada/tecnologias.tsx`.

**Conservar:** los `alt` de los logos (traducibles) y el `LICENCIAS.txt`, que se queda en `public/assets/tecnologias/`.

**Comparar:** con `--seccion "#technologies"`.

**Commit:** `Sección de tecnologías`

---

### Tarea 14: Motor de las escenas de Proceso (`lib/guion.ts`)

Es la lógica de `escena()` en `dist/proceso.js` (líneas 30-60) y de sus atajos (líneas 62-80), separada del DOM para poder probarla.

**Archivos:** crear `lib/guion.ts` y `lib/guion.test.ts`.

- [ ] **Paso 1: prueba que falla**

`lib/guion.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { brotar, fotogramas, recorrer, SALIDA, SUAVE, tocar, ver } from './guion';

describe('fotogramas', () => {
  it('mantiene el valor entre cambios y normaliza los tiempos a la duración', () => {
    expect(fotogramas([0, [1, 2, 1, 'linear'], [3, 4, 0]], 10)).toEqual({
      valores: [0, 0, 1, 1, 0, 0],
      tiempos: [0, 0.1, 0.2, 0.3, 0.4, 1],
      curvas: ['linear', 'linear', 'linear', SUAVE, 'linear'],
    });
  });

  it('una pista sin cambios se queda quieta todo el bucle', () => {
    expect(fotogramas([0.6], 12)).toEqual({ valores: [0.6, 0.6], tiempos: [0, 1], curvas: ['linear'] });
  });
});

describe('atajos', () => {
  it('ver aparece y desaparece en t segundos', () => {
    expect(ver(2, 5)).toEqual([0, [2, 2.25, 1, 'linear'], [5, 5.25, 0, 'linear']]);
  });

  it('brotar crece con rebote y vuelve a 0.6', () => {
    const b = brotar(1, 3);
    expect(b.opacity).toEqual(ver(1, 3));
    expect(b.scale[0]).toBe(0.6);
  });

  it('recorrer anima el trazo de 0 a -100', () => {
    expect(recorrer(5).strokeDashoffset[1]).toEqual([5, 5.9, -100, SUAVE]);
  });

  it('tocar usa la curva de salida', () => {
    expect(tocar(8.8).scale[1]).toEqual([8.8, 9.3, 1.2, SALIDA]);
  });
});
```

- [ ] **Paso 2: comprobar que falla**

Ejecuta `npm test -- lib/guion.test.ts`. Esperado: FAIL, porque `./guion` no existe.

- [ ] **Paso 3: implementar**

`lib/guion.ts`:

```ts
export type Curva = 'linear' | readonly [number, number, number, number];
export type Valor = number | string;
/** Un cambio: entre `desde` y `hasta` (segundos) el valor pasa a `valor`. */
export type Cambio = readonly [desde: number, hasta: number, valor: Valor, curva?: Curva];
/** Valor inicial seguido de sus cambios. Entre cambio y cambio el valor se mantiene. */
export type Pista = readonly [Valor, ...Cambio[]];
export type Pistas = Record<string, Pista>;

export const SALIDA = [0.16, 1, 0.3, 1] as const;
export const SUAVE = [0.65, 0, 0.35, 1] as const;
export const REBOTE = [0.34, 1.5, 0.64, 1] as const;

export interface Fotogramas {
  valores: Valor[];
  tiempos: number[];
  curvas: Curva[];
}

export function fotogramas([inicio, ...cambios]: Pista, dura: number): Fotogramas {
  const valores: Valor[] = [inicio];
  const tiempos = [0];
  const curvas: Curva[] = [];
  let valor = inicio;
  for (const [desde, hasta, nuevo, curva = SUAVE] of cambios) {
    valores.push(valor, nuevo);
    tiempos.push(desde / dura, hasta / dura);
    curvas.push('linear', curva);
    valor = nuevo;
  }
  valores.push(valor);
  tiempos.push(1);
  curvas.push('linear');
  return { valores, tiempos, curvas };
}

export const ver = (desde: number, hasta: number, t = 0.25): Pista =>
  [0, [desde, desde + t, 1, 'linear'], [hasta, hasta + t, 0, 'linear']];

export const brotar = (desde: number, hasta: number) => ({
  opacity: ver(desde, hasta),
  scale: [0.6, [desde, desde + 0.5, 1, REBOTE], [hasta + 0.25, hasta + 0.26, 0.6]] as Pista,
});

export const recorrer = (desde: number, t = 0.9) => ({
  opacity: [0, [desde, desde + 0.01, 1], [desde + t, desde + t + 0.12, 0]] as Pista,
  strokeDashoffset: [0, [desde, desde + t, -100, SUAVE], [desde + t + 0.2, desde + t + 0.21, 0]] as Pista,
});

export const tocar = (en: number) => ({
  opacity: [0, [en, en + 0.05, 1], [en + 0.08, en + 0.55, 0, 'linear']] as Pista,
  scale: [0.3, [en, en + 0.5, 1.2, SALIDA], [en + 0.6, en + 0.61, 0.3]] as Pista,
});
```

En la prueba `recorrer(5)`, `5 + 0.9` da `5.9` exacto en coma flotante. Si alguna comparación falla por decimales (por ejemplo `8.8 + 0.5`), usa `toBeCloseTo` en ese valor y no cambies la implementación.

- [ ] **Paso 4: comprobar que pasa y hacer commit**

```bash
npm test -- lib/guion.test.ts
git add lib/guion.ts lib/guion.test.ts
git commit -m "Motor de guiones de las escenas de Proceso"
```

Esperado: PASS (6 pruebas).

---

### Tarea 15: Sección Proceso con sus cuatro escenas

**Fuente:**

- `paginas/portada.html` líneas 553-823: el texto de las fases, el `.canvas` y las cuatro `<svg class="lamina">`.
- `dist/proceso.css` (280 líneas).
- `dist/proceso.js`: líneas 82-260 para los guiones y el resto para la reproducción.
- El `data-fase` según el scroll sale de `dist/motion.js`.

**Archivos:**

- Crear: `content/proceso.ts`, con las fases y los textos de las escenas (los de `# ---- Portada: láminas del proceso` en `paginas/ingles.txt`).
- Crear: `components/portada/proceso/escenas.tsx` (las cuatro escenas en JSX, sin lógica; delegable a Codex como en la Tarea 11).
- Crear: `components/portada/proceso/guiones.ts` (los cuatro guiones de `proceso.js`, con los atajos importados de `lib/guion.ts`).
- Crear: `components/portada/proceso/proceso.tsx` (servidor) y `components/portada/proceso/laminas.tsx` (cliente).

Hook de reproducción, dentro de `laminas.tsx`:

```tsx
'use client';

import { animate, type AnimationPlaybackControls } from 'motion';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { fotogramas, type Pistas } from '@/lib/guion';

export type Mover = (que: string, pistas: Pistas | ((i: number, total: number) => Pistas)) => void;
export type Guion = readonly [dura: number, escribir: (mover: Mover) => void];

/** Reproduce un guion sobre el SVG mientras `activa` sea true. Con movimiento reducido no hace nada. */
export function useEscena(svg: React.RefObject<SVGSVGElement | null>, [dura, escribir]: Guion, activa: boolean) {
  const reducido = useReducedMotion();
  const vivas = useRef<AnimationPlaybackControls[] | null>(null);

  useEffect(() => {
    const raiz = svg.current;
    if (!raiz || reducido) return;
    if (activa && !vivas.current) {
      const creadas: AnimationPlaybackControls[] = [];
      escribir((que, pistas) => {
        const nodos = [...raiz.querySelectorAll<SVGElement>(que)];
        nodos.forEach((nodo, i) => {
          const propias = typeof pistas === 'function' ? pistas(i, nodos.length) : pistas;
          for (const [clave, pista] of Object.entries(propias)) {
            const { valores, tiempos, curvas } = fotogramas(pista, dura);
            // damping: 0 obliga a mover también la opacidad por JavaScript, con el mismo reloj que el resto.
            creadas.push(animate(nodo, { [clave]: valores }, { duration: dura, times: tiempos, ease: curvas, repeat: Infinity, damping: 0 } as never));
          }
        });
      });
      vivas.current = creadas;
    }
    if (activa) vivas.current?.forEach((a) => { a.time = 0; a.play(); });
    else vivas.current?.forEach((a) => a.pause());
  }, [svg, dura, escribir, activa, reducido]);

  useEffect(() => () => vivas.current?.forEach((a) => a.stop()), []);
}
```

El `as never` evita que TypeScript rechace `damping`, que `proceso.js` usa a propósito: las opciones de keyframes no lo declaran, pero Motion lo lee. Si la versión instalada de `motion` lo tipa, quita el `as never`. Si el tipo de `ease` no acepta la lista de curvas, convierte `Curva` al tipo `Easing` de `motion` en `fotogramas` y no en este hook.

**Conservar (de `proceso.js`):**

- **Disposición:**
  - Por encima de 960 px, las cuatro láminas se apilan en `.canvas` y se ve la de la fase activa (`data-fase`).
  - Por debajo de 961 px, cada lámina va dentro de su `<li>`, después del `<p>`. En React no se mueven nodos: se renderiza la lámina en los dos sitios. La versión ancha es hija de `.canvas` y se oculta por debajo de 961 px con CSS. La estrecha va dentro de cada `<li>` y se oculta por encima de 960 px. Solo se anima la visible (`matchMedia('(max-width: 960px)')`).
- **Reproducción:**
  - Solo se anima la lámina visible en pantalla (IntersectionObserver o `useInView`) y además activa (fase actual en ancho, o en pantalla en estrecho).
  - Al volver a entrar empieza desde 0.
  - Con movimiento reducido se ve el fotograma fijo, que es el SVG tal cual.
- **Guiones:** las mismas duraciones (10, 11, 12 y 12 s) y los mismos selectores, así que las escenas conservan las clases `a-*`, `b-*`, `c-*` y `d-*`.

**Comparar:**

- Con `--seccion "#process"` a 1280 y 375 px. Con `reducedMotion: 'reduce'` se compara el fotograma fijo.
- Además, a ojo en el navegador integrado: cada escena en movimiento junto a la de `http://127.0.0.1:4175/#process`.

**Commit:** `Sección Proceso con escenas animadas en React`

---

### Tarea 16: Apariciones al hacer scroll

**Fuente:** `dist/motion.js` (119 líneas) y lo que quede de `dist/main.js` y `dist/portada.js` que no sea de formulario, capas o menú. Lee los tres antes de empezar y haz una lista de cada efecto: qué elementos, con qué disparo y con qué animación.

**Archivos:**

- Crear: `components/aparece.tsx` (cliente), un envoltorio con `useInView` que reproduce la animación de entrada de `motion.js`.
- Crear: `components/portada/fases.tsx` (cliente), que calcula `data-fase` con `useScroll` o IntersectionObserver igual que `motion.js` y lo pone en `.canvas` (lo lee la Tarea 15).

**Conservar:** sin JavaScript (sin la clase `js`) todo se ve. Con movimiento reducido no hay animación de entrada.

**Comparar:** todas las secciones de `/` y `/es/` a 1280 px, con la página completa: `--pagina / --ancho 1280`.

**Commit:** `Apariciones al hacer scroll`

---

### Tarea 17: Garantías, preguntas y contacto

**Fuente:**

- `paginas/portada.html`: líneas 826-851 (`.garantias`), 854-909 (`#faq`) y 912-1001 (`#contact`, con el formulario `hidden` y la casilla de aceptación cuyo `value` es la fecha legal).
- Comportamiento: `dist/main.js` (210 líneas). Incluye copiar el correo, el formulario que se envía a `ENVIO` (hoy vacío, así que se queda oculto) y la preselección del tipo con `?type=`.

**Archivos:**

- Crear: `content/garantias.ts`, `content/preguntas.ts`, `content/contacto.ts`.
- Crear: `components/portada/garantias.tsx`, `components/portada/preguntas.tsx` (`<details>` nativos) y `components/portada/contacto.tsx` (servidor).
- Crear: `components/portada/contacto-cliente.tsx` (copiar el correo, el formulario y `?type=`), con `const ENVIO = ''` y el mismo comentario que en `main.js`.

**Conservar:**

- Los mensajes de estado («Correo copiado»…) en los dos idiomas.
- El `mailto` con asunto `Proyecto%20con%20Almates` en español y `Project%20with%20Almates` en inglés.
- La casilla con `value={DATOS_LEGALES.fecha}`.
- `<Aurora />` en contacto si la sección la tiene.

**Comparar:** con `--seccion ".garantias"`, `"#faq"` y `"#contact"`.

**Commit:** `Garantías, preguntas y contacto`

---

### Tarea 18: Páginas de servicio

**Fuente:**

- `pagina_servicio()` en `paginas/generar.py` (líneas 383-486) y los datos de `paginas/servicios.py` (143 líneas).
- Estilos: `dist/servicio.css`.
- Comportamiento: `dist/servicio.js` (9 líneas).

**Archivos:**

- Crear: `content/servicios.ts`, con `Bilingue<Record<'software' | 'integracion' | 'automatizacion', Servicio>>`. El tipo `Servicio` tiene los campos de cada `dict` de `servicios.py`: `enlace`, `tipo`, `titulo`, `descripcion`, `servicio`, `h1`, `lead`, `pantalla`, `senales`, `ofrece`, `tabla`, `casos`, `preguntas`, `cierre` y `tarjeta`. Los textos comunes («Cuéntanos tu proyecto», «Proyectos en los que ya lo hemos hecho.», «Preguntas frecuentes.», «También puede interesarte», «Inicio», «Cómo lo resolvimos») van en un campo `comunes`.
- Crear: `components/servicio/pagina-servicio.tsx`, que recibe `{ idioma, servicio: 'software' | 'integracion' | 'automatizacion' }`.
- Modificar: las 6 páginas de servicio de `app/`. Cada una queda así (ejemplo de `app/(es)/es/software-a-medida/page.tsx`):

```tsx
import { PaginaServicio, metadatosServicio } from '@/components/servicio/pagina-servicio';

export const metadata = metadatosServicio('software', 'es');

export default function Pagina() {
  return <PaginaServicio idioma="es" servicio="software" />;
}
```

`metadatosServicio(servicio, idioma)` llama a `metadatos()` con `ogTitulo = titulo`, `ogDescripcion = descripcion` y sin `ogAlt`, como `pagina_servicio()`.

**Conservar:**

- `viewport.themeColor` `#0b1d39`. Comprueba el valor en `dist/custom-software.html` y exporta `viewport` en la página.
- El JSON-LD `Service` + `BreadcrumbList` con `areaServed`, que en inglés es `["Latin America", "United States"]`; confírmalo en `dist/custom-software.html`.
- La tabla con `data-titulo` en cada celda.
- La primera pregunta con `open`.
- Los enlaces a los otros dos servicios.
- El contacto `./?type=<tipo>#contact`, que pasa a `${ruta('inicio', idioma)}?type=<tipo>#contact`.
- `<Aurora />` en `.entrada`.

**Comparar:** las 6 páginas con la página completa (`--pagina /custom-software.html`, etc.), y `npm run comparar:seo` sin errores en esas 6 rutas.

**Commit:** `Páginas de servicio`

---

### Tarea 19: Portada completa con metadatos

**Archivos:** modificar `app/(en)/page.tsx` y `app/(es)/es/page.tsx`. Crear `components/portada/portada.tsx`, que monta en orden: Sprite, Menu, Hero, Demo, Servicios, Usos, Proyectos, Tecnologías, Proceso, Garantías, Preguntas, Contacto y Pie.

```tsx
import { Portada, metadatosPortada } from '@/components/portada/portada';

export const metadata = metadatosPortada('en');

export default function Pagina() {
  return <Portada idioma="en" />;
}
```

**Conservar:**

- Título, descripción, `og:title`, `og:description` y `og:image:alt` de `dist/index.html` y `dist/es/index.html`.
- `themeColor` `#ffffff`.
- El JSON-LD `Organization` completo, con `@id` `https://tecalmates.com/#empresa` en los dos idiomas, porque `version()` no cambia `#empresa`.
- `inLanguage` según el idioma.
- El `<main id="contenido">` si la portada lo tiene.

**Comparar:**

```bash
npm run build && npm run comparar:capturas -- --pagina /
npm run comparar:capturas -- --pagina /es/
npm run comparar:seo
```

Esperado: capturas `ok` en los 4 anchos y SEO sin errores en `/` y `/es/`.

**Commit:** `Portada completa con metadatos`

---

### Tarea 20: Páginas legales y 404

**Fuente:**

- `PRIVACIDAD`, `COOKIES`, `TERMINOS`, `TITULAR` y `dato()` en `paginas/generar.py` (líneas 62-212), y su montaje en las líneas 490-511.
- La 404, en las líneas 513-518.
- Estilos: `dist/legal.css`.
- Ids de los apartados: `APARTADOS` en `paginas/idiomas.py`.

**Archivos:**

- Crear: `content/legal/privacidad.tsx`, `content/legal/cookies.tsx`, `content/legal/terminos.tsx`. Usan `.tsx` porque las secciones son párrafos con marcado y enlaces. Cada uno exporta `Bilingue<PaginaLegal>`, donde `PaginaLegal = { titulo; descripcion; resumen: ReactNode[]; secciones: { id; titulo; contenido: ReactNode }[] }`.
  - El `id` ya es el final de `APARTADOS` (`controller`, `data`…), el mismo en los dos idiomas.
  - Los bloques que dependen de `MIDE` usan `{MIDE ? … : …}` igual que en `generar.py`.
  - Delegable a Codex: «pasa los textos legales de `generar.py` a estos tres archivos, con el inglés sacado de `dist/privacy.html`, `dist/cookies.html` y `dist/terms.html`». Revisa el diff entero, porque son textos legales.
- Crear: `components/legal/ficha-titular.tsx`, el `<dl class="ficha">`. Un dato vacío se muestra como `<mark className="pendiente">Pendiente: …</mark>` (en inglés, con el texto de `dist/privacy.html`).
- Crear: `components/legal/pagina-legal.tsx`, con la cabecera, «Versión del <time>» con la fecha formateada en cada idioma (`20 de diciembre de 2026` / `December 20, 2026`), el índice, el resumen y las secciones.
- Modificar: las 6 páginas legales de `app/`, con `metadatos({ …, indexable: legalesCompletos() })`.
- Modificar: `app/global-not-found.tsx` con la 404 real: título «Page not found», noindex, el texto de `dist/404.html`, el botón a `/`, el pie y el selector a `/es/`.

**Comparar:** las 6 legales y `/404.html` con la página completa, y `npm run comparar:seo` sin errores en todas las rutas.

**Commit:** `Páginas legales y 404`

---

### Tarea 21: Verificación completa

**Archivos:** crear `playwright.config.ts` y `tests/e2e/funcionamiento.spec.ts`.

- [ ] **Paso 1: configuración de Playwright**

`playwright.config.ts`:

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://127.0.0.1:4177' },
  webServer: { command: 'node scripts/servir.mjs out 4177', url: 'http://127.0.0.1:4177/', reuseExistingServer: true },
});
```

- [ ] **Paso 2: pruebas de funcionamiento**

`tests/e2e/funcionamiento.spec.ts`:

```ts
import { expect, test as base } from '@playwright/test';

// Cada prueba falla si la página escribe errores en la consola o lanza excepciones.
const test = base.extend<{ sinErrores: void }>({
  sinErrores: [async ({ page }, usar) => {
    const errores: string[] = [];
    page.on('pageerror', (e) => errores.push(e.message));
    // «Failed to load resource» es el aviso del navegador al pedir una página que no existe (prueba de la 404).
    page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errores.push(m.text()); });
    await usar();
    expect(errores).toEqual([]);
  }, { auto: true }],
});

test('el selector de idioma lleva a la página equivalente', async ({ page }) => {
  await page.goto('/custom-software.html');
  await page.locator('a.nav-idioma').click();
  await expect(page).toHaveURL(/\/es\/software-a-medida\.html$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.locator('a.nav-idioma').click();
  await expect(page).toHaveURL(/\/custom-software\.html$/);
});

test('el menú del móvil se abre y se cierra', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const boton = page.locator('.menu-button, [aria-controls]').first();
  await boton.click();
  await expect(boton).toHaveAttribute('aria-expanded', 'true');
  await boton.click();
  await expect(boton).toHaveAttribute('aria-expanded', 'false');
});

test('las escenas de Proceso se animan y con movimiento reducido se quedan quietas', async ({ browser }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    const contexto = await browser.newContext({ reducedMotion, viewport: { width: 1440, height: 900 } });
    const page = await contexto.newPage();
    await page.goto('/#process');
    await page.waitForTimeout(1500);
    const animaciones = await page.evaluate(() =>
      document.getAnimations().length + document.querySelectorAll('#process [style*="transform"]').length);
    if (reducedMotion === 'reduce') expect(animaciones).toBe(0);
    else expect(animaciones).toBeGreaterThan(0);
    await contexto.close();
  }
});

test('el correo de contacto lleva el asunto en cada idioma', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href*="mailto:"][href*="Project%20with%20Almates"]')).toHaveCount(1);
  await page.goto('/es/');
  await expect(page.locator('a[href*="mailto:"][href*="Proyecto%20con%20Almates"]')).toHaveCount(1);
});

test('una ruta inexistente muestra la 404', async ({ page }) => {
  const respuesta = await page.goto('/no-existe.html');
  expect(respuesta?.status()).toBe(404);
  await expect(page.locator('h1')).toBeVisible();
});
```

Ajusta los selectores del menú (`.menu-button`) y del selector (`a.nav-idioma`) a los que hayan quedado en la Tarea 7. En la prueba de Proceso, `document.getAnimations()` cuenta las animaciones del navegador y el selector de estilos cuenta las que Motion mueve por JavaScript. Si Motion no deja `transform` en línea en esta versión, cuenta `opacity` en línea.

- [ ] **Paso 3: ejecutar todo**

```bash
npm run typecheck && npm run lint && npm test
npm run build && npm run comprobar:export
npm run e2e
npm run comparar:capturas
npm run comparar:seo
```

Esperado:

- Sin errores.
- 15 páginas × 4 anchos `ok` o anotadas en `comparacion/aceptadas.md`.
- `SEO idéntico.`

- [ ] **Paso 4: Lighthouse**

Con `servir:antes` y `servir:despues` en marcha:

```bash
npx lighthouse http://127.0.0.1:4175/ --only-categories=performance,accessibility,seo --output=json --output-path=comparacion/lighthouse-antes.json --chrome-flags=--headless --quiet
npx lighthouse http://127.0.0.1:4177/ --only-categories=performance,accessibility,seo --output=json --output-path=comparacion/lighthouse-despues.json --chrome-flags=--headless --quiet
node -e "for (const f of ['antes','despues']) { const r = require('./comparacion/lighthouse-' + f + '.json'); console.log(f, Object.values(r.categories).map(c => c.id + ' ' + Math.round(c.score * 100)).join(', ')); }"
```

Esperado: cada categoría de «después» igual o mayor que «antes». Si el rendimiento baja, carga `Aurora` y `Laminas` con `next/dynamic` y `ssr: false` (el SVG fijo de Proceso se sigue pintando en servidor) y repite la medición.

- [ ] **Paso 5: commit**

```bash
git add playwright.config.ts tests comparacion/aceptadas.md
git commit -m "Pruebas de funcionamiento y verificación completa"
```

---

### Tarea 22: Paso a producción

**Archivos:**

- Modificar: `amplify.yml`, `README.md`.
- Borrar: `dist/`, `paginas/`.

- [ ] **Paso 1: `amplify.yml` para Next**

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - nvm install 24 && nvm use 24
        - npm ci
    build:
      commands:
        - npm run build
        - npm run comprobar:export
  artifacts:
    baseDirectory: out
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

`nvm` está en la imagen de build de Amplify. Si el build dice que no lo encuentra, quita esa línea y elige Node 24 en la consola: Hosting → Build settings → Build image settings.

- [ ] **Paso 2: borrar la web estática y el generador**

Hazlo solo después de la última comparación de la Tarea 21. Las capturas de «antes» dependen de `dist/`, y quedan en el historial de git y en `main`.

```bash
git rm -r dist paginas
```

Quita de `globals.css` las líneas `@source not "../dist";` y `@source not "../paginas";`. Quita de `eslint.config.mjs` y `tsconfig.json` las referencias a `dist` y `paginas`. Quita de `package.json` el script `servir:antes`.

Los scripts `textos.mjs`, `comparar-capturas.mjs` y `comparar-seo.mjs` dependen de la web antigua. Bórralos o déjalos con una nota en el README que explique cómo servir `main` en el 4175 con un `git worktree` para volver a comparar. Recomendación: borrarlos (YAGNI).

- [ ] **Paso 3: README**

Reescribe `README.md`. Tiene que explicar:

- Cómo arrancar: `npm install`, `npm run dev` en el 4176.
- Cómo compilar y servir: `npm run build`, `npm run servir:despues`.
- Dónde están los textos: `content/`, con los dos idiomas juntos.
- Cómo añadir una página: una entrada en `lib/rutas.ts`, una página en `app/(en)` y otra en `app/(es)/es`, y textos en `content/`.
- Dónde se rellenan los datos legales (`lib/legal.ts`) y la analítica (`lib/analitica.ts`), y qué cambia al rellenarlos: indexación, sitemap y textos.
- La regla de reescritura 404 de Amplify: origen `/<*>`, destino `/404.html`, tipo 404.
- Las pruebas: `npm test`, `npm run e2e`.

Incluye las secciones del README actual que sigan siendo ciertas, por ejemplo la descripción de cada sección de la portada y de las escenas de Proceso, adaptadas a los nuevos archivos.

- [ ] **Paso 4: comprobar y hacer commit**

```bash
npm run typecheck && npm run lint && npm test && npm run build && npm run comprobar:export && npm run e2e
git add -A
git commit -m "Paso a producción: Amplify compila Next y se retira la web estática"
```

- [ ] **Paso 5: rama de prueba en Amplify (lo hace el usuario en la consola)**

1. Subir la rama con `git push -u origin nextjs`, pero solo cuando el usuario lo pida.
2. El usuario conecta la rama `nextjs` en Amplify (App → Hosting → Add branch) y comprueba la URL de prueba, en inglés y en español.
3. El usuario añade, si no está, la regla de reescritura 404 de la app.

- [ ] **Paso 6: fusionar en `main` (solo con el visto bueno del usuario)**

```bash
git switch main
git merge --no-ff nextjs -m "Migración de la landing a Next.js"
git push origin main
```

Si la producción falla: `git revert -m 1 <hash del merge>` y `git push origin main`, y Amplify vuelve a publicar la versión estática.

---

## Orden y dependencias

- **1 → 2 → 3 → 4 → 5 → 6:** infraestructura, en serie.
- **7 y 8:** después de 6. Son independientes entre sí.
- **9:** necesita 8 (Aurora).
- **10, 11, 13, 14:** necesitan 7. Son independientes entre sí.
- **12:** necesita 11.
- **15:** necesita 14.
- **16:** necesita 15, porque escribe `data-fase`.
- **17:** necesita 8.
- **18:** necesita 7, 8 y 11.
- **19:** necesita de la 7 a la 17.
- **20:** necesita 7.
- **21:** necesita de la 18 a la 20.
- **22:** necesita 21.
