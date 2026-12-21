import { VIEWPORT_OSCURO } from '@/lib/metadatos';
import { MarcoPagina } from '@/components/marco-pagina';
import { Documento } from '@/components/documento';

export const viewport = VIEWPORT_OSCURO;

export default function GlobalNotFound() {
  return (
    <Documento idioma="en">
      <MarcoPagina idioma="en" pagina="perdida">
        <main id="contenido">404</main>
      </MarcoPagina>
    </Documento>
  );
}
