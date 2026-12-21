'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { useReducedMotion } from 'motion/react';
import { Icono } from '@/components/ui/icono';
import type { CasoDemo, DemoTextos, PedidoDemo } from '@/content/demo';
import { marcarDemoLista, useDemoLista } from '@/lib/demo-lista';
import { formatear, formatoDinero } from '@/lib/formato';
import type { Idioma } from '@/lib/rutas';
import { Mando, Puntero, Subtitulo, Vuelos, useRecorrido } from './recorrido';

/*
 * Demo de pedidos con datos de ejemplo (antes dist/demo.js). No carga archivos, no llama a ningún servicio y no guarda nada.
 *
 * Como en la web estática, cada vez que se pinta un paso se crean de nuevo la cola, el documento, la ficha y el total
 * (aquí con `key={version}`): así vuelven a sonar las animaciones de entrada y no quedan restos de lo que el recorrido
 * automático cambia a mano en esos nodos (opacidad, clases `leida` y `duda`, el total que va sumando).
 * Las clases `app`, `hoja`, `haz`, `correo`, `vacia`, `lineas`, `marcada`, `hay`, `falta`, `decision`, `controles`,
 * `hecho-titulo`, `destinos`, `respuesta`, `registro-demo` y `app-resumen` las buscan recorrido.tsx y globals.css.
 */

type Clave = 'lectura' | 'control';
export type Vista = 'documento' | 'pedido';
interface EstadoPedido {
  etapa: number;
  lectura: number;
  control: number;
}
interface Modelo {
  estado: EstadoPedido[];
  actual: number;
}
interface Pintura {
  modelo: Modelo;
  vista: Vista;
  /** Activa las animaciones de entrada. Al cambiar una opción solo se actualizan los datos. */
  entra: boolean;
  version: number;
  aviso: string;
}

/** Lo que el recorrido automático necesita para mover la aplicación por su cuenta. */
export interface ControlDemo {
  dinero: Intl.NumberFormat;
  verVista(nombre: Vista): void;
  total(): number;
  etapa(): number;
  /** Coloca el pedido 1052 en una etapa, sin animación ni desplazamiento. */
  poner(etapa: number, decisiones?: Partial<Record<Clave, number>>): void;
  elegir(clave: Clave, opcion: number): void;
  /** Con el recorrido en marcha, los pasos de arriba saltan a su escena en lugar de ir a la etapa. */
  alPulsarPaso: ((i: number) => void) | null;
}

/** Nodos fijos de la demo. Los que se crean en cada paso se buscan dentro de `app`. */
export interface NodosDemo {
  raiz: RefObject<HTMLDivElement | null>;
  app: RefObject<HTMLDivElement | null>;
  lente: RefObject<HTMLDivElement | null>;
  cuerpo: RefObject<HTMLDivElement | null>;
  cola: RefObject<HTMLUListElement | null>;
  visor: RefObject<HTMLDivElement | null>;
  ficha: RefObject<HTMLDivElement | null>;
  avanzar: RefObject<HTMLButtonElement | null>;
  volver: RefObject<HTMLButtonElement | null>;
  pasos: RefObject<(HTMLButtonElement | null)[]>;
  subtitulo: RefObject<HTMLDivElement | null>;
  puntero: RefObject<HTMLDivElement | null>;
  aro: RefObject<HTMLElement | null>;
  flecha: RefObject<SVGSVGElement | null>;
  vuelos: RefObject<Map<number, HTMLDivElement>>;
}

const cn = (...partes: (string | false | null | undefined)[]) => partes.filter(Boolean).join(' ');
const indice = (i: number) => ({ '--i': i }) as CSSProperties;

const modeloInicial = (n: number): Modelo => ({
  estado: Array.from({ length: n }, () => ({ etapa: 0, lectura: 0, control: 0 })),
  actual: 0,
});
const copiar = (modelo: Modelo): Modelo => ({ actual: modelo.actual, estado: modelo.estado.map((e) => ({ ...e })) });

function calcular(pedidos: PedidoDemo[], modelo: Modelo, i = modelo.actual) {
  const pedido = pedidos[i];
  const { etapa, lectura, control } = modelo.estado[i];
  const lineas = pedido.lineas.map((linea) => ({ espera: 0, ...linea }));
  const elegidas = [];
  for (const [clave, opcion, desde] of [
    ['lectura', lectura, 1],
    ['control', control, 2],
  ] as const) {
    const caso = pedido[clave];
    if (!caso || etapa < desde) continue;
    const elegida = caso.opciones[opcion];
    Object.assign(lineas[caso.linea], elegida.cambia);
    elegidas.push(elegida);
  }
  return {
    lineas,
    elegidas,
    total: lineas.reduce((suma, l) => suma + l.cantidad * l.precio, 0),
    unidades: lineas.reduce((suma, l) => suma + l.cantidad, 0),
    espera: lineas.reduce((suma, l) => suma + l.espera, 0),
  };
}
type Datos = ReturnType<typeof calcular>;

