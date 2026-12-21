import type { CSSProperties, ReactNode } from 'react';
import { usos, type UsosTextos } from '@/content/usos';
import type { Idioma } from '@/lib/rutas';
import { UsosVivos } from './usos-vivos';

// Clase de cada tarjeta, en el orden de `filas`: fija su ancho en la rejilla, su luz y su mini interfaz (app/usos.css).
const CLASES = ['ux-reservas', 'ux-pedidos', 'ux-facturas', 'ux-solicitudes', 'ux-tienda', 'ux-control'] as const;
// Colores de los equipos y las áreas (los mismos que en la ventana del hero).
const COLORES = ['#3b6cf5', '#6d5cf2', '#0a8f6c'];

const color = (c: string) => ({ '--c': c }) as CSSProperties;

function Svg({ children, caja = 20 }: { children: ReactNode; caja?: number }) {
  return <svg viewBox={`0 0 ${caja} ${caja}`}>{children}</svg>;
}
const CORREO = (
  <Svg>
    <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
    <path d="m3 5.5 7 5 7-5" />
  </Svg>
);
const MESA = (
  <Svg>
    <rect x="3" y="4" width="14" height="13" rx="2" />
    <path d="M3 8h14M7 2.5v3M13 2.5v3" />
  </Svg>
);
const RESPUESTA = (
  <Svg>
    <path d="M8 5 3.5 9.5 8 14" />
    <path d="M4 9.5h7a5 5 0 0 1 5 5v1" />
  </Svg>
);
const HECHO = (
  <Svg>
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </Svg>
);
const DOCUMENTO = (
  <Svg>
    <path d="M5 2.5h6.5L15 6v11.5H5z" />
    <path d="M11 2.5V6.5h4" />
  </Svg>
);
const SINCRONIZA = (
  <Svg caja={24}>
    <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
    <path d="M4 3.5V8h4.5" />
    <path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" />
    <path d="M20 20.5V16h-4.5" />
  </Svg>
);

