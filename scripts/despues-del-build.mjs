// Next exporta /es como out/es.html. La web publica /es/ como carpeta con index.html.
// Al final copia out/ a dist/: el despliegue busca la web en dist/ (la carpeta de la web estática anterior).
import { cpSync, existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
// Node ejecuta estos .ts con type stripping: no pueden usar el alias `@/` ni sintaxis no borrable (enum, namespace...).
import { MIDE } from '../lib/analitica.ts';
import { faltan } from '../lib/legal.ts';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const out = (...partes) => join(RAIZ, 'out', ...partes);

mkdirSync(out('es'), { recursive: true });
if (existsSync(out('es.html'))) renameSync(out('es.html'), out('es', 'index.html'));
if (existsSync(out('es.txt'))) renameSync(out('es.txt'), out('es', 'index.txt'));

const dist = join(RAIZ, 'dist');
rmSync(dist, { recursive: true, force: true });
cpSync(out(), dist, { recursive: true });

console.log(MIDE ? 'Analítica activa.' : 'Analítica apagada.');
const pendientes = faltan();
console.log(pendientes.length ? `FALTA ANTES DE PUBLICAR: ${pendientes.join(', ')}` : 'Datos legales completos.');