/** La duda o incidencia que espera a la persona en la etapa actual del pedido, si la hay. */
function pendiente(pedidos: PedidoDemo[], modelo: Modelo, i = modelo.actual): CasoDemo | undefined {
  const clave = ([null, 'lectura', 'control', null] as const)[modelo.estado[i].etapa];
  return clave ? pedidos[i][clave] : undefined;
}

// Estilos que comparten varias piezas (reglas .app h3, .app small, .app th y :not(:first-child) de dist/demo.css).
const H3 = 'leading-[1.3] tracking-[-0.025em]';
const PEQUENO = 'text-[0.9rem] text-pizarra';
const TH = 'font-medium text-[0.9rem] text-pizarra text-left';
const DERECHA = 'text-right';
const TONOS = {
  nuevo: 'text-cobalto bg-[#d5e3ff]',
  bien: 'text-verde bg-[#e2f5ee]',
  ojo: 'text-[#8a4b00] bg-ambar-claro',
};
const BOTON_PIE =
  'items-center justify-center gap-[0.6rem] min-h-12 px-[1.35rem] py-[0.6rem] rounded-[0.375rem] [font:var(--at-button)] ' +
  '[transition:background_0.2s] max-[560px]:px-[0.8rem]';

export function DemoCliente({ textos, idioma }: { textos: DemoTextos; idioma: Idioma }) {
  const { pedidos } = textos;
  const reduce = useReducedMotion();
  const quieto = useRef(false);
  useEffect(() => {
    quieto.current = Boolean(reduce);
  }, [reduce]);

  const raiz = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const lente = useRef<HTMLDivElement>(null);
  const cuerpo = useRef<HTMLDivElement>(null);
  const cola = useRef<HTMLUListElement>(null);
  const visor = useRef<HTMLDivElement>(null);
  const ficha = useRef<HTMLDivElement>(null);
  const avanzar = useRef<HTMLButtonElement>(null);
  const volver = useRef<HTMLButtonElement>(null);
  const pasos = useRef<(HTMLButtonElement | null)[]>([]);
  const subtitulo = useRef<HTMLDivElement>(null);
  const punteroRef = useRef<HTMLDivElement>(null);
  const aroRef = useRef<HTMLElement>(null);
  const flechaRef = useRef<SVGSVGElement>(null);
  const vuelosRef = useRef(new Map<number, HTMLDivElement>());
  const [nodos] = useState<NodosDemo>(() => ({
    raiz,
    app,
    lente,
    cuerpo,
    cola,
    visor,
    ficha,
    avanzar,
    volver,
    pasos,
    subtitulo,
    puntero: punteroRef,
    aro: aroRef,
    flecha: flechaRef,
    vuelos: vuelosRef,
  }));
  // El modelo vive en una referencia para que el recorrido lea y cambie la demo sin esperar a un nuevo render,
  // como el script original. Cada `pintar` lo copia al estado de React.
  const modelo = useRef<Modelo>(modeloInicial(pedidos.length));
  const vista = useRef<Vista>('documento');
  const [pintura, setPintura] = useState<Pintura>(() => ({
    modelo: modeloInicial(pedidos.length),
    vista: 'documento',
    entra: false,
    version: 0,
    aviso: '',
  }));

  // Las funciones solo leen referencias, así que se crean una vez.
  const [demo] = useState(() => {
    const dinero = formatoDinero(idioma);
    const altoCabecera = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    function pintar(entrada = false, aviso?: string) {
      const copia = copiar(modelo.current);
      flushSync(() =>
        setPintura((antes) => ({
          modelo: copia,
          vista: vista.current,
          entra: entrada && !quieto.current,
          version: antes.version + 1,
          aviso: aviso ?? antes.aviso,
        })),
      );
    }
    function verVista(nombre: Vista) {
      vista.current = nombre;
      flushSync(() => setPintura((antes) => ({ ...antes, vista: nombre })));
    }
    function ir(etapa: number) {
      const foco = document.activeElement;
      const m = modelo.current;
      m.estado[m.actual].etapa = etapa;
      vista.current = etapa ? 'pedido' : 'documento';
      const aviso = `${formatear(textos.aviso, etapa + 1)} ${textos.pasos.nombres[etapa]}. ${pendiente(pedidos, m)?.titulo ?? ''}`;
      pintar(true, aviso);
      const raizActual = raiz.current;
      if (foco === volver.current && volver.current?.hidden) avanzar.current?.focus({ preventScroll: true });
      // La explicación del paso actual siempre queda a la vista.
      if (raizActual && raizActual.getBoundingClientRect().top < altoCabecera()) {
        raizActual.scrollIntoView({ block: 'start', behavior: quieto.current ? 'instant' : 'smooth' });
      }
    }
    function abrir(i: number) {
      modelo.current.actual = i;
      ir(modelo.current.estado[i].etapa);
    }

    const control: ControlDemo = {
      dinero,
      verVista,
      alPulsarPaso: null,
      total: () => calcular(pedidos, modelo.current).total,
      etapa: () => modelo.current.estado[modelo.current.actual].etapa,
      poner(etapa, decisiones = {}) {
        modelo.current.actual = 0;
        Object.assign(modelo.current.estado[0], { lectura: 0, control: 0 }, decisiones, { etapa });
        vista.current = etapa ? 'pedido' : 'documento';
        pintar();
      },
      elegir(clave, opcion) {
        const m = modelo.current;
        m.estado[m.actual][clave] = opcion;
        pintar();
      },
    };

    return {
      control,
      dinero,
      avanzar() {
        const m = modelo.current;
        const { etapa } = m.estado[m.actual];
        if (etapa < 3) return ir(etapa + 1);
        const siguiente = m.estado.findIndex((e) => e.etapa < 3);
        if (siguiente < 0) m.estado.forEach((e) => Object.assign(e, { etapa: 0, lectura: 0, control: 0 }));
        abrir(Math.max(0, siguiente));
      },
      volver() {
        const m = modelo.current;
        const { etapa } = m.estado[m.actual];
        ir(etapa === 3 ? 0 : etapa - 1);
      },
      pulsarPaso: (i: number) => (control.alPulsarPaso ?? ir)(i),
      verVista,
      abrirDesdeCola(i: number) {
        abrir(i);
        cola.current?.querySelector<HTMLButtonElement>(`[data-pedido="${i}"]`)?.focus({ preventScroll: true });
      },
      cambiarOpcion(clave: Clave, valor: number) {
        const m = modelo.current;
        m.estado[m.actual][clave] = valor;
        pintar();
        ficha.current?.querySelector<HTMLInputElement>(`[name="${clave}"]:checked`)?.focus({ preventScroll: true });
      },
      // Al señalar una línea se marca la misma línea en el documento y en el pedido.
      enlazar(destino: EventTarget | null, dentro: boolean) {
        const linea = dentro ? (destino as Element | null)?.closest<HTMLElement>('[data-linea]')?.dataset.linea : undefined;
        app.current
          ?.querySelectorAll<HTMLElement>('[data-linea]')
          .forEach((fila) => fila.classList.toggle('enlazada', fila.dataset.linea === linea));
      },
    };
  });

  const recorrido = useRecorrido({ textos, control: demo.control, nodos, reduce });
  const { auto } = recorrido.ui;

  // Con la demo montada aparecen la sección y sus enlaces del menú y del hero.
  useEffect(() => marcarDemoLista(), []);

  const { modelo: m, version, entra } = pintura;
  const pedido = pedidos[m.actual];
  const { etapa } = m.estado[m.actual];
  const datos = calcular(pedidos, m);
  const caso = pendiente(pedidos, m);
  const accion = [textos.pie.leer, caso ? textos.pie.confirmar : textos.pie.comprobar, textos.pie.aprobar, textos.pie.otro][etapa];
  const alto = auto ? 'min-h-[29rem]' : 'max-[820px]:min-h-[25rem]';

  return (
    <div
      id="ejemplo"
      ref={raiz}
      className="scroll-mt-[1.1rem] [perspective:1400px]"
    >
      <Mando textos={textos.mando} ui={recorrido.ui} alModo={recorrido.alModo} alPausa={recorrido.alPausa} />
      <ol
        className={cn(
          'mb-[1.4rem] grid grid-cols-4 gap-5 max-[820px]:relative max-[820px]:gap-2 max-[820px]:pb-[0.2rem]',
          auto ? 'max-[820px]:mb-3' : 'max-[820px]:mb-4',
        )}
        aria-label={textos.pasos.grupo}
      >
        {textos.pasos.nombres.map((nombre, i) => {
          const actual = i === etapa;
          return (
            <li key={nombre}>
              <button
                ref={(nodo) => {
                  pasos.current[i] = nodo;
                }}
                type="button"
                className={cn(
                  'flex h-full w-full flex-col justify-start border-t-[3px] pt-4 text-left [transition:border-color_0.3s]',
                  'max-[820px]:h-[2.4rem] max-[820px]:p-0',
                  actual ? 'border-t-cobalto' : i < etapa ? 'border-t-marino' : 'border-t-[#c3d0e0] hover:border-t-marino',
                  actual && auto && '[border-image:linear-gradient(90deg,var(--color-cobalto)_var(--avance,0%),#c3d0e0_0)_1]',
                )}
                aria-label={nombre}
                aria-current={actual ? 'step' : undefined}
                onClick={() => demo.pulsarPaso(i)}
              >
                <b
                  className={cn(
                    'block text-[1.1rem] leading-[1.35] tracking-[-0.02em] max-[820px]:absolute max-[820px]:inset-[0.9rem_0_auto]',
                    actual ? 'text-cobalto max-[820px]:pointer-events-none' : 'max-[820px]:invisible',
                  )}
                >
                  {nombre}
                </b>
              </button>
            </li>
          );
        })}
      </ol>
      <div
        ref={app}
        className={cn(
          'app relative origin-top overflow-clip rounded-[0.9rem] bg-white text-[1rem] leading-[1.45]',
          'shadow-[0_0_0_1px_#0b1d3917,0_45px_80px_-35px_#0b1d3980] [transform:rotateX(var(--tilt,0deg))_scale(var(--scale,1))] motion-reduce:transform-none',
          auto && 'cursor-pointer',
        )}
        role="group"
        aria-label={textos.app.grupo}
        data-etapa={etapa}
        data-vista={pintura.vista}
        onClick={recorrido.alClicApp}
        onPointerOver={(evento) => demo.enlazar(evento.target, true)}
        onPointerLeave={(evento) => demo.enlazar(evento.target, false)}
      >
        <div className="flex items-center justify-between gap-[1.1rem] bg-marino px-6 py-[0.6rem] text-white">
          <b>{formatear(textos.pie.titulo, pedido.id)}</b>
          <div className="rounded-2xl border border-[#ffffff3d] px-[0.65rem] py-[0.2rem] text-[0.82rem]">{textos.app.ejemplo}</div>
        </div>
        <div
          ref={lente}
          className={cn(
            auto &&
              'relative h-[clamp(19rem,100svh_-_26rem,29rem)] overflow-hidden max-[820px]:h-[clamp(18rem,100svh_-_27.2rem,29rem)]',
          )}
        >
          <div
            ref={cuerpo}
            className={cn(
              'grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] *:min-w-0 max-[820px]:block',
              auto ? 'min-h-full origin-top-left grid-rows-[1fr]' : 'min-h-[30rem] grid-rows-[auto_1fr]',
            )}
            inert={auto}
          >
            <ul
              ref={cola}
              className={cn(
                auto
                  ? 'hidden'
                  : 'col-span-full grid grid-cols-3 gap-2 border-b border-linea p-[0.6rem] max-[820px]:grid-cols-[repeat(3,max-content)] max-[820px]:overflow-x-auto max-[820px]:[scrollbar-width:none]',
                (etapa === 1 || etapa === 2) && 'max-[560px]:hidden',
              )}
              aria-label={textos.app.cola}
              onClick={(evento) => {
                const boton = (evento.target as Element).closest<HTMLButtonElement>('button');
                if (boton) demo.abrirDesdeCola(Number(boton.dataset.pedido));
              }}
            >
              {pedidos.map((p, i) => {
                const e = m.estado[i];
                const [texto, tono] =
                  e.etapa === 3
                    ? [textos.estados.aprobado, 'bien' as const]
                    : pendiente(pedidos, m, i)
                      ? [textos.estados.porRevisar, 'ojo' as const]
                      : e.etapa
                        ? [textos.estados.sinDudas, 'bien' as const]
                        : [textos.estados.nuevo, 'nuevo' as const];
                const pulsado = i === m.actual;
                return (
                  <li key={`${version}-${p.id}`}>
                    <button
                      type="button"
                      className={cn(
                        'flex min-h-11 w-full items-center justify-between gap-2 rounded-[0.45rem] px-[0.9rem] py-2 text-left [transition:background_0.2s]',
                        pulsado ? 'bg-[#e3ecfc]' : 'hover:bg-nube',
                      )}
                      data-pedido={i}
                      aria-pressed={pulsado}
                    >
                      <b>{p.cliente}</b>
                      <em
                        className={cn(
                          'rounded-[0.25rem] px-2 py-[0.1rem] text-[0.82rem] font-semibold whitespace-nowrap not-italic',
                          TONOS[tono],
                        )}
                      >
                        {texto}
                      </em>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div
              className={cn(
                'hidden',
                !auto && 'max-[820px]:flex max-[820px]:gap-[0.35rem] max-[820px]:border-b max-[820px]:border-linea max-[820px]:p-[0.6rem]',
              )}
              role="group"
              aria-label={textos.app.vista}
            >
              {(['documento', 'pedido'] as const).map((valor) => (
                <button
                  key={valor}
                  type="button"
                  className={cn(
                    'min-h-11 flex-1 rounded-[0.375rem] font-semibold',
                    pintura.vista === valor && 'bg-marino text-white',
                  )}
                  value={valor}
                  aria-pressed={pintura.vista === valor}
                  onClick={() => demo.verVista(valor)}
                >
                  {valor === 'documento'
                    ? etapa === 3
                      ? textos.vistas.historial
                      : textos.vistas.documento
                    : etapa === 3
                      ? textos.vistas.resultado
                      : textos.vistas.pedido}
                </button>
              ))}
            </div>
            <div
              ref={visor}
              className={cn('bg-[#e6edf6] p-7 max-[560px]:px-3 max-[560px]:py-4', alto, pintura.vista === 'pedido' && 'max-[820px]:hidden')}
              role="region"
              aria-label={textos.app.visor}
            >
              <Fragment key={version}>
                {etapa === 3 ? (
                  <Registro textos={textos} pedido={pedido} datos={datos} entra={entra} />
                ) : (
                  <Documento textos={textos} pedido={pedido} etapa={etapa} entra={entra} />
                )}
              </Fragment>
            </div>
            <div
              ref={ficha}
              className={cn(
                'px-8 py-7 max-[820px]:px-4 max-[820px]:py-5 apretado:flex apretado:flex-col',
                alto,
                // Gana a `apretado:flex`, que Tailwind escribe después que las variantes max-*.
                pintura.vista === 'documento' && 'max-[820px]:hidden!',
              )}
              role="region"
              aria-label={textos.app.ficha}
              onChange={(evento) => {
                const campo = evento.target as HTMLInputElement;
                demo.cambiarOpcion(campo.name as Clave, Number(campo.value));
              }}
            >
              <Fragment key={version}>
                <Ficha textos={textos} pedido={pedido} datos={datos} etapa={etapa} caso={caso} elegida={m.estado[m.actual]} entra={entra} auto={auto} dinero={demo.dinero} />
              </Fragment>
            </div>
          </div>
          <Vuelos vuelos={recorrido.vuelos} nodosRef={vuelosRef} />
        </div>
        <Subtitulo ref={subtitulo} auto={auto} />
        <div
          className={cn(
            'relative flex items-center gap-3 border-t border-linea bg-white px-6 py-[0.7rem] max-[820px]:px-4 max-[820px]:py-3',
            !auto && 'apretado:sticky apretado:bottom-0',
          )}
          inert={auto}
        >
          <div className="app-resumen mr-auto max-[560px]:hidden">
            {etapa > 0 && (
              <Fragment key={version}>
                <span className="block text-[0.82rem] text-pizarra">{textos.pie.total}</span>
                <b className="text-[1.1rem] tracking-[-0.02em] tabular-nums">{demo.dinero.format(datos.total)}</b>
              </Fragment>
            )}
          </div>
          <button
            ref={volver}
            type="button"
            className={cn(BOTON_PIE, auto ? 'hidden' : 'inline-flex', 'hover:bg-nube')}
            hidden={etapa === 0}
            onClick={demo.volver}
          >
            {etapa === 3 ? textos.pie.repetir : textos.pie.atras}
          </button>
          <button
            ref={avanzar}
            type="button"
            className={cn(BOTON_PIE, 'inline-flex bg-cobalto text-white hover:bg-marino max-[560px]:flex-1')}
            onClick={demo.avanzar}
          >
            <span>{accion}</span>
            <Icono id="i-derecha" className="max-[560px]:hidden" />
          </button>
        </div>
        <p className="oculto" role="status">
          {pintura.aviso}
        </p>
        <Puntero textos={textos.recorrido} raizRef={punteroRef} aroRef={aroRef} flechaRef={flechaRef} auto={auto} />
      </div>
      <p className="mt-[1.4rem] text-[0.95rem] text-pizarra">
        {textos.nota.texto}{' '}
        <a className="font-semibold text-cobalto underline underline-offset-[0.2em]" href="#contact">
          {textos.nota.enlace}
        </a>
      </p>
    </div>
  );
}

/** La sección entera: sigue con `hidden` hasta que la demo está montada, como en la web estática. */
export function SeccionDemo({ children }: { children: ReactNode }) {
  const lista = useDemoLista();
  return (
    <section className="overflow-clip bg-white py-(--band)" id="demo" aria-labelledby="demo-titulo" hidden={!lista}>
      {children}
    </section>
  );
}

interface PiezaProps {
  textos: DemoTextos;
  pedido: PedidoDemo;
  entra: boolean;
}

/** Correo y documento del cliente (etapas 0 a 2). */
function Documento({ textos, pedido, etapa, entra }: PiezaProps & { etapa: number }) {
  const duda = pedido.lectura?.linea;
  const t = textos.documento;
  return (
    <>
      <h3 className={cn('correo mb-[1.2rem] flex items-center gap-[0.6rem] text-[1.2rem]', H3)}>
        <Icono id="i-correo" className="text-cobalto" />
        {formatear(t.correo, pedido.contacto)}
      </h3>
      <div className="hoja relative overflow-hidden rounded-[2px] bg-white px-6 pt-[1.6rem] pb-8 shadow-[0_14px_30px_-18px_#0b1d3980] max-[560px]:px-[0.9rem] max-[560px]:py-5">
        <b className="block border-b-2 border-marino pb-[0.9rem] text-[1.15rem] tracking-[-0.03em]">{pedido.cliente}</b>
        <table className="w-full border-collapse tabular-nums">
          <caption className="oculto">{t.descripcion}</caption>
          <thead className="oculto">
            <tr>
              <th className={TH} scope="col">
                {t.articulo}
              </th>
              <th className={cn(TH, DERECHA)} scope="col">
                {t.unidades}
              </th>
            </tr>
          </thead>
          <tbody>
            {pedido.lineas.map((linea, i) => (
              <tr
                key={i}
                data-linea={i}
                style={indice(i)}
                className={cn(
                  etapa > 0 && 'leida',
                  etapa === 1 && i === duda && 'duda',
                  entra && etapa === 1 && 'animate-[leida_0.3s_calc(0.45s_+_var(--i)_*_0.17s)_backwards]',
                )}
              >
                <td className="border-b border-[#e3e9f1] px-[0.4rem] py-[0.85rem] align-top">{linea.pide}</td>
                <td className={cn('border-b border-[#e3e9f1] px-[0.4rem] py-[0.85rem] align-top', DERECHA)}>{linea.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <i
          className={cn(
            'haz absolute inset-[0_0_auto] h-20 border-b-2 border-cobalto bg-[linear-gradient(#174edd00,#174edd2e)]',
            entra && etapa === 1 ? 'block animate-[haz_1.5s_0.1s_both_cubic-bezier(0.45,0,0.4,1)]' : 'hidden',
          )}
          aria-hidden="true"
        />
      </div>
    </>
  );
}

/** Historial de quién hizo qué (etapa 3). */
function Registro({ textos, pedido, datos, entra }: PiezaProps & { datos: Datos }) {
  const t = textos.registro;
  const entradas: [string, string, boolean][] = [
    [t.ia, t.lee, false],
    ...(pedido.lectura ? [[t.tu, datos.elegidas[0].registro, true] as [string, string, boolean]] : []),
    [t.sistema, t.comprueba, false],
    ...(pedido.control ? [[t.tu, datos.elegidas.at(-1)!.registro, true] as [string, string, boolean]] : []),
    [t.tu, t.apruebas, true],
  ];
  return (
    <div className="registro-demo">
      <h3 className={cn('text-[1.2rem]', H3)}>{t.titulo}</h3>
      <ol className="mt-[1.3rem]">
        {entradas.map(([quien, texto, persona], i) => (
          <li
            key={i}
            style={indice(i)}
            className={cn(
              "relative flex flex-col pb-[1.2rem] pl-[1.6rem] before:absolute before:top-[0.4rem] before:left-0 before:size-[0.65rem] before:rounded-full before:content-['']",
              "not-last:after:absolute not-last:after:top-[1.25rem] not-last:after:bottom-[-0.15rem] not-last:after:left-[0.27rem] not-last:after:w-[2px] not-last:after:bg-[#c0cddd] not-last:after:content-['']",
              persona ? 'before:bg-cobalto' : 'before:bg-[#7f93ad]',
              entra && 'animate-[aparece_0.45s_calc(0.2s_+_var(--i)_*_0.11s)_backwards_var(--ease-salida)]',
            )}
          >
            <b className={cn('block', persona && 'text-cobalto')}>{quien}</b>
            {texto}
          </li>
        ))}
      </ol>
    </div>
  );
}

interface FichaProps extends PiezaProps {
  datos: Datos;
  etapa: number;
  caso: CasoDemo | undefined;
  elegida: EstadoPedido;
  auto: boolean;
  dinero: Intl.NumberFormat;
}

/** Pedido en el sistema: vacío, en revisión o aprobado. */
function Ficha({ textos, pedido, datos, etapa, caso, elegida, entra, auto, dinero }: FichaProps) {
  if (etapa === 3) return <Resultado textos={textos} pedido={pedido} datos={datos} entra={entra} dinero={dinero} />;
  if (etapa === 0) {
    return (
      <div className="vacia mx-auto max-w-[27rem] pt-14 apretado:pt-10">
        <h3 className={cn('mb-[1.4rem] text-[1.5rem]', H3)}>{textos.ficha.vacia}</h3>
        <div aria-hidden="true">
          {pedido.lineas.map((_, i) => (
            <i key={i} className="mb-[0.6rem] block h-[2.6rem] rounded-[0.3rem] border border-dashed border-[#b9c7d9]" />
          ))}
        </div>
      </div>
    );
  }
  // La decisión (o el aviso de que todo está bien) va antes que la tabla si la ventana no cabe, salvo en el recorrido.
  const sitio = auto ? 'mt-4' : 'mt-[1.2rem] apretado:-order-1 apretado:m-[0_0_1rem]';
  const animacion = entra && (etapa === 1 ? 'animate-[aparece_0.5s_1.5s_backwards_var(--ease-salida)]' : 'animate-[aparece_0.5s_0.8s_backwards_var(--ease-salida)]');
  const clave = etapa === 1 ? 'lectura' : 'control';
  return (
    <>
      <h3 className={cn('mb-4 text-[1.2rem]', H3, !auto && 'apretado:-order-2')}>{textos.ficha.enSistema}</h3>
      {etapa === 2 && <Comprobaciones textos={textos} pedido={pedido} entra={entra} />}
      <Tabla textos={textos} pedido={pedido} datos={datos} etapa={etapa} caso={caso} entra={entra} auto={auto} dinero={dinero} />
      {caso ? (
        <fieldset className={cn('decision min-w-0 rounded-[0.5rem] bg-ambar-claro p-[1.1rem]', sitio, animacion)}>
          <legend className="float-left w-full pb-[0.8rem] text-[1.08rem] font-bold">{caso.titulo}</legend>
          <div className="clear-both grid grid-cols-2 gap-[0.6rem] max-[1180px]:grid-cols-1">
            {caso.opciones.map((opcion, i) => (
              <label
                key={i}
                className={cn(
                  'flex cursor-pointer gap-[0.6rem] rounded-[0.4rem] bg-white px-[0.75rem] py-[0.7rem] shadow-[inset_0_0_0_1px_#e3cfa9]',
                  '[&:hover:not(:has(:checked))]:shadow-[inset_0_0_0_1px_var(--color-cobalto)] has-checked:shadow-[inset_0_0_0_2px_var(--color-cobalto)]',
                  'has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalto has-focus-visible:outline-solid',
                )}
              >
                <input
                  className="mt-[0.15rem] size-[1.05rem] flex-none accent-cobalto outline-0"
                  type="radio"
                  name={clave}
                  value={i}
                  defaultChecked={i === elegida[clave]}
                />
                <span>
                  <b className="block">{opcion.titulo}</b>
                  <small className={cn('block', PEQUENO)}>{opcion.detalle}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className={cn('flex items-center gap-[0.7rem] rounded-[0.5rem] bg-[#e2f5ee] p-4 font-semibold', sitio, animacion)}>
          <Icono id="i-hecho" className="text-verde" />
          {etapa === 1 ? textos.ficha.leido : textos.ficha.cuadra}
        </p>
      )}
    </>
  );
}

function Comprobaciones({ textos, pedido, entra }: PiezaProps) {
  const t = textos.controles;
  const tipos = [
    ['cliente', t.cliente],
    ['precios', t.precios],
    ['existencias', t.existencias],
  ] as const;
  return (
    <ul className="controles mb-[0.7rem] flex flex-wrap gap-2">
      {tipos.map(([tipo, texto], i) => {
        const bien = tipo !== pedido.control?.tipo;
        return (
          <li
            key={tipo}
            style={indice(i)}
            className={cn(
              'flex items-center gap-[0.35rem] rounded-[0.3rem] py-1 pr-[0.65rem] pl-[0.45rem] text-[0.92rem] font-semibold',
              bien ? TONOS.bien : TONOS.ojo,
              entra && 'animate-[aparece_0.45s_calc(0.1s_+_var(--i)_*_0.22s)_backwards_var(--ease-salida)]',
            )}
          >
            <Icono id={bien ? 'i-hecho' : 'i-revision'} className="size-4" />
            {texto}
            <span className="oculto">{bien ? t.correcto : t.porRevisar}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Tabla({ textos, pedido, datos, etapa, caso, entra, auto, dinero }: Omit<FichaProps, 'elegida'>) {
  const t = textos.tabla;
  const marcada = caso?.linea;
  const stock = etapa === 2;
  const celda = 'border-b border-linea px-[0.6rem] py-3 max-[560px]:px-[0.3rem] max-[350px]:px-[0.15rem]';
  return (
    <table className="lineas w-full border-collapse tabular-nums max-[350px]:text-[0.88rem]">
      <caption className="oculto">{formatear(t.descripcion, pedido.id)}</caption>
      <thead>
        <tr>
          <th className={cn(TH, celda)} scope="col">
            {t.articulo}
          </th>
          <th className={cn(TH, celda, DERECHA)} scope="col">
            {t.uds}
          </th>
          {stock && (
            <th className={cn(TH, celda, DERECHA)} scope="col">
              {t.quedan}
            </th>
          )}
          <th className={cn(TH, celda, DERECHA)} scope="col">
            {t.importe}
          </th>
        </tr>
      </thead>
      <tbody>
        {datos.lineas.map((linea, i) => {
          const falta = linea.cantidad > linea.stock;
          return (
            <tr
              key={i}
              data-linea={i}
              style={indice(i)}
              className={cn(
                i === marcada && 'marcada',
                entra && etapa === 1 && 'animate-[aparece_0.45s_calc(0.5s_+_var(--i)_*_0.17s)_backwards_var(--ease-salida)]',
              )}
            >
              <td className={cn(celda, 'font-semibold')}>{linea.nombre}</td>
              <td className={cn(celda, DERECHA)}>{linea.cantidad}</td>
              {stock && (
                <td
                  className={cn(
                    celda,
                    DERECHA,
                    falta ? 'falta text-[#8a4b00]' : 'hay text-verde',
                    'font-bold',
                    falta && auto && 'origin-right',
                    entra && 'animate-[aparece_0.4s_calc(0.35s_+_var(--i,0)_*_0.1s)_backwards_var(--ease-salida)]',
                  )}
                >
                  {linea.stock}
                  <span className="oculto">{falta ? t.noAlcanza : t.suficiente}</span>
                </td>
              )}
              <td className={cn(celda, DERECHA, 'font-semibold')}>{dinero.format(linea.cantidad * linea.precio)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Pedido aprobado: adónde va cada dato y la respuesta al cliente. */
function Resultado({ textos, pedido, datos, entra, dinero }: PiezaProps & { datos: Datos; dinero: Intl.NumberFormat }) {
  const t = textos.resultado;
  const salen = datos.unidades - datos.espera;
  const extra = datos.elegidas.map((opcion) => opcion.correo).filter(Boolean);
  const destinos = [
    [t.ventas, dinero.format(datos.total)],
    [t.almacen, formatear(salen === 1 ? t.unidad : t.unidades, salen)],
    [t.cliente, t.lista],
  ];
  return (
    <div>
      <div className="hecho-titulo flex items-center gap-[0.9rem]">
        <Icono
          id="i-hecho"
          className={cn(
            'size-[2.9rem] rounded-full bg-verde p-[0.6rem] text-white [stroke-width:2.6]',
            entra && 'animate-[sello_0.5s_backwards_var(--ease-salida)]',
          )}
        />
        <h3 className={cn('text-[1.5rem]', H3)}>{t.titulo}</h3>
      </div>
      <ul className="destinos my-[1.4rem] grid grid-cols-3 border-y border-linea max-[560px]:grid-cols-1">
        {destinos.map(([titulo, valor], i) => (
          <li
            key={titulo}
            style={indice(i)}
            className={cn(
              'px-4 py-[0.95rem] first:pl-0 not-first:border-l not-first:border-linea',
              'max-[560px]:px-0 max-[560px]:py-3 max-[560px]:not-first:border-l-0 max-[560px]:not-first:border-t',
              entra && 'animate-[aparece_0.45s_calc(0.2s_+_var(--i)_*_0.11s)_backwards_var(--ease-salida)]',
            )}
          >
            <small className={cn('block', PEQUENO)}>{titulo}</small>
            <b className="my-[0.15rem] block leading-[1.35]">{valor}</b>
          </li>
        ))}
      </ul>
      <p className={cn('respuesta rounded-[0.5rem] bg-nube px-[1.4rem] py-5 leading-[1.6]', entra && 'animate-[aparece_0.5s_0.6s_backwards_var(--ease-salida)]')}>
        {formatear(t.respuesta, pedido.contacto, pedido.entrega)} {extra.join(' ')}
      </p>
    </div>
  );
}
