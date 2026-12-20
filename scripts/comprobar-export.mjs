// Comprueba que el export de Next deja en out/ los mismos archivos que publica la web estática.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));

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
    const ruta = join(RAIZ, 'out', archivo);
    if (!existsSync(ruta)) { fallos.push(`Falta out/${archivo}`); continue; }
    if (!readFileSync(ruta, 'utf8').includes(`<html lang="${idioma}"`)) fallos.push(`out/${archivo} no tiene <html lang="${idioma}">`);
  }
}
for (const archivo of OTROS) if (!existsSync(join(RAIZ, 'out', archivo))) fallos.push(`Falta out/${archivo}`);
if (existsSync(join(RAIZ, 'out', 'es.html'))) fallos.push('Sobra out/es.html: tendría que ser out/es/index.html');

if (fallos.length) {
  console.error(fallos.join('\n'));
  process.exit(1);
}
console.log(`Export correcto: ${PAGINAS.en.length + PAGINAS.es.length} páginas y ${OTROS.length} archivos más.`);
