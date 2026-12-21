import type { ReactNode } from 'react';
import { Icono } from '@/components/ui/icono';
import { enlaces } from '@/content/enlaces';
import { hero } from '@/content/hero';
import { type Idioma } from '@/lib/rutas';
import { Cascada } from './cascada';
import { VentanaHero } from './ventana-hero';

// Los dos enlaces del hero: botón azul al contacto y enlace a Usos en cristal oscuro.
const ENLACE =
  'inline-flex min-h-[3.35rem] items-center justify-center gap-[0.7rem] rounded-[0.375rem] px-[1.45rem] py-[0.8rem] ' +
  '[font:var(--at-button)] transition-[background-color,color,border-color] duration-200 forced-colors:border forced-colors:border-solid forced-colors:border-current';

/** Portada: la primera pantalla es de los textos y la cascada de luz; la ventana de la aplicación, donde choca la
    luz, empieza justo debajo y ocupa casi otra pantalla. */
export function Hero({ idioma }: { idioma: Idioma }) {
  const textos = hero[idioma];
  const o = textos.oculto;
  const servicios = enlaces[idioma].servicios;
  return (
    <section className="hx-hero relative isolate z-1 overflow-clip bg-[#050506] pb-14 text-white" id="home" aria-labelledby="titular">
      <Cascada />
      {/* Capa escondida: piezas tenues a los dos lados del haz. A la izquierda, una fila sobre el titular y otra bajo
          los botones (la del medio queda vacía tras el texto); a la derecha, tarjetas que la luz tapa donde brilla. */}
      <div className="hx-oculto" aria-hidden="true">
        <div className="hx-rejilla hx-izq">
          <Celda>
            <p className="hx-g hx-buscar">
              <i />
              {o.buscar}
              <kbd>⌘K</kbd>
            </p>
          </Celda>
          <Celda>
            <p className="hx-g hx-grupo">
              <Caras />
            </p>
          </Celda>
          <Celda>
            <Formato />
          </Celda>
          <Celda />
          <Celda />
          <Celda />
          <Celda>
            <p className="hx-g hx-sync">
              <i />
              {o.sincronizado}
            </p>
          </Celda>
          <Celda>
            <p className="hx-g hx-ia">
              <i />
              {o.borrador}
            </p>
          </Celda>
          <Celda>
            <p className="hx-g hx-aviso2">
              <i />
              {o.revision}
            </p>
          </Celda>
        </div>
        <div className="hx-rejilla hx-der">
          <Celda>
            <p className="hx-g hx-aviso2">
              <i />
              {o.mencion}
            </p>
          </Celda>
          <Celda>
            <p className="hx-g hx-fecha">
              <b>{o.fecha}</b>
              <small>{o.cita}</small>
            </p>
          </Celda>
          <Celda>
            <div className="hx-g hx-tarjeta2">
              <strong>{o.pedido}</strong>
              <span>
                {o.etiquetas.map((e) => (
                  <em key={e}>{e}</em>
                ))}
              </span>
              <small>
                <i />
                {o.avance}
              </small>
            </div>
          </Celda>
          <Celda>
            <p className="hx-g hx-grupo">
              <Caras />
            </p>
          </Celda>
          <Celda>
            <div className="hx-g hx-doc">
              <strong>{o.documento}</strong>
              <small>{o.estado}</small>
            </div>
          </Celda>
          <Celda>
            <ul className="hx-g hx-lista2">
              {o.lista.map((x) => (
                <li key={x}>
                  <i />
                  {x}
                </li>
              ))}
            </ul>
          </Celda>
        </div>
      </div>

      <div className="frame hero-copy relative flex min-h-[calc(100svh_+_2rem)] flex-col justify-center pt-(--bar) pb-[clamp(2rem,6vh,4rem)] text-left">
        <div className="hx-vidrio" aria-hidden="true" />
        <h1 id="titular">
          {textos.titulo.linea1}
          <br />
          {textos.titulo.linea2} <span className="whitespace-nowrap">{textos.titulo.resalte}</span>
        </h1>
        <p className="lead mt-[1.4rem] max-w-[29em] [font-size:clamp(1.02rem,1.25vw,1.18rem)] leading-[1.55] text-[#a3a8b3]">{textos.lead}</p>
        <div className="hero-actions mt-[2.2rem] flex flex-wrap justify-start gap-[0.85rem] max-[400px]:*:flex-[1_1_100%]">
          <a className={`group bg-cobalto text-white hover:bg-[#1440c4] ${ENLACE}`} href="#contact">
            {textos.cta}{' '}
            <Icono id="i-derecha" className="transition-transform duration-300 ease-salida group-hover:translate-x-[3px]" />
          </a>
          <a
            className={`border border-solid border-[#ffffff2e] bg-[#ffffff0a] text-white hover:border-[#ffffff66] hover:bg-[#ffffff14] ${ENLACE}`}
            href="#use-cases"
          >
            {textos.usos}
          </a>
        </div>
      </div>

      <VentanaHero v={textos.ventana} />

      <div className="frame hx-pie">
        <p>{textos.pie}</p>
        <ul>
          <li>{servicios.software}</li>
          <li>{servicios.integracion}</li>
          <li>{servicios.automatizacion}</li>
          <li>{servicios.soporte}</li>
        </ul>
      </div>
    </section>
  );
}

/** Celda de la rejilla de la capa escondida: centra su pieza y dibuja sus líneas. */
function Celda({ children }: { children?: ReactNode }) {
  return <div className="hx-celda">{children}</div>;
}

/** Avatares con iniciales de un equipo inventado. */
function Caras() {
  return (
    <span className="hx-caras">
      <i>MG</i>
      <i>IS</i>
      <i>AL</i>
      <b>+3</b>
    </span>
  );
}

/** Barra de formato de un editor de texto. */
function Formato() {
  return (
    <p className="hx-g hx-formato">
      <b>B</b>
      <i>I</i>
      <u>U</u>
      <s>S</s>
      <span>@</span>
    </p>
  );
}
