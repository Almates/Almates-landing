// Compara capturas de la web estática (4175) y de la de Next (4177).
// Uso: node scripts/comparar-capturas.mjs [--pagina /ruta] [--ancho 1280] [--seccion "#process"]
// Deja las diferencias en comparacion/ y sale con código 1 si alguna supera la tolerancia.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { fallar, RUTAS, rutaPublicada } from './argumentos.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const SALIDA = `${RAIZ}comparacion`;
const ANTES = 'http://127.0.0.1:4175';
const DESPUES = 'http://127.0.0.1:4177';
const ANCHOS = [375, 768, 1280, 1440];
const TOLERANCIA = 0.005;
// La aurora es WebGL y cambia en cada fotograma: no se compara.
const OCULTAR = '.aurora canvas, [data-aurora] canvas { visibility: hidden !important; }';

const CON_VALOR = ['pagina', 'ancho', 'seccion'];
function opcion(nombre) {
  const i = process.argv.indexOf(`--${nombre}`);
  if (i < 0) return undefined;
  const valor = process.argv[i + 1];
  if (valor === undefined || valor.startsWith('--')) fallar(`--${nombre} necesita un valor.`);
  return valor;
}
for (const a of process.argv.slice(2)) {
  if (a.startsWith('--') && !CON_VALOR.includes(a.slice(2))) fallar(`Opción desconocida: ${a}`);
}
const paginas = opcion('pagina') !== undefined ? [rutaPublicada(opcion('pagina'))] : RUTAS;
const anchoArg = opcion('ancho');
if (anchoArg !== undefined && !/^[1-9]\d*$/.test(anchoArg)) fallar('--ancho debe ser un entero positivo.');
const anchos = anchoArg !== undefined ? [Number(anchoArg)] : ANCHOS;
const seccion = opcion('seccion');

const navegador = await chromium.launch();
const contexto = await navegador.newContext({ reducedMotion: 'reduce', deviceScaleFactor: 1 });

// Para comparar una sección suelta: quita lo fijo que no sea la sección (la cabecera y el enlace de salto se pintan encima
// de las capturas más altas que la ventana) y suma a la sección la fracción que le falta a su posición para ser entera,
// de modo que el texto se rasterice igual aunque lo que hay encima de ella en cada web (p. ej. una sección sin migrar) mida distinto.
async function prepararSeccion(pagina) {
  await pagina.evaluate((selector) => {
    const el = document.querySelector(selector);
    for (const nodo of document.querySelectorAll('body *')) {
      if (nodo === el || el.contains(nodo) || nodo.contains(el)) continue;
      if (getComputedStyle(nodo).position === 'fixed') nodo.style.setProperty('display', 'none', 'important');
    }
    const y = el.getBoundingClientRect().top + scrollY;
    const margen = parseFloat(getComputedStyle(el).marginTop) || 0;
    el.style.marginTop = `${margen + Math.ceil(y) - y}px`;
    // Sin esto, en páginas muy largas la captura de la última sección sale cortada.
    el.scrollIntoView({ block: 'end', behavior: 'instant' });
  }, seccion);
}

async function capturar(base, ruta, ancho) {
  const pagina = await contexto.newPage();
  await pagina.setViewportSize({ width: ancho, height: 900 });
  let respuesta;
  try {
    respuesta = await pagina.goto(base + ruta, { waitUntil: 'networkidle' });
  } catch (error) {
    await pagina.close();
    if (/ERR_CONNECTION_REFUSED|ECONNREFUSED/.test(String(error))) {
      console.error('No responde un servidor. Arranca npm run servir:antes y servir:despues');
      await navegador.close();
      process.exit(2);
    }
    throw error;
  }
  if (!respuesta.ok() && ruta !== '/404.html') {
    await pagina.close();
    return null;
  }
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.addStyleTag({ content: OCULTAR });
  if (seccion) await prepararSeccion(pagina);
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

mkdirSync(SALIDA, { recursive: true });
const filas = [];
for (const ruta of paginas) {
  for (const ancho of anchos) {
    const a = await capturar(ANTES, ruta, ancho);
    const b = await capturar(DESPUES, ruta, ancho);
    if (!a || !b) {
      const donde = !a && !b ? 'ninguna de las dos webs' : !a ? ANTES : DESPUES;
      filas.push({ nombre: `${ruta}-${ancho}`, proporcion: 0, tamano: ` la página no existe en ${donde}`, falla: true });
      continue;
    }
    const w = Math.min(a.width, b.width);
    const h = Math.min(a.height, b.height);
    const diferencia = new PNG({ width: w, height: h });
    const distintos = pixelmatch(recortar(a, w, h).data, recortar(b, w, h).data, diferencia.data, w, h, { threshold: 0.1 });
    const proporcion = distintos / (w * h);
    const nombre = `${ruta.replace(/[/.]+/g, '-').replace(/^-|-$/g, '') || 'inicio'}-${ancho}${seccion ? '-seccion' : ''}`;
    writeFileSync(`${SALIDA}/${nombre}.png`, PNG.sync.write(diferencia));
    const tamano = a.width === b.width && a.height === b.height ? '' : ` tamaño ${a.width}×${a.height} → ${b.width}×${b.height}`;
    filas.push({ nombre, proporcion, tamano, falla: proporcion > TOLERANCIA || tamano !== '' });
  }
}
await navegador.close();

for (const f of filas) console.log(`${f.falla ? 'FALLA' : 'ok   '} ${f.nombre}: ${(f.proporcion * 100).toFixed(2)} %${f.tamano}`);
process.exit(filas.some((f) => f.falla) ? 1 : 0);
