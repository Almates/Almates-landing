import { Icono } from '@/components/ui/icono';
import { enlaces } from '@/content/enlaces';
import { proyectos } from '@/content/proyectos';
import { PLANOS } from '@/components/sistemas';
import { ruta, type Idioma } from '@/lib/rutas';

// Las tres tarjetas, con la página del servicio, el sistema que enseñan y su color (.sistema, .sistema-integration y
// .sistema-ai de dist/styles.css).
const TARJETAS = [
  { pagina: 'software', pantalla: 'marketplace', clases: 'bg-[#c4dcff] text-marino' },
  { pagina: 'integracion', pantalla: 'billing', clases: 'bg-cobalto text-white' },
  { pagina: 'automatizacion', pantalla: 'email-support', clases: 'bg-cielo text-marino' },
] as const;

/** Proyectos: tres tarjetas con un trozo de pantalla recreada que asoma por abajo. */
export function Proyectos({ idioma }: { idioma: Idioma }) {
  const textos = proyectos[idioma];
  const nombres = enlaces[idioma].servicios;
  return (
    <section className="bg-marino py-[clamp(4rem,7vw,6.5rem)] text-center text-white" id="projects" aria-labelledby="proyectos-titulo">
      <div className="frame">
        <h2 id="proyectos-titulo">{textos.titulo}</h2>
        <div className="mt-[clamp(2rem,4vw,3.25rem)] grid grid-cols-[repeat(3,minmax(0,1fr))] gap-5 text-left max-[900px]:grid-cols-[minmax(0,1fr)]">
          {TARJETAS.map((tarjeta, i) => {
            const Plano = PLANOS[tarjeta.pantalla];
            return (
              <a
                className={`sistema group relative flex h-96 flex-col overflow-hidden rounded-[0.9rem] pt-7 pl-7 focus-visible:outline-cielo max-[900px]:h-64 ${tarjeta.clases}`}
                href={ruta(tarjeta.pagina, idioma)}
                key={tarjeta.pagina}
              >
                <h3 className="flex-none pr-16 [font-size:clamp(1.35rem,1.9vw,1.65rem)] leading-[1.2]">{nombres[tarjeta.pagina]}</h3>
                <p className="flex-none">
                  {textos.tarjetas[i]}
                </p>
                <Icono
                  id="i-derecha"
                  className="absolute top-7 right-7 size-[1.6rem] transition-transform duration-[0.35s] ease-salida group-hover:translate-x-1"
                />
                {/* La pantalla conserva su tamaño y se corta por la derecha y por abajo. */}
                <div
                  className="mt-[1.4rem] min-h-0 flex-1 text-marino transition-transform duration-[0.45s] ease-salida group-hover:-translate-x-[0.4rem] group-hover:-translate-y-[0.4rem] [&_.cap]:min-h-96 [&_.cap]:w-[max(40rem,100%)] [&_.cap]:max-w-none [&_.cap]:rounded-[0.6rem_0_0]"
                  aria-hidden="true"
                >
                  <Plano idioma={idioma} />
                </div>
              </a>
            );
          })}
        </div>
        <p className="mt-[1.4rem] text-[0.9rem] text-suave">{textos.nota}</p>
      </div>
    </section>
  );
}
