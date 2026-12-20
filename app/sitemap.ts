import type { MetadataRoute } from 'next';
import { DATOS_LEGALES, legalesCompletos } from '@/lib/legal';
import { alternativas, IDIOMAS, type Pagina, url } from '@/lib/rutas';

export const dynamic = 'force-static';

// La política de cookies no usa datos pendientes, así que siempre se indexa (como en la web actual).
const INDEXABLES: Pagina[] = ['inicio', 'software', 'integracion', 'automatizacion', 'cookies'];
// Privacidad y términos solo se indexan con todos los datos legales.
const LEGALES: Pagina[] = ['privacidad', 'terminos'];

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = legalesCompletos() ? [...INDEXABLES, ...LEGALES] : INDEXABLES;
  return paginas.flatMap((pagina) =>
    IDIOMAS.map((idioma) => ({
      url: url(pagina, idioma),
      lastModified: DATOS_LEGALES.fecha,
      alternates: { languages: alternativas(pagina) },
    })),
  );
}
