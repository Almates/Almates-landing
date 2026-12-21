import { PaginaLegal, metadatosLegal } from '@/components/legal/pagina-legal';
import { cookies } from '@/content/legal/cookies';

export const metadata = metadatosLegal('cookies', 'es', cookies);

export default function Pagina() {
  return <PaginaLegal idioma="es" pagina="cookies" contenido={cookies} />;
}
