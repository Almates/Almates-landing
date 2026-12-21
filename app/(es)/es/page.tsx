import { MarcoPagina } from '@/components/marco-pagina';
import { Hero } from '@/components/portada/hero';
import { VIEWPORT_CLARO } from '@/lib/metadatos';

export const viewport = VIEWPORT_CLARO;

export default function Pagina() {
  return (
    <MarcoPagina idioma="es" pagina="inicio">
      <main id="contenido">
        <Hero idioma="es" />
      </main>
    </MarcoPagina>
  );
}
