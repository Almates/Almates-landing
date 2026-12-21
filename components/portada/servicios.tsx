import { Fragment } from 'react';
import { Icono } from '@/components/ui/icono';
import { ENLACES_PISOS, serviciosPortada, TIPO_SOPORTE, type FilaMuestra } from '@/content/servicios-portada';
import { ruta, type Idioma } from '@/lib/rutas';
import { Flotante } from './flotante';

/**
 * Estilo de cada piso (.piso, .piso-claro/-cobalto/-cielo). En pantalla alta y sin movimiento
 * reducido los pisos se apilan pegajosos (variante `apilado`, globals.css): `--n` es su posición en la pila.
 */
const PISOS = [
  {
    icono: 'full-stack',
    piso: 'bg-white apilado:[--n:0]',
    cabeza: 'border-[#0b1d3926]',
    imagen: '',
    punto: 'border-[#0b1d3930]',
  },
  {
    icono: 'backend',
    piso: 'bg-cobalto text-white apilado:[--n:1]',
    cabeza: 'border-[#ffffff3d]',
    imagen: 'brightness-0 invert',
    punto: 'border-[#ffffff4d]',
  },
  {
    icono: 'ia',
    piso: 'bg-cielo apilado:[--n:2]',
    cabeza: 'border-[#0b1d3926]',
    imagen: 'brightness-[0.45]',
    punto: 'border-[#0b1d3930]',
  },
  {
    icono: 'soporte',
    piso: 'bg-white apilado:scroll-mt-[calc(0.75rem_+_3_*_var(--cabeza))] apilado:[--n:3]',
    cabeza: 'border-[#0b1d3926]',
    imagen: '',
    punto: 'border-[#0b1d3930]',
  },
] as const;

const VENTANA =
  'w-[min(100%,24rem)] rounded-[0.75rem] px-[1.5rem] pt-5 pb-[1.3rem] shadow-[0_28px_55px_-18px_#0b1d3966] [transform:translate3d(0,var(--y,0),0)] max-[760px]:transform-none max-[760px]:p-[1.2rem]';

function Fila({ fila }: { fila: FilaMuestra }) {
  return (
    <div className="flex justify-between gap-4 border-t border-linea py-[0.6rem]">
      <span>{fila.nombre}</span>
      <b className="text-right font-bold text-cobalto">{fila.valor}</b>
    </div>
  );
}

function Titulo({ children }: { children: string }) {
  return <strong className="mb-[0.6rem] block text-[1.05rem] tracking-[-0.02em]">{children}</strong>;
}

/**
 * Servicios: cuatro paneles apilados con una muestra de pantalla cada uno. El desplazamiento de las ventanas
 * (`data-velocidad`, variable `--y`) lo mueve Flotante.
 */
