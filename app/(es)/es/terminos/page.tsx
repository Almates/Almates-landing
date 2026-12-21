import { PaginaLegal, metadatosLegal } from '@/components/legal/pagina-legal';
import { terminos } from '@/content/legal/terminos';

export const metadata = metadatosLegal('terminos', 'es', terminos);

export default function Pagina() {
  return <PaginaLegal idioma="es" pagina="terminos" contenido={terminos} />;
}
