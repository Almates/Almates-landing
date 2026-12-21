'use client';

import type { Idioma } from '@/lib/rutas';
import { ENLACE_NAV } from './estilos';

const CLASES = {
  menu: `nav-idioma inline-flex items-center gap-[0.45rem] ${ENLACE_NAV}`,
  pie: 'foot-idioma inline-flex items-center gap-[0.45rem] hover:text-white hover:underline hover:underline-offset-[0.25em]',
};

/** Enlace a la misma página en el otro idioma. Al cambiar de idioma se conserva el apartado en el que se estaba. */
export function SelectorIdioma({
  donde,
  href,
  idioma,
  nombre,
}: {
  donde: keyof typeof CLASES;
  href: string;
  idioma: Idioma;
  nombre: string;
}) {
  return (
    <a
      className={CLASES[donde]}
      href={href}
      hrefLang={idioma}
      lang={idioma}
      data-idioma=""
      onClick={(evento) => {
        evento.currentTarget.hash = location.hash;
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[1.05rem] fill-none stroke-current [stroke-width:1.6]">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
      </svg>
      {nombre}
    </a>
  );
}
