import { enlaces } from '@/content/enlaces';
import { pie } from '@/content/pie';
import { nombresIdioma } from '@/content/menu';
import { DATOS_LEGALES } from '@/lib/legal';
import { enlacesServicios, enlacesSistemas, inicioDe, tipoDe, type PaginaMarco } from '@/lib/navegacion';
import { otroIdioma, ruta, type Idioma } from '@/lib/rutas';
import { SelectorIdioma } from './menu/selector-idioma';

const ENLACE =
  'block w-fit py-[0.35rem] text-[0.98rem] text-[#b9c8de] [transition:color_0.2s] hover:text-white hover:underline hover:underline-offset-[0.25em] ' +
  'aria-[current]:text-white max-[700px]:py-2 max-[700px]:leading-[1.35]';

/** Pie de todas las páginas. En la portada los apartados van sin ruta. */
export function Pie({ idioma, pagina }: { idioma: Idioma; pagina: PaginaMarco }) {
  const t = pie[idioma];
  const e = enlaces[idioma];
  const inicio = inicioDe(idioma, pagina);
  const nombres: Record<string, string> = { ...e.servicios, ...e.sistemas };
  const tipo = tipoDe(pagina);
  const otro = otroIdioma(idioma);
  const legales = [
    { pagina: 'privacidad', texto: t.privacidad },
    { pagina: 'cookies', texto: t.cookies },
    { pagina: 'terminos', texto: t.terminos },
  ] as const;

  const columnas = [
    {
      titulo: e.servicios.titulo,
      enlaces: [
        ...enlacesServicios(idioma, pagina).map((x) => ({ href: x.href, texto: nombres[x.clave], actual: x.actual })),
        { href: `${inicio}#support`, texto: e.servicios.soporte, actual: false },
      ],
    },
    {
      titulo: e.sistemas.titulo,
      enlaces: enlacesSistemas(idioma).map((x) => ({ href: x.href, texto: nombres[x.clave], actual: false })),
    },
    {
      titulo: t.empresa,
      enlaces: [
        { href: `${inicio}#process`, texto: e.comoTrabajamos, actual: false },
        { href: `${inicio}#use-cases`, texto: t.casos, actual: false },
        { href: `${inicio}#projects`, texto: t.proyectos, actual: false },
        { href: `${inicio}#technologies`, texto: e.tecnologias, actual: false },
        { href: `${inicio}#faq`, texto: e.preguntas, actual: false },
      ],
    },
    {
      titulo: t.legal,
      enlaces: legales.map((x) => ({ href: ruta(x.pagina, idioma), texto: x.texto, actual: x.pagina === pagina })),
    },
  ];

  return (
    <footer className={`bg-[#09090b] text-white ${pagina === 'inicio' ? '' : 'print:hidden'}`}>
      <div className="frame grid grid-cols-[minmax(15rem,1fr)_minmax(0,3fr)] gap-[3.5rem_clamp(2.5rem,6vw,6rem)] [padding-block:clamp(4rem,6.5vw,6rem)_2.2rem] leading-normal max-[1180px]:grid-cols-[minmax(0,1fr)] max-[700px]:gap-[2.75rem]">
        <div className="flex flex-col items-start">
          {/* Logotipo SVG estático: next/image no aporta nada en una exportación estática. El alto va fijo porque el preflight de Tailwind pone `height: auto`. */}
          <a href={inicio || '#home'} aria-label={t.inicio}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="h-7 w-auto" src="/assets/almatech.svg" width={171} height={28} alt="" />
          </a>
          <p className="mt-[1.2rem] max-w-[15em] text-[1.1rem] text-balance text-[#b9c8de]">{t.lema}</p>
          <a
            className="mt-[1.8rem] inline-flex min-h-12 items-center rounded-[0.375rem] bg-white px-[1.25rem] py-[0.7rem] text-marino [font:var(--at-button)] [transition:background_0.2s] hover:bg-cielo"
            href={`${inicio}${tipo ? `?type=${tipo}` : ''}#contact`}
          >
            {t.cta}
          </a>
          <a className="mt-4 py-[0.4rem] font-semibold hover:underline hover:underline-offset-[0.25em]" href={`mailto:${DATOS_LEGALES.correo}`}>
            {DATOS_LEGALES.correo}
          </a>
        </div>
        <nav
          className="grid grid-cols-[repeat(4,auto)] justify-between gap-[2.5rem_2rem] max-[700px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[700px]:gap-[2.25rem_1.25rem]"
          aria-label={t.navegacion}
        >
          {columnas.map((columna, n) => (
            <div key={n} role="group" aria-labelledby={`pie-${n + 1}`}>
              <p id={`pie-${n + 1}`} className="mb-[0.7rem] font-bold tracking-[-0.01em]">
                {columna.titulo}
              </p>
              {columna.enlaces.map((x) => (
                <a key={x.href} className={ENLACE} href={x.href} aria-current={x.actual ? 'page' : undefined}>
                  {x.texto}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className="col-[1/-1] flex flex-wrap justify-between gap-[0.4rem_2rem] border-t border-(color:--line-dark) pt-[1.6rem] text-[0.92rem] text-[#b9c8de]">
          <span>{t.derechos(new Date().getFullYear())}</span>
          <span>{t.alcance}</span>
          <SelectorIdioma
            donde="pie"
            href={pagina === 'perdida' ? '/es/' : ruta(pagina, otro)}
            idioma={otro}
            nombre={nombresIdioma[otro]}
          />
        </div>
      </div>
    </footer>
  );
}
