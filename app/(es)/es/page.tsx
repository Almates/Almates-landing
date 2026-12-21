import { Portada, metadatosPortada } from '@/components/portada/portada';
import { VIEWPORT_CLARO } from '@/lib/metadatos';

export const metadata = metadatosPortada('es');
export const viewport = VIEWPORT_CLARO;

export default function Pagina() {
  return <Portada idioma="es" />;
}
