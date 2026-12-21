import { PaginaLegal, metadatosLegal } from '@/components/legal/pagina-legal';
import { cookies } from '@/content/legal/cookies';

export const metadata = metadatosLegal('cookies', 'en', cookies);

export default function Pagina() {
  return <PaginaLegal idioma="en" pagina="cookies" contenido={cookies} />;
}
