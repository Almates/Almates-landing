import { garantias } from '@/content/garantias';
import type { Idioma } from '@/lib/rutas';
import { Franja } from './trama';

export function Garantias({ idioma }: { idioma: Idioma }) {
  const textos = garantias[idioma];
  return (
    <section className="relative isolate overflow-clip bg-cobalto py-[clamp(5.5rem,12vw,12rem)] text-white" aria-labelledby="garantias-titulo">
      <div className="absolute inset-0 -z-1" aria-hidden="true">
        <Franja
          velocidad={-0.1}
          className="absolute top-[-60%] left-[4%] h-[220%] w-[15vw] bg-[#1a52e2] [transform:translate3d(var(--y,0),0,0)_skewX(-24.6deg)] max-[760px]:w-[30vw]"
        />
        <Franja
          velocidad={0.16}
          className="absolute top-[-60%] left-[27%] h-[220%] w-[15vw] bg-[#1545c6] [transform:translate3d(var(--y,0),0,0)_skewX(-24.6deg)] max-[760px]:w-[30vw]"
        />
        <Franja
          velocidad={0.42}
          className="absolute top-[-60%] left-[50%] h-[220%] w-[15vw] bg-[#123cae] [transform:translate3d(var(--y,0),0,0)_skewX(-24.6deg)] max-[760px]:w-[30vw]"
        />
      </div>
      <div className="frame grid grid-cols-[1fr_1.15fr] items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 max-[960px]:grid-cols-[minmax(0,46rem)] max-[960px]:justify-center max-[960px]:gap-y-16">
        <h2 className="text-[clamp(2.4rem,4.7vw,4.5rem)]" id="garantias-titulo">
          {textos.titulo.linea1}
          <br />
          {textos.titulo.linea2}
        </h2>
        <div className="grid grid-cols-[1fr_1fr] gap-x-[clamp(1.6rem,3vw,3rem)] gap-y-[clamp(2rem,3.5vw,3.4rem)] max-[760px]:grid-cols-[minmax(0,1fr)]">
          {textos.lista.map((garantia) => (
            <div key={garantia.titulo}>
              <h3 className="text-[1.3rem] leading-[1.3] tracking-[-0.025em]">{garantia.titulo}</h3>
              <p className="mt-[0.6rem] text-[1.05rem] leading-[1.6]">{garantia.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
