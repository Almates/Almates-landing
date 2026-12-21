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
  try {
    let archivo = join(raiz, normalize(decodeURIComponent(ruta)));
    if (archivo !== raiz && !archivo.startsWith(raiz + sep)) return null;
    if ((await stat(archivo)).isDirectory()) archivo = join(archivo, 'index.html');
    return { archivo, datos: await readFile(archivo) };
  } catch {
    return null;
  }
}

createServer(async (peticion, respuesta) => {
  // Una ruta como `//` no es una URL válida para `new URL`: se responde 400 en lugar de tumbar el servidor.
  let pathname;
  try {
    ({ pathname } = new URL(peticion.url, 'http://local'));
  } catch {
    respuesta.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
    return respuesta.end('Petición incorrecta');
  }
  const encontrado = await leer(pathname);
  if (encontrado) {
    respuesta.writeHead(200, { 'content-type': TIPOS[extname(encontrado.archivo)] ?? 'application/octet-stream' });
    return respuesta.end(encontrado.datos);
  }
  const perdida = await leer('/404.html');
  respuesta.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  respuesta.end(perdida?.datos ?? 'No encontrado');
}).listen(Number(puerto), '127.0.0.1', () => console.log(`Sirviendo ${carpeta} en http://127.0.0.1:${puerto}`));
