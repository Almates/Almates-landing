import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // El script de la clase `js` tiene que ir en <head> para aplicarse antes de pintar.
    files: ['components/documento.tsx'],
    rules: { '@next/next/no-head-element': 'off' },
  },
  globalIgnores(['.next/**', 'out/**', 'dist/**', 'paginas/**', 'design/**', 'next-env.d.ts']),
]);
