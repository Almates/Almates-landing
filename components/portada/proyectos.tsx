import { Icono } from '@/components/ui/icono';
import { enlaces } from '@/content/enlaces';
import { proyectos } from '@/content/proyectos';
import { PANTALLAS } from '@/content/servicios';
import { PLANOS } from '@/components/sistemas';
import { ruta, type Idioma } from '@/lib/rutas';
import { ProyectosVivos } from './proyectos-vivos';

// Las tres tarjetas, con la página del servicio (la pantalla sale de PANTALLAS). Su color (--acento) y el foco de
// luz van en app/proyectos.css (.sistema, .sistema-integration y .sistema-ai).
const TARJETAS = [
  { pagina: 'software', clase: 'sistema-software' },
  { pagina: 'integracion', clase: 'sistema-integration' },
  { pagina: 'automatizacion', clase: 'sistema-ai' },
] as const;

/** Proyectos: tres tarjetas de grafito con un trozo de pantalla recreada, viva, que asoma por abajo. */
export function Proyectos({ idioma }: { idioma: Idioma }) {
  const textos = proyectos[idioma];
  const nombres = enlaces[idioma].servicios;
  return (
    <section className="proyectos py-[clamp(4rem,7vw,6.5rem)] text-center text-white" id="projects" aria-labelledby="proyectos-titulo">
      <ProyectosVivos />
      <div className="frame">
        <h2 id="proyectos-titulo">{textos.titulo}</h2>
        <div className="mt-[clamp(2rem,4vw,3.25rem)] grid grid-cols-[repeat(3,minmax(0,1fr))] gap-5 text-left max-[900px]:grid-cols-[minmax(0,1fr)]">
          {TARJETAS.map((tarjeta, i) => {
            const Plano = PLANOS[PANTALLAS[tarjeta.pagina]];
            return (
              <a
                className={`sistema ${tarjeta.clase} relative flex flex-col overflow-hidden focus-visible:outline-cielo`}
                href={ruta(tarjeta.pagina, idioma)}
                key={tarjeta.pagina}
              >
                <h3 className="flex-none pr-16 [font-size:clamp(1.35rem,1.9vw,1.65rem)] leading-[1.2]">{nombres[tarjeta.pagina]}</h3>
                <p className="flex-none">{textos.tarjetas[i]}</p>
                <Icono id="i-derecha" className="absolute" />
                {/* La pantalla conserva su tamaño y se corta por la derecha y por abajo. */}
                <div
                  className="sistema-pantalla min-h-0 flex-1 text-marino [&_.cap]:min-h-96 [&_.cap]:w-[max(40rem,100%)] [&_.cap]:max-w-none"
                  aria-hidden="true"
                >
                  <Plano idioma={idioma} />
                </div>
              </a>
            );
          })}
        </div>
        <p className="sistemas-nota mt-[1.4rem] text-[0.9rem]">{textos.nota}</p>
      </div>
    </section>
  );
}
