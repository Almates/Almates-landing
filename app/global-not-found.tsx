import type { Metadata } from 'next';
import { Documento } from '@/components/documento';
import { MarcoPagina } from '@/components/marco-pagina';
import { Boton } from '@/components/ui/boton';
import { metadatos, VIEWPORT_OSCURO } from '@/lib/metadatos';

export const viewport = VIEWPORT_OSCURO;

/** La 404 va solo en inglés, porque el alojamiento enseña una sola. */
const base = metadatos({
  pagina: 'inicio',
  idioma: 'en',
  titulo: 'Page not found | AlmaTech',
  descripcion: 'This page doesn’t exist on the AlmaTech website.',
  ogTitulo: 'Page not found',
  ogDescripcion: 'This page doesn’t exist on the AlmaTech website.',
  indexable: false,
});

/** Next ya añade `noindex` a la 404: si también va el de metadatos(), la etiqueta sale duplicada. */
export const metadata: Metadata = { title: base.title, description: base.description, icons: base.icons };

export default function GlobalNotFound() {
  return (
    <Documento idioma="en">
      <MarcoPagina idioma="en" pagina="perdida" pegarPie>
        <main id="contenido" className="frame pt-[calc(var(--bar)+clamp(4rem,14vh,9rem))] pb-(--band)">
          <h1 className="[font-size:clamp(2.3rem,5.6vw,4.6rem)] leading-[1.05] tracking-[-0.05em]">This page doesn’t exist.</h1>
          <p className="mt-[1.2rem] mb-8 text-pizarra">The link may be mistyped, or we may have moved the page.</p>
          <Boton href="/">Back to home</Boton>
        </main>
      </MarcoPagina>
    </Documento>
  );
}
