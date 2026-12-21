import { PaginaLegal, metadatosLegal } from '@/components/legal/pagina-legal';
import { privacidad } from '@/content/legal/privacidad';

export const metadata = metadatosLegal('privacidad', 'es', privacidad);

export default function Pagina() {
  return <PaginaLegal idioma="es" pagina="privacidad" contenido={privacidad} />;
}
