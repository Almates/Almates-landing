import type { CSSProperties, ReactNode } from 'react';
import { Icono } from '@/components/ui/icono';
import { enlaces } from '@/content/enlaces';
import { hero } from '@/content/hero';
import { type Idioma } from '@/lib/rutas';
import { Cascada } from './cascada';

// Los dos enlaces del hero: botón azul al contacto y enlace a Usos en cristal oscuro.
const ENLACE =
  'inline-flex min-h-[3.35rem] items-center justify-center gap-[0.7rem] rounded-[0.375rem] px-[1.45rem] py-[0.8rem] ' +
  '[font:var(--at-button)] transition-[background-color,color,border-color] duration-200 forced-colors:border forced-colors:border-solid forced-colors:border-current';

// Colores de la ventana decorativa: áreas del equipo, columnas y avisos de la bandeja.
const AREAS = ['#3b6cf5', '#6d5cf2', '#0a8f6c'];
const COLUMNAS = ['#3b6cf5', '#0a8f6c', '#6d5cf2'];
const AVISOS = ['#3b6cf5', '#0a8f6c', '#6d5cf2', '#c86f06', '#8ebeff'];
const BARRAS = [38, 52, 46, 70, 92];

const color = (c: string) => ({ '--c': c }) as CSSProperties;

/** Portada: cascada de luz sobre negro, textos a la izquierda y la ventana de la aplicación donde choca la luz. */
export function Hero({ idioma }: { idioma: Idioma }) {
  const textos = hero[idioma];
  const v = textos.ventana;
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

      <div className="frame hero-copy relative pt-[calc(var(--bar)_+_clamp(3rem,9vh,6rem))] text-left">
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

      <div className="hx-marco">
        <div className="hx-app" aria-hidden="true" inert>
          <div className="hx-riel">
            <span className="hx-logo" />
            <span className="hx-medidor">75%</span>
            <span className="hx-icono" />
            <span className="hx-icono" />
            <span className="hx-icono" />
            <span className="hx-icono" />
          </div>
          <div className="hx-lado">
            <h4>{v.app}</h4>
            <ul>
              {v.nav.map((n, i) => (
                <li className={i === 0 ? 'activo' : undefined} key={n}>
                  {n}
                </li>
              ))}
            </ul>
            <p className="hx-equipo">{v.equipo}</p>
            <ul>
              {v.areas.map((n, i) => (
                <li className="hx-punto" style={color(AREAS[i])} key={n}>
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="hx-centro">
            <div className="hx-cabeza">
              <span>
                {v.ruta[0]} / <b>{v.ruta[1]}</b>
              </span>
              <span className="hx-muestra">{v.muestra}</span>
            </div>
            <h3>{v.titulo}</h3>
            <div className="hx-columnas">
              <div className="hx-col" style={color(COLUMNAS[0])}>
                <h5>{v.columnas[0]}</h5>
                {v.tareas.map((tarea) => (
                  <div className={tarea.hecha ? 'hx-tarjeta hecha' : 'hx-tarjeta'} key={tarea.titulo}>
                    <strong>{tarea.titulo}</strong>
                    <small>{tarea.detalle}</small>
                    <span className={`hx-etiqueta ${tarea.etiqueta.tipo}`}>{tarea.etiqueta.texto}</span>
                  </div>
                ))}
              </div>
              <div className="hx-col" style={color(COLUMNAS[1])}>
                <h5>{v.columnas[1]}</h5>
                {v.citas.map((cita) => (
                  <div className="hx-tarjeta" key={cita.nombre}>
                    <strong>{cita.nombre}</strong>
                    <small>{cita.detalle}</small>
                  </div>
                ))}
              </div>
              <div className="hx-col" style={color(COLUMNAS[2])}>
                <h5>{v.columnas[2]}</h5>
                <div className="hx-tarjeta">
                  <div className="hx-grafico">
                    {BARRAS.map((h, i) => (
                      <i style={{ '--h': `${h}%` } as CSSProperties} key={i} />
                    ))}
                  </div>
                  <div className="hx-dias">
                    {v.dias.map((d, i) => (
                      <span key={i}>{d}</span>
                    ))}
                  </div>
                </div>
                <div className="hx-tarjeta">
                  <strong>{v.aviso.titulo}</strong>
                  <small>{v.aviso.detalle}</small>
                </div>
              </div>
            </div>
          </div>
          <div className="hx-bandeja">
            <h4>
              {v.bandeja} <span>{v.todos}</span>
            </h4>
            {v.avisos.map((a, i) => (
              <div className="hx-aviso" key={a.nombre}>
                <i style={color(AVISOS[i])} />
                <div>
                  <strong>{a.nombre}</strong>
                  <small>{a.estado}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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
