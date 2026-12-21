import { PaginaServicio, metadatosServicio } from '@/components/servicio/pagina-servicio';
import { VIEWPORT_OSCURO } from '@/lib/metadatos';

export const metadata = metadatosServicio('automatizacion', 'en');
export const viewport = VIEWPORT_OSCURO;

export default function Pagina() {
  return <PaginaServicio idioma="en" servicio="automatizacion" />;
}
