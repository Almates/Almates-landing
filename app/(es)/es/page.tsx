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
    <MarcoPagina idioma="es" pagina="inicio">
      <main id="contenido">
        <Hero idioma="es" />
        <Demo idioma="es" />
        <Servicios idioma="es" />
        <Usos idioma="es" />
        <Proyectos idioma="es" />
        <Tecnologias idioma="es" />
        <Proceso idioma="es" />
        <Garantias idioma="es" />
        <Preguntas idioma="es" />
        <Contacto idioma="es" />
      </main>
    </MarcoPagina>
  );
}
