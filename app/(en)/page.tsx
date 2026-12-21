import { MarcoPagina } from '@/components/marco-pagina';
import { Hero } from '@/components/portada/hero';
import { VIEWPORT_CLARO } from '@/lib/metadatos';

export const viewport = VIEWPORT_CLARO;

export default function Pagina() {
  return (
    <MarcoPagina idioma="en" pagina="inicio">
      <main id="contenido">
        <Hero idioma="en" />
      </main>
    </MarcoPagina>
  );
}
