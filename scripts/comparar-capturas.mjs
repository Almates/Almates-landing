// Compara capturas de la web estática (4175) y de la de Next (4177).
// Uso: node scripts/comparar-capturas.mjs [--pagina /ruta] [--ancho 1280] [--seccion "#process"]
// Deja las diferencias en comparacion/ y sale con código 1 si alguna supera la tolerancia.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const SALIDA = `${RAIZ}comparacion`;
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

mkdirSync(SALIDA, { recursive: true });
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
    writeFileSync(`${SALIDA}/${nombre}.png`, PNG.sync.write(diferencia));
    const tamano = a.width === b.width && a.height === b.height ? '' : ` tamaño ${a.width}×${a.height} → ${b.width}×${b.height}`;
    filas.push({ nombre, proporcion, tamano, falla: proporcion > TOLERANCIA || tamano !== '' });
  }
}
await navegador.close();

for (const f of filas) console.log(`${f.falla ? 'FALLA' : 'ok   '} ${f.nombre}: ${(f.proporcion * 100).toFixed(2)} %${f.tamano}`);
process.exit(filas.some((f) => f.falla) ? 1 : 0);
