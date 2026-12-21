import { enlaces } from '@/content/enlaces';
import { proyectos } from '@/content/proyectos';
import { PANTALLAS } from '@/content/servicios';
import { PLANOS } from '@/components/sistemas';
import { ruta, type Idioma } from '@/lib/rutas';
import { Escaparate } from './escaparate';
import { ProyectosVivos } from './proyectos-vivos';

// Las tres pestañas, con la página del servicio (la pantalla sale de PANTALLAS). Su color (--acento) va en
// app/proyectos.css (.esc-software, .esc-integracion y .esc-ia).
const PESTANAS = [
  { pagina: 'software', clase: 'esc-software' },
  { pagina: 'integracion', clase: 'esc-integracion' },
  { pagina: 'automatizacion', clase: 'esc-ia' },
] as const;

/**
 * Proyectos: un escaparate con tres pestañas a la izquierda y, a la derecha, la pantalla entera del sistema elegido
 * dentro de una ventana. Cambia sola (components/portada/escaparate.tsx) y cada pantalla trabaja mientras se ve
 * (components/portada/proyectos-vivos.tsx).
 */
export function Proyectos({ idioma }: { idioma: Idioma }) {
  const textos = proyectos[idioma];
  const nombres = enlaces[idioma].servicios;
  const pestanas = PESTANAS.map((p, i) => {
    const Plano = PLANOS[PANTALLAS[p.pagina]];
    return {
      id: p.pagina,
      clase: p.clase,
      nombre: nombres[p.pagina],
      texto: textos.tarjetas[i],
      href: ruta(p.pagina, idioma),
      pantalla: <Plano idioma={idioma} />,
    };
  });
  return (
    <section className="proyectos py-[clamp(4rem,7vw,6.5rem)] text-white" id="projects" aria-labelledby="proyectos-titulo">
      <ProyectosVivos />
      <div className="frame">
        <h2 className="text-center" id="proyectos-titulo">
          {textos.titulo}
        </h2>
        <Escaparate pestanas={pestanas} etiqueta={textos.pestanas} ver={textos.ver} />
        <p className="esc-nota mt-[1.4rem] text-center text-[0.9rem]">{textos.nota}</p>
      </div>
    </section>
  );
}
