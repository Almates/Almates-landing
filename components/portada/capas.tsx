import type { CSSProperties, ReactNode } from 'react';
import { Icono } from '@/components/ui/icono';
import type { HeroTextos } from '@/content/hero';
import { CapasVivas } from './capas-vivas';
import { Hilos } from './hilos';

type Textos = HeroTextos['capas'];

const vars = (valores: Record<string, string | number>) => valores as CSSProperties;

// Piezas que comparten varias capas.
const CARA = 'absolute inset-0 rounded-[1.1rem]';
const CAPA = 'absolute inset-0 [transform-style:preserve-3d] [transform:translateZ(calc(var(--n)*var(--hueco)*var(--g,1)))]';
const TITULO = 'font-bold leading-[1.3] tracking-[-0.01em]'; // h3 de las capas
const PEQUENO = 'block text-[0.8rem] leading-[1.35]'; // small de las capas

/** Tres cantos que dan grosor a la capa. */
function Cantos() {
  return (
    <>
      <i className={`${CARA} bg-(--canto) [transform:translateZ(-4px)]`} />
      <i className={`${CARA} bg-(--canto) [transform:translateZ(-8px)]`} />
      <i className={`${CARA} bg-(--canto) [transform:translateZ(-12px)]`} />
    </>
  );
}

