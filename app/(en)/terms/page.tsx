import { PaginaLegal, metadatosLegal } from '@/components/legal/pagina-legal';
import { terminos } from '@/content/legal/terminos';

export const metadata = metadatosLegal('terminos', 'en', terminos);

export default function Pagina() {
  return <PaginaLegal idioma="en" pagina="terminos" contenido={terminos} />;
}
