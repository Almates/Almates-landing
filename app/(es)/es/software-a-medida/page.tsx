import { PaginaServicio, metadatosServicio } from '@/components/servicio/pagina-servicio';
import { VIEWPORT_OSCURO } from '@/lib/metadatos';

export const metadata = metadatosServicio('software', 'es');
export const viewport = VIEWPORT_OSCURO;

export default function Pagina() {
  return <PaginaServicio idioma="es" servicio="software" />;
}
