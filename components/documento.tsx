import type { ReactNode } from 'react';
import { manrope, plexMono } from '@/lib/fuentes';
import type { Idioma } from '@/lib/rutas';
import '@/app/globals.css';

export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={idioma} className={`${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
