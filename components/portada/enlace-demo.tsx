'use client';

import type { ReactNode } from 'react';
import { useDemoLista } from '@/lib/demo-lista';

/** Enlace «Probar la demo» del hero: sigue oculto hasta que la demo está montada (antes lo mostraba dist/demo.js). */
export function EnlaceDemo({ className, children }: { className: string; children: ReactNode }) {
  const lista = useDemoLista();
  return (
    <a className={className} href="#demo" hidden={!lista}>
      {children}
    </a>
  );
}
