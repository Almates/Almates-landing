// Compara cabeceras SEO, JSON-LD, sitemap y robots entre la web estática (4175) y la de Next (4177).
// Uso: node scripts/comparar-seo.mjs. Sale con código 1 si falta o cambia algo; lo que sobra es solo aviso.
import { RUTAS } from './argumentos.mjs';

const ANTES = 'http://127.0.0.1:4175';
const DESPUES = 'http://127.0.0.1:4177';
const IGNORAR = new Set(['name:viewport']);

const ENTIDADES = { '&amp;': '&', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&lt;': '<', '&gt;': '>' };
const decodificar = (s) => s.replace(/&(amp|quot|#x27|#39|lt|gt);/g, (m) => ENTIDADES[m]);
const atributos = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), decodificar(m[2])]));
const ordenar = (v) => Array.isArray(v) ? v.map(ordenar)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenar(v[k])])) : v;

function etiquetas(html, ruta) {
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
    try {
      poner('ld+json', JSON.stringify(ordenar(JSON.parse(json))));
    } catch (e) {
      throw new Error(`${ruta}: JSON-LD que no se puede leer (${e.message})`);
    }
  }
  return mapa;
}

const leer = async (base, ruta) => {
  const respuesta = await fetch(base + ruta);
  if (!respuesta.ok && ruta !== '/404.html') throw new Error(`${base}${ruta} respondió ${respuesta.status}`);
  return respuesta.text();
};
const errores = [];
const avisos = [];

for (const ruta of RUTAS) {
  const [a, b] = await Promise.all([leer(ANTES, ruta), leer(DESPUES, ruta)]).then((h) => h.map((x) => etiquetas(x, ruta)));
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
  const loc = u.match(/<loc>(.*?)<\/loc>/)?.[1];
  if (!loc) {
    avisos.push('sitemap: entrada sin <loc>, se salta');
    return [];
  }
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
