import { usos } from '@/content/usos';
import type { Idioma } from '@/lib/rutas';

// Celdas de la tabla (.usos th/td de dist/styles.css). En pantallas estrechas la tabla se apila: cada fila es un bloque
// y las celdas llevan su etiqueta delante (`data-etiqueta`, tomada de content/usos.ts).
const CELDA =
  'border-t border-solid border-linea py-[1.6rem] pl-0 align-baseline max-[760px]:block max-[760px]:w-auto max-[760px]:border-0 max-[760px]:p-0';
const ETIQUETA =
  'max-[760px]:mt-[0.8rem] max-[760px]:before:block max-[760px]:before:text-[0.85rem] max-[760px]:before:font-semibold max-[760px]:before:content-[attr(data-etiqueta)]';

/** Usos: tabla de tareas a mano frente a tareas con el sistema. */
export function Usos({ idioma }: { idioma: Idioma }) {
  const textos = usos[idioma];
  return (
    <section className="py-(--band)" id="use-cases" aria-labelledby="usos-titulo">
      <div className="frame">
        <h2 className="max-w-[13em]" id="usos-titulo">
          {textos.titulo}
        </h2>
        <table className="mt-[clamp(2rem,4.5vw,4rem)] w-full border-collapse text-left max-[760px]:block">
          <thead className="max-[760px]:absolute max-[760px]:h-px max-[760px]:w-px max-[760px]:overflow-hidden max-[760px]:[clip-path:inset(50%)]">
            <tr>
              {[textos.cabeceras.tarea, textos.cabeceras.manual, textos.cabeceras.sistema].map((cabecera) => (
                <th
                  className="border-0 pr-10 pb-4 pl-0 text-[0.95rem] font-semibold text-pizarra align-baseline leading-[1.55]"
                  scope="col"
                  key={cabecera}
                >
                  {cabecera}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-[760px]:block">
            {textos.filas.map((fila) => (
              <tr
                className="[&:last-child>*]:border-b [&:last-child>*]:border-solid [&:last-child>*]:border-linea max-[760px]:block max-[760px]:border-t max-[760px]:border-solid max-[760px]:border-linea max-[760px]:py-6 max-[760px]:[&:last-child>*]:border-0"
                key={fila.tarea}
              >
                <th
                  className={`w-1/4 pr-10 text-left [font-size:clamp(1.3rem,1.9vw,1.65rem)] leading-[1.25] font-bold tracking-[-0.035em] ${CELDA}`}
                  scope="row"
                >
                  {fila.tarea}
                </th>
                <td className={`w-[34%] pr-10 leading-[1.55] text-pizarra ${CELDA} ${ETIQUETA} max-[760px]:before:text-pizarra`} data-etiqueta={textos.etiquetas.manual}>
                  {fila.manual}
                </td>
                <td
                  className={`w-[41%] pr-0 leading-[1.55] font-semibold text-marino ${CELDA} ${ETIQUETA} max-[760px]:before:text-cobalto`}
                  data-etiqueta={textos.etiquetas.sistema}
                >
                  {fila.sistema}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8">
          {textos.cierre.pregunta}{' '}
          <a className="font-bold text-cobalto underline underline-offset-[0.2em] hover:text-marino" href="#contact">
            {textos.cierre.enlace}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
