import { MarcoPagina } from '@/components/marco-pagina';
import { Contacto } from '@/components/portada/contacto';
import { Demo } from '@/components/portada/demo';
import { Garantias } from '@/components/portada/garantias';
import { Hero } from '@/components/portada/hero';
import { Preguntas } from '@/components/portada/preguntas';
import { Proceso } from '@/components/portada/proceso/proceso';
import { Proyectos } from '@/components/portada/proyectos';
import { Servicios } from '@/components/portada/servicios';
import { Tecnologias } from '@/components/portada/tecnologias';
import { Usos } from '@/components/portada/usos';
import { VIEWPORT_CLARO } from '@/lib/metadatos';

export const viewport = VIEWPORT_CLARO;

export default function Pagina() {
  return (
    <MarcoPagina idioma="en" pagina="inicio">
      <main id="contenido">
        <Hero idioma="en" />
        <Demo idioma="en" />
        <Servicios idioma="en" />
        <Usos idioma="en" />
        <Proyectos idioma="en" />
        <Tecnologias idioma="en" />
        <Proceso idioma="en" />
        <Garantias idioma="en" />
        <Preguntas idioma="en" />
        <Contacto idioma="en" />
      </main>
    </MarcoPagina>
  );
}
