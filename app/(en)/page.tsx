import { MarcoPagina } from '@/components/marco-pagina';
import { Demo } from '@/components/portada/demo';
import { Hero } from '@/components/portada/hero';
import { VIEWPORT_CLARO } from '@/lib/metadatos';

export const viewport = VIEWPORT_CLARO;

export default function Pagina() {
  return (
    <MarcoPagina idioma="en" pagina="inicio">
      <main id="contenido">
        <Hero idioma="en" />
        <Demo idioma="en" />
      </main>
    </MarcoPagina>
  );
}
