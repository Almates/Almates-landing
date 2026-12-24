// Genera un solo archivo de Apps Script y ejemplos locales del mismo HTML.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const leer = nombre => readFileSync(new URL(nombre, import.meta.url));
const salida = new URL('generado/', import.meta.url);
mkdirSync(salida, { recursive: true });
const guardar = (archivo, contenido) => writeFileSync(new URL(archivo, salida), contenido, 'utf8');
const imagen = leer('cabecera.jpg').toString('base64');
const codigo = ['Contacto.gs', 'Correo.gs'].map(nombre => leer(nombre).toString().trim())
  .concat(`function imagenCorreo_() {\n  return '${imagen}';\n}`).join('\n\n').replace(/\r\n/g, '\n');
guardar('AlmaTech.txt', codigo + '\n');

const { mensajes_, BUZON } = runInNewContext(codigo + '\n;({mensajes_, BUZON})', {
  Utilities: {
    formatDate: fecha => fecha.toISOString().slice(0, 10),
    base64Decode: texto => Buffer.from(texto, 'base64'),
    newBlob: datos => datos,
  },
});
const fila = ['3b874074', new Date('2026-12-23T18:00:00Z'), BUZON, 'Nueva', 'María Rivera', 'Ejemplo', '',
  'una integración entre sistemas', 'Queremos sincronizar el inventario de la tienda con nuestro almacén. Hoy actualizamos cada pedido a mano en Excel.', 'Excel, correo', 'es'];
const [equipo, es] = mensajes_(fila, 'https://docs.google.com/spreadsheets/');
fila[0] = 'eef59a63';
fila[10] = 'en';
const en = mensajes_(fila, 'https://docs.google.com/spreadsheets/')[1];
for (const [archivo, correo] of Object.entries({ equipo, es, en })) {
  const src = 'data:image/jpeg;base64,' + correo.inlineImages.almatech.toString('base64');
  guardar(archivo + '.html', correo.htmlBody.replace('cid:almatech',src));
}
console.log('Generados AlmaTech.txt, es.html, en.html y equipo.html en integraciones/google/generado/.');