export function Servicios({ idioma }: { idioma: Idioma }) {
  const textos = serviciosPortada[idioma];
  const { pedidos, api, extraccion, soporte } = textos.muestras;
  const muestras = [
    <Flotante key="pedidos" className={`bg-white text-marino ${VENTANA}`} velocidad={0.07}>
      <div className="text-[0.92rem] leading-normal">
        <Titulo>{pedidos.titulo}</Titulo>
        {pedidos.filas.map((fila) => (
          <Fila fila={fila} key={fila.nombre} />
        ))}
      </div>
    </Flotante>,
    <Flotante key="api" className={`bg-fondo-oscuro text-white ${VENTANA}`} velocidad={0.07}>
      <div className="text-[0.92rem] leading-normal">
        <Titulo>{api.titulo}</Titulo>
        <code className="mx-0 mt-0 mb-[0.8rem] block border-b border-(--line-dark) pb-[0.8rem] text-cielo [font:500_0.85rem/1.65_var(--font-mono)] whitespace-pre-wrap">
          <em className="text-[#8fe8d2] not-italic">{api.metodo}</em> {api.ruta}
        </code>
        <pre className="m-0 block text-cielo [font:500_0.85rem/1.65_var(--font-mono)] whitespace-pre-wrap">
          <em className="text-[#8fe8d2] not-italic">{api.estado}</em>
          {'\n{'}
          {api.campos.map((campo, i) => (
            <Fragment key={campo.nombre}>
              {`\n  "${campo.nombre}": `}
              <span className="text-white">{campo.valor}</span>
              {i < api.campos.length - 1 ? ',' : ''}
            </Fragment>
          ))}
          {'\n}'}
        </pre>
      </div>
    </Flotante>,
    <Flotante key="extraccion" className={`bg-white text-marino ${VENTANA}`} velocidad={0.07}>
      <div className="text-[0.92rem] leading-normal">
        <Titulo>{extraccion.titulo}</Titulo>
        <div className="mb-[0.9rem] rounded-[0.4rem] bg-nube px-4 py-[0.9rem]">
          <span className="text-pizarra [font:500_0.82rem_var(--font-mono)]">{extraccion.archivo}</span>
          <p className="mt-[0.35rem]">
            {extraccion.frase.antes}
            <b className="bg-[#c4dcff] px-[0.2em] py-[0.05em]">{extraccion.frase.primero}</b>
            {extraccion.frase.medio}
            <b className="bg-[#c4dcff] px-[0.2em] py-[0.05em]">{extraccion.frase.segundo}</b>
            {extraccion.frase.despues}
          </p>
        </div>
        {extraccion.filas.map((fila) => (
          <Fila fila={fila} key={fila.nombre} />
        ))}
      </div>
    </Flotante>,
    <Flotante key="soporte" className={`bg-white text-marino ${VENTANA}`} velocidad={0.07}>
      <div className="text-[0.92rem] leading-normal">
        <Titulo>{soporte.titulo}</Titulo>
        {soporte.filas.map((fila) => (
          <Fila fila={fila} key={fila.nombre} />
        ))}
      </div>
    </Flotante>,
  ];

  return (
    <section className="bg-fondo-oscuro py-(--band) text-white" id="services" aria-labelledby="oferta">
      <div className="frame">
        <h2 className="mx-auto mb-[clamp(2.2rem,4.5vw,4rem)] max-w-[17em] text-center" id="oferta">
          {textos.titular}
        </h2>
        <div className="grid gap-5 apilado:block">
          {textos.pisos.map((piso, i) => {
            const estilo = PISOS[i];
            const pagina = ENLACES_PISOS[i];
            return (
              <article
                className={`flex flex-col overflow-clip rounded-marca text-marino [--cabeza:4.25rem] apilado:sticky apilado:top-[calc(0.75rem_+_var(--n)_*_var(--cabeza))] apilado:mb-[calc((3_-_var(--n))_*_var(--cabeza))] apilado:h-[min(calc(100svh_-_1.5rem_-_3_*_var(--cabeza)),33rem)] apilado:shadow-[0_-14px_30px_-10px_#0b1d394d] apilado:[--cabeza:3.5rem] ${estilo.piso}`}
                id={i === 3 ? 'support' : undefined}
                key={estilo.icono}
              >
                <h3
                  className={`flex h-(--cabeza) flex-none items-center gap-4 border-b border-solid px-[clamp(1.3rem,3vw,2.6rem)] [font-size:clamp(1.2rem,1.7vw,1.45rem)] leading-[1.2] ${estilo.cabeza}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={`size-7 ${estilo.imagen}`} src={`/assets/${estilo.icono}.svg`} width="32" height="32" alt="" />
                  {piso.titulo}
                </h3>
                <div className="grid flex-1 grid-cols-[1fr_1fr] items-center gap-[clamp(2rem,4.5vw,4.5rem)] px-[clamp(1.3rem,3vw,2.6rem)] py-[clamp(1.3rem,2.4vw,2.2rem)] max-[760px]:grid-cols-[minmax(0,1fr)]">
                  <div>
                    <p className="max-w-[26em] [font-size:clamp(1.1rem,1.45vw,1.35rem)] leading-[1.4] font-semibold tracking-[-0.02em] text-pretty">
                      {piso.texto}
                    </p>
                    <ul className="mt-[clamp(1.1rem,1.8vw,1.6rem)]">
                      {piso.puntos.map((punto) => (
                        <li className={`border-t border-solid py-[0.6rem] text-[0.95rem] leading-normal ${estilo.punto}`} key={punto}>
                          {punto}
                        </li>
                      ))}
                    </ul>
                    <a
                      className="mt-[0.5rem] inline-flex min-h-11 items-center gap-[0.6rem] font-bold underline decoration-1 underline-offset-[0.3em] hover:decoration-2"
                      href={pagina ? ruta(pagina, idioma) : '#contact'}
                      data-tipo={pagina ? undefined : TIPO_SOPORTE}
                    >
                      {piso.mas} <Icono id="i-derecha" />
                    </a>
                  </div>
                  <div className="grid place-items-center">{muestras[i]}</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
