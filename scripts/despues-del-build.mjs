// Next exporta /es como out/es.html. La web publica /es/ como carpeta con index.html.
import { existsSync, mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const out = (...partes) => join(RAIZ, 'out', ...partes);

mkdirSync(out('es'), { recursive: true });
if (existsSync(out('es.html'))) renameSync(out('es.html'), out('es', 'index.html'));
if (existsSync(out('es.txt'))) renameSync(out('es.txt'), out('es', 'index.txt'));