function Tabla({ titulo, filas, oculta }: { titulo: string; filas: [string, string][]; oculta: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[0.6rem] border border-solid border-[#8ebeff38] bg-[#10274f] text-white ${oculta ? 'max-[720px]:hidden' : ''}`}
    >
      <b className="block bg-[#1d3f80] px-[0.8rem] py-[0.5rem] text-base leading-[1.4]">{titulo}</b>
      {filas.map(([nombre, estado]) => (
        <p
          key={nombre}
          className="flex justify-between gap-2 border-t border-solid border-[#8ebeff24] px-[0.8rem] py-[0.36rem] text-[0.88rem] leading-[1.4] whitespace-nowrap max-[720px]:px-[0.65rem] max-[720px]:last:hidden"
        >
          <span>{nombre}</span>
          <em className="text-cielo not-italic">{estado}</em>
        </p>
      ))}
    </div>
  );
}

const NODO =
  'absolute bottom-6 left-(--x) grid h-[132px] w-(--w) content-end rounded-[0.8rem] px-4 py-[0.9rem] max-[720px]:bottom-[18px] max-[720px]:h-[120px] max-[720px]:p-[0.8rem]';
const NODO_CLARO =
  'bg-white shadow-[0_0_0_1px_#0b1d3912,0_26px_26px_-14px_#17367a70] [transform:translateZ(calc(24px*var(--g,1)))]';
const NODO_ICONO = 'mb-auto h-7 w-7 text-cobalto';

function Nodo({ x, w, movil, oculto = false, icono, nombre, estado }: {
  x: number;
  w: number;
  /** Posición y ancho en el móvil, con `!` para ganar al estilo en línea (clases completas: Tailwind no lee clases armadas con texto). */
  movil?: string;
  oculto?: boolean;
  icono: ReactNode;
  nombre: string;
  estado: string;
}) {
  return (
    <div
      className={[
        NODO,
        NODO_CLARO,
        oculto && 'max-[720px]:hidden',
        movil,
      ]
        .filter(Boolean)
        .join(' ')}
      style={vars({ '--x': `${x}px`, '--w': `${w}px` })}
    >
      {icono}
      <b className="text-[1.06rem] leading-[1.35]">{nombre}</b>
      <span className="text-[0.88rem] leading-[1.4] text-pizarra">{estado}</span>
    </div>
  );
}

function Trazo({ d }: { d: string }) {
  return (
    <svg className={`i ${NODO_ICONO}`} viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  );
}

/** Casilla de una tarea: marcada (con el check) o vacía. */
function Casilla({ hecha }: { hecha: boolean }) {
  return (
    <i
      className={`grid h-[1.3rem] w-[1.3rem] flex-none place-items-center rounded-[0.35rem] border-2 border-solid ${hecha ? 'border-verde bg-verde text-white' : 'border-[#9db0c9]'}`}
    >
      {hecha && <Icono id="i-hecho" className="h-[0.85rem] w-[0.85rem] [stroke-width:3.2]" />}
    </i>
  );
}

const TAREA_B = 'block text-[0.92rem] leading-[1.35] font-[650]';
const COLUMNAS = 'max-[720px]:px-[1.2rem] max-[720px]:py-4 px-[1.4rem] py-[1.3rem]';
const HORAS = ['09', '10', '11', '12', '13'];
// Posición (hora de inicio y duración, en horas) y color de cada cita de la agenda.
const CITAS = [
  { de: 0.5, dura: 1, tono: 'bg-cobalto text-white' },
  { de: 2, dura: 0.95, tono: 'bg-[#bcd7ff] text-marino' },
  { de: 3.25, dura: 1, tono: 'bg-[#d9f1e8] text-[#063f31]' },
];
const ALTURAS = ['46%', '62%', '54%', '78%', '94%'];

/** Sistema abierto por capas: datos, conexiones e IA, e interfaz. Es decorativo. */
export function Capas({ textos }: { textos: Textos }) {
  const { datos, conexiones: con, interfaz: ui } = textos;
  return (
    <CapasVivas>
      <div className="[transform-style:preserve-3d] absolute top-1/2 left-[calc(50%_+_var(--dx,0px))] h-(--alto) w-(--ancho) [margin:calc(var(--alto)/-2)_calc(var(--ancho)/-2)] [transform:scale(var(--e))_rotateX(calc((var(--rx)_-_5*var(--py,0))*1deg))_rotateZ(calc((var(--rz)_+_6*var(--px,0))*1deg))]">
        <div className="absolute inset-[4%_2%_-4%] rounded-[3rem] bg-[#17367a] opacity-[0.38] blur-[46px] [transform:translateZ(calc(var(--hueco)*var(--g,1)*-1_-_70px))]" />

        <div className={`${CAPA} [--canto:#061228]`} style={vars({ '--n': -1 })}>
          <Cantos />
          <div
            className={`${CARA} grid grid-cols-[repeat(4,1fr)] items-end gap-[14px] px-[26px] py-[22px] [background:radial-gradient(circle_at_1px_1px,#8ebeff40_1px,transparent_1.6px)_0_0/23px_23px,linear-gradient(160deg,#16336a,var(--color-marino)_62%)] max-[720px]:grid-cols-[1fr_1fr] max-[720px]:gap-3 max-[720px]:p-[18px]`}
          >
            {datos.map((tabla, i) => (
              <Tabla key={tabla.titulo} {...tabla} oculta={i === 1 || i === 2} />
            ))}
          </div>
          <Hilos tipo="datos" />
        </div>

        <div className={`${CAPA} [--canto:#8fb2ea]`} style={vars({ '--n': 0 })}>
          <Cantos />
          <div className={`${CARA} bg-[linear-gradient(160deg,#eaf2ff,#c9ddfc_70%)] shadow-[inset_0_0_0_1px_#ffffffb3]`} />
          <Nodo x={26} w={144} movil="max-[720px]:[--x:16px]! max-[720px]:[--w:104px]!" icono={<Icono id="i-correo" className={NODO_ICONO} />} nombre={con.correo.nombre} estado={con.correo.estado} />
          <Nodo x={184} w={144} oculto icono={<Trazo d="M4 5h16v16H4zM4 10h16M8 2v5M16 2v5" />} nombre={con.calendario.nombre} estado={con.calendario.estado} />
          <div
            className={`${NODO} bg-cobalto text-white shadow-[0_34px_34px_-14px_#12379c99] [transform:translateZ(calc(52px*var(--g,1)))] max-[720px]:[--w:154px]! max-[720px]:[--x:130px]!`}
            style={vars({ '--x': '342px', '--w': '236px' })}
          >
            <svg className="i mb-auto h-7 w-7 fill-white text-white" viewBox="0 0 24 24">
              <path d="M12 3q1.200 7.800 9 9-7.800 1.200-9 9-1.200-7.800-9-9 7.800-1.200 9-9z" />
            </svg>
            <b className="text-[1.25rem] leading-[1.35] max-[720px]:text-[1.12rem]">{con.ia.nombre}</b>
            <span className="mt-[0.3rem] justify-self-start rounded-[0.3rem] bg-ambar-claro px-[0.6rem] py-[0.1rem] text-[0.88rem] leading-[1.4] font-semibold text-[#8a4b00] max-[720px]:px-[0.4rem] max-[720px]:text-[0.74rem] max-[720px]:whitespace-nowrap">
              {con.ia.estado}
            </span>
          </div>
          <Nodo x={592} w={144} oculto icono={<Trazo d="M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h5" />} nombre={con.documentos.nombre} estado={con.documentos.estado} />
          <Nodo x={750} w={144} movil="max-[720px]:[--x:294px]! max-[720px]:[--w:92px]!" icono={<Trazo d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />} nombre={con.api.nombre} estado={con.api.estado} />
          <Hilos tipo="conexiones" />
        </div>

        <div className={`${CAPA} [--canto:#a9bddb]`} style={vars({ '--n': 1 })}>
          <Cantos />
          <div className={`${CARA} overflow-hidden bg-white shadow-[inset_0_0_0_1px_#0b1d3914]`}>
            <div className="flex h-14 items-center gap-[1.6rem] bg-marino px-[1.6rem] text-[0.95rem] text-[#b9c9e2] max-[720px]:gap-[0.8rem] max-[720px]:px-[1.2rem]">
              <b className="text-white">{ui.barra.hoy}</b>
              <span className="max-[720px]:hidden">{ui.barra.agenda}</span>
              <span className="max-[720px]:hidden">{ui.barra.clientes}</span>
              <span className="max-[720px]:hidden">{ui.barra.mensajes}</span>
              <em className="mr-[132px] ml-auto rounded-[2rem] border border-solid border-[#ffffff40] px-[0.8rem] py-[0.15rem] text-[0.82rem] text-white not-italic max-[720px]:m-0">
                {ui.barra.ejemplo}
              </em>
            </div>
            <div className="grid h-[calc(100%_-_56px)] grid-cols-[290px_262px_1fr] max-[720px]:grid-cols-[100%]">
              <div className={`${COLUMNAS} max-[720px]:hidden`}>
                <h3 className={`${TITULO} text-base`}>{ui.tareas.titulo}</h3>
                {ui.tareas.lista.map((tarea) => (
                  <p key={tarea.titulo} className="flex gap-3 border-b border-solid border-linea py-4 last:border-0">
                    <Casilla hecha={tarea.hecha} />
                    <span>
                      <b className={TAREA_B}>{tarea.titulo}</b>
                      <small className={`${PEQUENO} text-pizarra`}>{tarea.detalle}</small>
                    </span>
                  </p>
                ))}
              </div>
              <div className={`${COLUMNAS} bg-nube`}>
                <h3 className={`${TITULO} text-base`}>{ui.agenda.titulo}</h3>
                <div className="relative mt-[0.9rem] [--hora:60px] max-[720px]:w-[204px]">
                  {HORAS.map((hora) => (
                    <time key={hora} className="block h-(--hora) border-t border-solid border-[#cfdae8] text-[0.8rem] leading-[1.7] text-pizarra">
                      {hora}
                    </time>
                  ))}
                  {ui.agenda.citas.map((cita, i) => (
                    <p
                      key={cita.nombre}
                      className={`absolute top-[calc(var(--de)*var(--hora))] right-0 left-[1.9rem] h-[calc(var(--dura)*var(--hora)_-_4px)] rounded-[0.45rem] px-[0.8rem] py-[0.6rem] max-[720px]:px-[0.7rem] max-[720px]:py-2 ${CITAS[i].tono}`}
                      style={vars({ '--de': CITAS[i].de, '--dura': CITAS[i].dura })}
                    >
                      <b className={`${TAREA_B} max-[720px]:text-base`}>{cita.nombre}</b>
                      <small className={PEQUENO}>{cita.detalle}</small>
                    </p>
                  ))}
                </div>
              </div>
              <div className={`${COLUMNAS} max-[720px]:hidden`}>
                <h3 className={`${TITULO} text-base`}>{ui.lado.titulo}</h3>
                <div className="mt-[1.1rem] mb-6 grid grid-cols-[repeat(5,25px)] grid-rows-[150px_auto] items-end gap-x-[0.7rem] gap-y-[0.35rem] text-center text-[0.8rem] text-pizarra">
                  {ALTURAS.map((altura, i) => (
                    <i
                      key={altura}
                      className={`h-(--h) rounded-[0.3rem_0.3rem_0_0] ${i === 4 ? 'bg-cobalto' : 'bg-cielo'}`}
                      style={vars({ '--h': altura })}
                    />
                  ))}
                  {ui.lado.dias.map((dia, i) => (
                    <span key={i}>{dia}</span>
                  ))}
                </div>
                <p className="flex w-[12.5rem] gap-[0.7rem] text-marino">
                  <Icono id="i-correo" className="mt-[0.1rem] text-cobalto" />
                  <span>
                    <b className={TAREA_B}>{ui.lado.aviso.titulo}</b>
                    <small className={`${PEQUENO} text-pizarra`}>{ui.lado.aviso.detalle}</small>
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="absolute top-[86px] left-[806px] h-[366px] w-[196px] rounded-[1.7rem] bg-[#0b1d39] opacity-20 blur-[26px] [transform:translate3d(-6px,14px,2px)_scale(0.94)] max-[720px]:hidden" />
          <div className="absolute top-[86px] left-[806px] h-[366px] w-[196px] rounded-[1.7rem] bg-marino p-[7px] shadow-[0_0_0_1px_#3a5078] [transform:translateZ(calc(96px*var(--g,1)))] max-[720px]:top-[92px] max-[720px]:left-[224px] max-[720px]:h-[356px] max-[720px]:w-[182px]">
            <div className="h-full overflow-hidden rounded-[1.3rem] bg-white px-[0.95rem] py-[0.8rem]">
              <time className="block text-[0.75rem] leading-[1.3] font-bold">10:24</time>
              <h3 className={`${TITULO} mt-[0.9rem] mb-[0.7rem] text-[1.15rem]`}>{ui.movil.saludo}</h3>
              <div className="mb-[0.6rem] rounded-[0.7rem] bg-[#e6f0ff] p-[0.8rem] *:block">
                <small className="text-[0.78rem] leading-[1.4] text-pizarra">{ui.movil.siguiente}</small>
                <b className="text-[1.02rem] leading-[1.4]">{ui.movil.nombre}</b>
                <span className="text-[0.78rem] leading-[1.4] text-pizarra">{ui.movil.detalle}</span>
                <em className="mt-[0.6rem] rounded-[0.4rem] bg-cobalto p-[0.35rem] text-center text-[0.85rem] leading-[1.4] font-bold text-white not-italic">
                  {ui.movil.entrar}
                </em>
              </div>
              {ui.movil.tareas.map((tarea, i) => (
                <p key={tarea} className="flex items-center gap-[0.55rem] py-[0.42rem] text-[0.84rem] leading-[1.3] whitespace-nowrap">
                  <Casilla hecha={i < 2} />
                  {tarea}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CapasVivas>
  );
}
