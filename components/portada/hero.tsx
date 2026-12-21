import { Aurora } from '@/components/aurora';
import { Icono } from '@/components/ui/icono';
import { hero } from '@/content/hero';
import { type Idioma } from '@/lib/rutas';
import { Capas } from './capas';

// Los dos enlaces del hero (.cta y .demo-link de dist/portada.css).
const ENLACE =
  'inline-flex min-h-[3.35rem] items-center justify-center gap-[0.7rem] rounded-[0.375rem] px-[1.45rem] py-[0.8rem] ' +
  '[font:var(--at-button)] transition-[background-color,color,border-color] duration-200 forced-colors:border forced-colors:border-solid forced-colors:border-current';

/** Portada: aurora de hilos finos sobre blanco, titular centrado y el sistema abierto por capas. */
export function Hero({ idioma }: { idioma: Idioma }) {
  const textos = hero[idioma];
  return (
    <section
      className="relative isolate z-1 overflow-x-clip bg-white pb-10 text-marino"
      id="home"
      aria-labelledby="titular"
    >
      <Aurora desde="h1" hasta=".hero-actions" />
      <div className="frame pt-[calc(var(--bar)_+_clamp(2.2rem,6vh,4.5rem))] text-center">
        <h1
          className="[font-size:clamp(2.5rem,min(6vw,10.4vh),6rem)] leading-[1.03] tracking-[-0.05em] max-[820px]:[font-size:clamp(2.45rem,11.4vw,5rem)]"
          id="titular"
        >
          {textos.titulo.linea1}
          <br />
          {textos.titulo.linea2} <span className="whitespace-nowrap">{textos.titulo.resalte}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[33em] [font-size:clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-pizarra text-balance">
          {textos.lead}
        </p>
        <div className="hero-actions mt-[1.8rem] flex flex-wrap justify-center gap-[0.85rem] max-[400px]:*:flex-[1_1_100%]">
          <a className={`group bg-cobalto text-white hover:bg-marino ${ENLACE}`} href="#contact">
            {textos.cta}{' '}
            <Icono id="i-derecha" className="transition-transform duration-300 ease-salida group-hover:translate-x-[3px]" />
          </a>
          <a
            className={`demo-link border border-solid border-[#b9c7da] bg-[#ffffffd9] hover:border-marino hover:bg-white ${ENLACE}`}
            href="#demo"
            hidden
          >
            {textos.demo}
          </a>
        </div>
      </div>
      <Capas textos={textos.capas} />
    </section>
  );
}
