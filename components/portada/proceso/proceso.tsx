import { proceso } from '@/content/proceso';
import type { Idioma } from '@/lib/rutas';
import { EscenaAnalisis, EscenaDesarrollo, EscenaLanzamiento, EscenaPrototipo } from './escenas';
import { ProcesoVivo } from './fase';
import { Lamina, Lienzo, ListaFases } from './laminas';

/**
 * Proceso: cuatro fases con una lámina animada cada una (dist/proceso.css, dist/proceso.js y la parte de Proceso de
 * dist/motion.js). En pantallas anchas las láminas se apilan en el lienzo pegajoso y se ve la de la fase activa; por
 * debajo de 961 px cada una va dentro de su fase, después del texto. La misma escena se pinta en los dos sitios y el
 * CSS muestra solo una. Los estilos del dibujo están en app/globals.css (bloque «Escenas de Proceso»).
 */
export function Proceso({ idioma }: { idioma: Idioma }) {
  const textos = proceso[idioma];
  const escenas = [
    <EscenaAnalisis key="analisis" textos={textos.escenas.analisis} />,
    <EscenaPrototipo key="prototipo" textos={textos.escenas.prototipo} />,
    <EscenaDesarrollo key="desarrollo" textos={textos.escenas.desarrollo} />,
    <EscenaLanzamiento key="lanzamiento" textos={textos.escenas.lanzamiento} />,
  ];
  return (
    <section className="bg-nube py-(--band)" id="process" aria-labelledby="metodo">
      <ProcesoVivo>
        <div className="frame grid grid-cols-[1fr_1.05fr] items-start gap-[clamp(2.5rem,7vw,7rem)] max-[960px]:grid-cols-[minmax(0,46rem)] max-[960px]:justify-center max-[960px]:gap-y-16">
          <div className="sticky top-[calc(var(--bar)+2.5rem)] max-[960px]:static">
            <h2 id="metodo">{textos.titulo}</h2>
            <Lienzo className="isolate mt-6 grid before:relative before:-z-1 before:-m-4 before:bg-[radial-gradient(#b4c7e4_1px,transparent_1.4px)] before:bg-center before:bg-size-[20px_20px] before:[grid-area:1/1] before:[mask:radial-gradient(closest-side,#000_45%,transparent)] before:content-[''] max-[960px]:hidden">
              {escenas.map((escena, i) => (
                <Lamina key={i} indice={i}>
                  {escena}
                </Lamina>
              ))}
            </Lienzo>
          </div>
          <ListaFases className="relative pl-[2.6rem] [--avance:1] before:absolute before:top-[0.6rem] before:bottom-0 before:left-0 before:w-[3px] before:bg-[#cbd8e8] before:content-[''] after:absolute after:top-[0.6rem] after:bottom-0 after:left-0 after:w-[3px] after:origin-top after:bg-cobalto after:[transform:scaleY(var(--avance))] after:content-[''] max-[760px]:pl-[1.6rem]">
            {textos.fases.map((fase, i) => (
              <li key={fase.titulo} className="not-first:mt-[clamp(3rem,7vh,5.5rem)]">
                <h3 className="text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.2]">{fase.titulo}</h3>
                <p className="mt-[0.8rem] max-w-[34em] text-pizarra">{fase.texto}</p>
                <Lamina indice={i} estrecha>
                  {escenas[i]}
                </Lamina>
                <dl className="mt-6 rounded-marca bg-white px-[1.3rem] py-[0.35rem] max-[760px]:px-[1.1rem]">
                  {[
                    [textos.etiquetas.recibes, fase.recibes],
                    [textos.etiquetas.necesitamos, fase.necesitamos],
                  ].map(([termino, definicion]) => (
                    <div
                      key={termino}
                      className="grid grid-cols-[7.2rem_1fr] gap-3 py-[0.85rem] text-base leading-[1.5] not-first:border-t not-first:border-linea max-[760px]:grid-cols-1 max-[760px]:gap-0"
                    >
                      <dt className="text-pizarra">{termino}</dt>
                      <dd className="font-bold">{definicion}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ListaFases>
        </div>
      </ProcesoVivo>
    </section>
  );
}
