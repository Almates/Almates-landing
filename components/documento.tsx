import type { ReactNode } from 'react';
import { ANALITICA_ID, MIDE } from '@/lib/analitica';
import { manrope, plexMono } from '@/lib/fuentes';
import type { Idioma } from '@/lib/rutas';
import '@/app/globals.css';

export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={idioma} className={`${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {MIDE && (
          <script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={ANALITICA_ID}
            data-domains="tecalmates.com,www.tecalmates.com"
            data-do-not-track="true"
            data-exclude-search="true"
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
