import { LOGOS, tecnologias } from '@/content/tecnologias';
import type { Idioma } from '@/lib/rutas';
import { PanalVivo } from './panal-vivo';

/**
 * Tecnologías: panal de logos. Los estilos del panal (.panal y los estados `silueta`, `matices`, `apaisado`) están en
 * app/globals.css, en `@layer components`.
 */
export function Tecnologias({ idioma }: { idioma: Idioma }) {
  const textos = tecnologias[idioma];
  return (
    <section className="overflow-clip py-(--band)" id="technologies" aria-labelledby="tecnologias-titulo">
      <div className="frame grid grid-cols-[1fr_1.25fr] items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 max-[960px]:grid-cols-[minmax(0,46rem)] max-[960px]:justify-center max-[960px]:gap-y-16">
        <div className="relative z-1">
          <h2 id="tecnologias-titulo">{textos.titulo}</h2>
          <p className="mt-6 max-w-[28em] text-pizarra">{textos.intro}</p>
        </div>
        <div className="panal">
          <PanalVivo etiqueta={textos.etiqueta}>
            {LOGOS.map((logo) => (
              <li className={logo.estilo} key={logo.archivo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/tecnologias/${logo.archivo}.svg`} alt="" width="48" height="48" decoding="async" />
                <span>{logo.nombre}</span>
              </li>
            ))}
          </PanalVivo>
        </div>
      </div>
    </section>
  );
}
