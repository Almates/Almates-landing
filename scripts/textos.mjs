// Saca los textos de una sección de la web estática en español y en inglés, en el mismo orden.
// Uso: node scripts/textos.mjs "<selector>" [ruta en español, por defecto /es/]
// Necesita npm run servir:antes en marcha. Imprime JSON: [{ "es": "…", "en": "…" }, …]
import { chromium } from 'playwright';
import { fallar, PARES, rutaPublicada } from './argumentos.mjs';

const [selector, rutaArgumento = '/es/'] = process.argv.slice(2);
if (!selector) { console.error('Uso: node scripts/textos.mjs "<selector>" [ruta en español]'); process.exit(2); }
const rutaEs = rutaPublicada(rutaArgumento);
if (!PARES[rutaEs]) fallar(`${rutaEs} no tiene pareja inglesa conocida: usa una ruta en español (${Object.keys(PARES).join(' ')}).`);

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
const en = await leer(PARES[rutaEs]);
await navegador.close();

if (!es || !en) { console.error(`No existe ${selector} en ${rutaEs}`); process.exit(1); }
if (es.length !== en.length) console.error(`Aviso: ${es.length} textos en español y ${en.length} en inglés. Revisa el orden a mano.`);
console.log(JSON.stringify(es.map((texto, i) => ({ es: texto, en: en[i] ?? null })), null, 2));
