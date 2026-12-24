import type { Metadata, Viewport } from 'next';
import { alternativas, type Idioma, type Pagina, url, WEB } from './rutas';

/** Color de tema: azul marino en las páginas interiores y la 404, blanco en las portadas. */
export const VIEWPORT_OSCURO: Viewport = { themeColor: '#0b1d39' };
export const VIEWPORT_CLARO: Viewport = { themeColor: '#ffffff' };

interface Opciones {
  pagina: Pagina;
  idioma: Idioma;
  titulo: string;
  descripcion: string;
  ogTitulo: string;
  ogDescripcion: string;
  ogAlt?: string;
  indexable?: boolean;
}

export function metadatos({ pagina, idioma, titulo, descripcion, ogTitulo, ogDescripcion, ogAlt, indexable = true }: Opciones): Metadata {
  const imagen = `${WEB}/assets/${idioma === 'es' ? 'almatech-social-es.png' : 'almatech-social.png'}`;
  return {
    // Sin metadataBase: Next quita la barra final de https://tecalmates.com/ al resolver URL relativas. Todo va absoluto.
    title: { absolute: titulo },
    description: descripcion,
    ...(indexable
      ? { alternates: { canonical: url(pagina, idioma), languages: alternativas(pagina) } }
      : { robots: { index: false } }),
    ...(indexable && {
      openGraph: {
        type: 'website',
        siteName: 'AlmaTech',
        locale: idioma === 'en' ? 'en_US' : 'es_LA',
        alternateLocale: idioma === 'en' ? 'es_LA' : 'en_US',
        title: ogTitulo,
        description: ogDescripcion,
        url: url(pagina, idioma),
        images: [{ url: imagen, width: 1200, height: 630, ...(ogAlt && { alt: ogAlt }) }],
      },
      twitter: { card: 'summary_large_image' },
    }),
    icons: {
      icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }, { url: '/assets/favicon.ico', sizes: 'any' }],
      apple: '/assets/icono-180.png',
    },
  };
}
