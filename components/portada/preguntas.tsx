import { preguntas } from '@/content/preguntas';
import type { Idioma } from '@/lib/rutas';

export function Preguntas({ idioma }: { idioma: Idioma }) {
  const textos = preguntas[idioma];
  return (
    <section className="py-(--band)" id="faq" aria-labelledby="preguntas-titulo">
      <div className="frame grid grid-cols-[1fr_1.4fr] items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 max-[960px]:grid-cols-[minmax(0,46rem)] max-[960px]:justify-center max-[960px]:gap-y-16">
        <h2 className="sticky top-[calc(var(--bar)+2.5rem)] max-[960px]:static" id="preguntas-titulo">
          {textos.titulo}
        </h2>
        <div>
          {textos.preguntas.map((pregunta, indice) => (
            <PreguntaDetalle pregunta={pregunta.pregunta} respuesta={pregunta.respuesta} abierta={indice === 0} key={pregunta.pregunta} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Una pregunta desplegable. La usan también las páginas de servicio (components/servicio/pagina-servicio.tsx). */
export function PreguntaDetalle({ pregunta, respuesta, abierta }: { pregunta: string; respuesta: string; abierta: boolean }) {
  return (
    <details className="group border-t border-solid border-linea last:border-b" open={abierta}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[1.4rem] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.35] font-bold tracking-[-0.025em] [transition:color_0.2s] hover:text-cobalto after:size-4 after:flex-none after:[background:linear-gradient(currentColor,currentColor)_center/100%_2px_no-repeat,linear-gradient(currentColor,currentColor)_center/2px_100%_no-repeat] after:transition-transform after:duration-[0.35s] after:ease-salida after:content-[''] group-open:after:rotate-45 [&::-webkit-details-marker]:hidden">
        {pregunta}
      </summary>
      <p className="max-w-[38em] pb-[1.7rem] text-pizarra">{respuesta}</p>
    </details>
  );
}