/** La mini interfaz de cada tarjeta. Los números que anima components/portada/usos-vivos.tsx salen de aquí. */
function Pantalla({ clase, p }: { clase: (typeof CLASES)[number]; p: UsosTextos['pantallas'] }) {
  switch (clase) {
    case 'ux-reservas':
      return (
        <div className="ux-pila">
          <p className="ux-fila" data-paso="0">
            <i>{CORREO}</i>
            {p.reservas.correo}
          </p>
          <p className="ux-fila" data-paso="1">
            <i>{MESA}</i>
            {p.reservas.reserva}
            <em>{p.reservas.estado}</em>
          </p>
          <p className="ux-fila" data-paso="2">
            <i>{RESPUESTA}</i>
            {p.reservas.respuesta}
          </p>
        </div>
      );
    case 'ux-pedidos':
      return (
        <>
          <div className="ux-hoja ux-hoja-atras" />
          <div className="ux-hoja">
            <p className="ux-hoja-cabeza">
              <i>{DOCUMENTO}</i>
              {p.pedidos.archivo}
              <small>{p.pedidos.estado}</small>
            </p>
            <ul>
              {p.pedidos.lineas.map((linea, i) => (
                <li key={linea.codigo}>
                  <span>{linea.pide}</span>
                  <small>×{linea.cantidad}</small>
                  <code>{linea.codigo}</code>
                  {i === p.pedidos.lineas.length - 1 && <em>{p.pedidos.revisar}</em>}
                </li>
              ))}
            </ul>
            <p className="ux-boton" data-hecho={p.pedidos.hecho}>
              {p.pedidos.boton}
            </p>
          </div>
        </>
      );
    case 'ux-facturas': {
      const importe = <b data-importe={p.facturas.importe}>{p.facturas.importe}</b>;
      return (
        <div className="ux-circulo">
          <div className="ux-campos">
            {p.facturas.campos.map((campo, i) => (
              <span style={{ '--i': i } as CSSProperties} key={campo}>
                {campo}
              </span>
            ))}
          </div>
          <p className="ux-cifra">
            {p.facturas.simboloDelante ? (
              <>
                <span>€</span>
                {importe}
              </>
            ) : (
              <>
                {importe}
                <span>€</span>
              </>
            )}
          </p>
          <p className="ux-vence">{p.facturas.detalle}</p>
          <span className="ux-aprobar">{HECHO}</span>
        </div>
      );
    }
    case 'ux-solicitudes':
      return (
        <div className="ux-bandeja">
          <p>{p.solicitudes.bandeja}</p>
          <ul>
            {p.solicitudes.lista.map((s, i) => (
              <li style={color(COLORES[i])} key={s.asunto}>
                <i>{CORREO}</i>
                <span>{s.asunto}</span>
                <em data-espera={p.solicitudes.clasificando}>{s.equipo}</em>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'ux-tienda':
      return (
        <>
          <p className="ux-venta">
            <i>{HECHO}</i>
            {p.tienda.venta}
          </p>
          <div className="ux-nodos">
            <p className="ux-nodo">
              <span>{p.tienda.tienda}</span>
              <small>{p.tienda.stock}</small>
              <b data-stock="">12</b>
            </p>
            <span className="ux-cable">
              <i />
            </span>
            <span className="ux-sync">{SINCRONIZA}</span>
            <span className="ux-cable ux-cable-b">
              <i />
            </span>
            <p className="ux-nodo">
              <span>{p.tienda.almacen}</span>
              <small>{p.tienda.stock}</small>
              <b data-stock="">12</b>
            </p>
          </div>
        </>
      );
    case 'ux-control':
      return (
        <>
          {p.control.hojas.map((hoja, i) => (
            <p className={`ux-xls ux-xls-${i}`} key={hoja}>
              <i />
              {hoja}
            </p>
          ))}
          <div className="ux-panel">
            <p className="ux-panel-cabeza">
              {p.control.panel}
              <small>{p.control.nota}</small>
            </p>
            <p className="ux-panel-dato">{p.control.dato}</p>
            <ul>
              {p.control.areas.map((area, i) => (
                <li style={color(COLORES[i])} key={area}>
                  <span>{area}</span>
                  <b data-dato="">{p.control.cifra}</b>
                </li>
              ))}
            </ul>
          </div>
        </>
      );
  }
}

/**
 * Usos: seis tareas en una rejilla de tarjetas oscuras sobre fondo claro. Cada una dice cómo queda con el sistema,
 * cómo se hacía a mano (tachado) y lleva una mini interfaz que se anima al pasar el ratón por encima
 * (components/portada/usos-vivos.tsx).
 */
export function Usos({ idioma }: { idioma: Idioma }) {
  const textos = usos[idioma];
  return (
    <section className="usos2" id="use-cases" aria-labelledby="usos-titulo">
      <UsosVivos />
      <div className="ux-luces" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="frame">
        <h2 className="max-w-[14em]" id="usos-titulo">
          {textos.titulo}
        </h2>
        <p className="mt-4 max-w-[34em] [font-size:clamp(1.02rem,1.3vw,1.2rem)] leading-[1.55] text-pizarra">{textos.lead}</p>
        <ul className="ux-rejilla">
          {textos.filas.map((fila, i) => (
            <li className={`ux-tarjeta ${CLASES[i]}`} style={{ '--n': i } as CSSProperties} key={fila.tarea}>
              <div className="ux-texto">
                <h3>{fila.tarea}.</h3> <p>{fila.sistema}</p>
              </div>
              <p className="ux-antes">
                <span>{textos.manual}</span> <s>{fila.manual}</s>
              </p>
              <div className="ux-pantalla" aria-hidden="true">
                <Pantalla clase={CLASES[i]} p={textos.pantallas} />
              </div>
            </li>
          ))}
          {/* Funde Reservas y Solicitudes en una sola pieza, con luz en la unión (app/usos.css, .ux-union). */}
          <li className="ux-union" aria-hidden="true">
            <i />
          </li>
        </ul>
        <p className="mt-[2.2rem]">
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
