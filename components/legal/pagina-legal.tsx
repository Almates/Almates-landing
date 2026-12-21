import type { Metadata } from 'next';
import { MarcoPagina } from '@/components/marco-pagina';
import type { PaginaLegal as Contenido } from '@/content/legal/tipos';
import { fechaLarga } from '@/lib/formato';
import { DATOS_LEGALES, legalesCompletos } from '@/lib/legal';
import { metadatos } from '@/lib/metadatos';
import type { Bilingue, Idioma } from '@/lib/rutas';

type PaginaDeLegal = 'privacidad' | 'cookies' | 'terminos';

interface Textos {
  version: string;
  indice: string;
  resumen: string;
}

const textos: Bilingue<Textos> = {
  es: { version: 'Versión del', indice: 'En esta página', resumen: 'En resumen' },
  en: { version: 'Version dated', indice: 'On this page', resumen: 'In short' },
};

/**
 * Una página sin datos pendientes se indexa; con alguno pendiente lleva noindex (como generar.py).
 * La de cookies no usa ningún dato, así que siempre se indexa.
 */
export function metadatosLegal(pagina: PaginaDeLegal, idioma: Idioma, contenido: Bilingue<Contenido>): Metadata {
  const { titulo, descripcion } = contenido[idioma];
  const { openGraph, twitter, ...resto } = metadatos({
    pagina,
    idioma,
    titulo: `${titulo} | Almates`,
    descripcion,
    ogTitulo: titulo,
    ogDescripcion: descripcion,
    indexable: pagina === 'cookies' || legalesCompletos(),
  });
  // Las páginas legales no llevan etiquetas sociales en las páginas legales, estén o no indexadas.
  void openGraph;
  void twitter;
  return resto;
}

/** Texto corrido de la página: los selectores descendientes dan el estilo a lo que escriben los contenidos (p, ul, a, tabla). */
const TEXTO =
  '[&_:is(p,ul,dl,.tabla)]:mt-[0.9rem] ' +
  '[&_ul]:list-disc [&_ul]:pl-[1.2rem] [&_li+li]:mt-[0.4rem] [&_li::marker]:text-cobalto ' +
  '[&_a]:text-cobalto [&_a]:underline [&_a]:underline-offset-[0.2em] [&_a]:[overflow-wrap:anywhere] [&_a:hover]:text-marino ' +
  '[&_.tabla]:overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-base [&_table]:leading-[1.45] ' +
  '[&_:is(th,td)]:border-b [&_:is(th,td)]:border-linea [&_:is(th,td)]:py-[0.8rem] [&_:is(th,td)]:pr-4 [&_:is(th,td)]:pl-0 [&_:is(th,td)]:align-top ' +
  '[&_td:nth-child(-n+2)]:font-semibold';

/** Página legal: cabecera con la fecha de la versión, índice lateral, resumen y apartados. */
export function PaginaLegal({ idioma, pagina, contenido }: { idioma: Idioma; pagina: PaginaDeLegal; contenido: Bilingue<Contenido> }) {
  const { titulo, resumen, secciones } = contenido[idioma];
  const t = textos[idioma];
  return (
    <MarcoPagina idioma={idioma} pagina={pagina} pegarPie>
      <main
        id="contenido"
        className="frame grid grid-cols-[17rem_minmax(0,43rem)] justify-between gap-x-[clamp(2rem,6vw,6rem)] gap-y-[clamp(2.5rem,5vw,4rem)] pt-[calc(var(--bar)+clamp(3rem,7vw,6rem))] pb-(--band) max-[960px]:grid-cols-[minmax(0,43rem)] max-[960px]:justify-start"
      >
        <header className="col-[1/-1]">
          <h1 className="[font-size:clamp(2.3rem,5.6vw,4.6rem)] leading-[1.05] tracking-[-0.05em]">{titulo}</h1>
          <p className="mt-4 text-pizarra">
            {t.version} <time dateTime={DATOS_LEGALES.fecha}>{fechaLarga(DATOS_LEGALES.fecha, idioma)}</time>
          </p>
        </header>
        <nav
          className="sticky top-[calc(var(--bar)+2rem)] self-start text-[0.95rem] leading-[1.4] max-[960px]:hidden print:hidden"
          aria-label={t.indice}
        >
          <ol className="list-none border-l border-linea">
            {secciones.map((seccion) => (
              <li key={seccion.id}>
                <a
                  className="-ml-px block border-l-2 border-transparent py-[0.45rem] pr-0 pl-[1.1rem] text-pizarra hover:border-cobalto hover:text-marino"
                  href={`#${seccion.id}`}
                >
                  {seccion.titulo}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className={TEXTO}>
          <aside className="rounded-[0.9rem] bg-nube p-[clamp(1.3rem,3vw,2rem)]" aria-labelledby="summary">
            <h2 id="summary" className="[font-size:1.15rem] leading-[1.25] tracking-[-0.03em]">
              {t.resumen}
            </h2>
            <ul>
              {resumen.map((punto, n) => (
                <li key={n}>{punto}</li>
              ))}
            </ul>
          </aside>
          {secciones.map((seccion) => (
            <section key={seccion.id} id={seccion.id} className="scroll-mt-[calc(var(--bar)-1rem)] pt-[2.8rem]">
              <h2 className="[font-size:clamp(1.4rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.03em]">{seccion.titulo}</h2>
              {seccion.contenido}
            </section>
          ))}
        </div>
      </main>
    </MarcoPagina>
  );
}
