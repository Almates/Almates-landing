import { VIEWPORT_OSCURO } from '@/lib/metadatos';
import { Documento } from '@/components/documento';

export const viewport = VIEWPORT_OSCURO;

export default function GlobalNotFound() {
  return (
    <Documento idioma="en">
      <main>404</main>
    </Documento>
  );
}
