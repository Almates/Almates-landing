// Next exporta /es como out/es.html. La web publica /es/ como carpeta con index.html.
import { existsSync, renameSync } from 'node:fs';

if (existsSync('out/es.html')) renameSync('out/es.html', 'out/es/index.html');
if (existsSync('out/es.txt')) renameSync('out/es.txt', 'out/es/index.txt');
