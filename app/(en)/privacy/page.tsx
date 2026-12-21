import { PaginaLegal, metadatosLegal } from '@/components/legal/pagina-legal';
import { privacidad } from '@/content/legal/privacidad';

export const metadata = metadatosLegal('privacidad', 'en', privacidad);

export default function Pagina() {
  return <PaginaLegal idioma="en" pagina="privacidad" contenido={privacidad} />;
}
