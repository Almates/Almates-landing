import type { Metadata } from 'next';
import { DatosEstructurados } from '@/components/datos-estructurados';
import { MarcoPagina } from '@/components/marco-pagina';
import { Contacto } from '@/components/portada/contacto';
import { EnlaceProfundo } from '@/components/portada/enlace-profundo';
import { Garantias } from '@/components/portada/garantias';
import { Hero } from '@/components/portada/hero';
import { Preguntas } from '@/components/portada/preguntas';
import { Proceso } from '@/components/portada/proceso/proceso';
import { Proyectos } from '@/components/portada/proyectos';
import { Servicios } from '@/components/portada/servicios';
import { Tecnologias } from '@/components/portada/tecnologias';
import { Usos } from '@/components/portada/usos';
import { portada } from '@/content/portada';
import { metadatos } from '@/lib/metadatos';
import { url, WEB, type Idioma } from '@/lib/rutas';

/** Título, descripción y etiquetas sociales de la portada. */
export function metadatosPortada(idioma: Idioma): Metadata {
  const { titulo, descripcion, ogTitulo, ogDescripcion, ogAlt } = portada[idioma];
  return metadatos({ pagina: 'inicio', idioma, titulo, descripcion, ogTitulo, ogDescripcion, ogAlt });
}

/** JSON-LD: la empresa, el sitio, la página y los cuatro servicios. */
function datosPortada(idioma: Idioma) {
  const x = portada[idioma];
  const inicio = url('inicio', idioma);
  const empresa = `${WEB}/#empresa`;
  const imagen = `${WEB}/assets/${idioma === 'es' ? 'almatech-social-es.png' : 'almatech-social.png'}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': empresa,
        name: 'AlmaTech',
        url: inicio,
        logo: `${WEB}/assets/icono-180.png`,
        image: imagen,
        email: 'almatech@tecalmates.com',
        description: x.empresa.descripcion,
        areaServed: x.empresa.zonas,
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'almatech@tecalmates.com', availableLanguage: ['en', 'es'] },
      },
      { '@type': 'WebSite', '@id': `${WEB}/#web`, url: inicio, name: 'AlmaTech', inLanguage: idioma, publisher: { '@id': empresa } },
      {
        '@type': 'WebPage',
        '@id': `${inicio}#pagina`,
        url: inicio,
        name: x.titulo,
        inLanguage: idioma,
        isPartOf: { '@id': `${WEB}/#web` },
        about: { '@id': empresa },
      },
      ...x.servicios.map((s) => ({
        '@type': 'Service',
        name: s.nombre,
        serviceType: s.tipo,
        description: s.descripcion,
        provider: { '@id': empresa },
      })),
    ],
  };
}

/** La portada completa: cabecera, las nueve secciones y pie. */
export function Portada({ idioma }: { idioma: Idioma }) {
  return (
    <MarcoPagina idioma={idioma} pagina="inicio">
      <DatosEstructurados datos={datosPortada(idioma)} />
      <main id="contenido">
        <Hero idioma={idioma} />
        <Usos idioma={idioma} />
        <Servicios idioma={idioma} />
        <Proyectos idioma={idioma} />
        <Tecnologias idioma={idioma} />
        <Proceso idioma={idioma} />
        <Garantias idioma={idioma} />
        <Preguntas idioma={idioma} />
        <Contacto idioma={idioma} />
        <EnlaceProfundo />
      </main>
    </MarcoPagina>
  );
}
