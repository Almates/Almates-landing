import { MarcoPagina } from '@/components/marco-pagina';
import { VIEWPORT_CLARO } from '@/lib/metadatos';

export const viewport = VIEWPORT_CLARO;

export default function Pagina() {
  return (
    <MarcoPagina idioma="es" pagina="inicio">
      <main id="contenido">/es/</main>
    </MarcoPagina>
  );
}
