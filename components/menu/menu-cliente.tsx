'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { alCuadro } from '@/lib/cuadro-scroll';
import { useDemoLista } from '@/lib/demo-lista';
import { ENLACE_NAV } from './estilos';

export interface MenuClienteProps {
  textos: { abrir: string; cerrar: string; navegacion: string; demo: string; servicios: string; usos: string; proyectos: string; proceso: string; contacto: string };
  hrefs: { demo: string; usos: string; proyectos: string; proceso: string; contacto: string };
  /** Portada: la cabecera es transparente sobre el hero y oscura al bajar, y «Demo» se muestra cuando la demo está lista. */
  portada: boolean;
  /** La página es una de las de servicio: «Servicios» lleva `aria-current`. */
  dentro: boolean;
  /** Se oculta al imprimir, salvo en la portada. */
  noImprimir: boolean;
  marca: ReactNode;
  panel: ReactNode;
  selector: ReactNode;
}

const cn = (...partes: (string | false)[]) => partes.filter(Boolean).join(' ');

// Variables de color de la cabecera (dist/styles.css, .mast). Todo cambia a la vez con la transición de .mast.
const COLORES_OSCURO =
  '[--m-fondo:var(--color-fondo-oscuro)] [--m-panel:var(--color-fondo-oscuro)] [--m-tinta:white] [--m-suave:var(--color-suave)] ' +
  '[--m-acento:var(--color-cielo)] [--m-boton:var(--color-cobalto)] [--m-boton-tinta:white] [--m-claro:0]';
const TRANSICION =
  '[transition-property:--m-fondo,--m-panel,--m-tinta,--m-suave,--m-acento,--m-boton,--m-boton-tinta,--m-claro] duration-200 ease-linear';
// Cabecera sobre el hero de la portada: transparente sobre el negro, con la tinta un poco más suave.
// Sin JavaScript va siempre en oscuro.
const COLORES_HERO = 'js:[--m-suave:#c8cad0]';

export function MenuCliente({ textos, hrefs, portada, dentro, noImprimir, marca, panel, selector }: MenuClienteProps) {
  // El botón del móvil va oculto hasta que el script está listo (falso en el servidor, verdadero en el cliente).
  const listo = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  // En la portada, «Demo» aparece cuando la demo está montada (antes lo hacía dist/demo.js).
  const demoLista = useDemoLista();
  const [abierto, setAbierto] = useState(false);
  const [desplegado, setDesplegado] = useState(false);
  const [bajado, setBajado] = useState(false);

  const cabecera = useRef<HTMLElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const grupo = useRef<HTMLDivElement>(null);
  const servicios = useRef<HTMLButtonElement>(null);
  // Estado que leen los manejadores sin esperar a un nuevo render, como el DOM del script original.
  const abiertoRef = useRef(false);
  const desplegadoRef = useRef(false);
  const temporizador = useRef<ReturnType<typeof setTimeout>>(undefined);
  const conRaton = useRef(false);

  function ponerMenu(valor: boolean) {
    abiertoRef.current = valor;
    setAbierto(valor);
  }
  function ponerPanel(valor: boolean) {
    clearTimeout(temporizador.current);
    conRaton.current = false;
    desplegadoRef.current = valor;
    setDesplegado(valor);
  }
  function luego(valor: boolean, espera: number) {
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => {
      if (valor === desplegadoRef.current) return;
      ponerPanel(valor);
      conRaton.current = valor;
    }, espera);
  }

  // Mismo comportamiento que dist/menu.js. Los manejadores de la cabecera van en sus props.
  useEffect(() => {
    const compacto = matchMedia('(max-width: 960px)');
    const fuera = (evento: Event) => {
      const destino = evento.target as Node;
      if (!cabecera.current?.contains(destino)) ponerMenu(false);
      if (!grupo.current?.contains(destino) && !(compacto.matches && cabecera.current?.contains(destino))) ponerPanel(false);
    };
    const teclado = (evento: KeyboardEvent) => {
      if (evento.key !== 'Escape') return;
      if (desplegadoRef.current) {
        ponerPanel(false);
        servicios.current?.focus();
      } else if (abiertoRef.current) {
        ponerMenu(false);
        boton.current?.focus();
      }
    };
    const cambio = () => {
      ponerPanel(false);
      ponerMenu(false);
    };
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('focusin', fuera);
    document.addEventListener('keydown', teclado);
    compacto.addEventListener('change', cambio);
    return () => {
      clearTimeout(temporizador.current);
      document.removeEventListener('pointerdown', fuera);
      document.removeEventListener('focusin', fuera);
      document.removeEventListener('keydown', teclado);
      compacto.removeEventListener('change', cambio);
    };
  }, []);

  // En la portada la cabecera pasa a oscura al bajar más de 24 px (antes en motion.js).
  useEffect(() => {
    if (!portada) return;
    const pintar = () => setBajado(Math.max(0, scrollY) > 24);
    pintar();
    addEventListener('scroll', pintar, { passive: true });
    return () => removeEventListener('scroll', pintar);
  }, [portada]);

  // Sección activa (antes en motion.js): el último enlace cuya sección ha subido del 40 % de la ventana lleva
  // aria-current="location", y al llegar al final de la página el último (Contacto). Se escribe en el DOM, no en
  // props, para que cada cuadro solo toque los enlaces que cambian y comparta lectura con el resto de movimiento.
  useEffect(() => {
    const barra = cabecera.current;
    if (!portada || !barra) return;
    const enlaces = [...barra.querySelectorAll<HTMLElement>('#navigation > a:not([data-idioma]), .nav-boton, .nav-contact')].map((enlace) => ({
      enlace,
      destino: document.querySelector(enlace.dataset.seccion ?? (enlace as HTMLAnchorElement).hash),
    }));
    let anterior: number | null = null;
    const baja = alCuadro(() => {
      const h = innerHeight;
      const cimas = enlaces.map(({ destino }) => destino?.getBoundingClientRect().top ?? Infinity);
      const alFinal = Math.max(0, scrollY) + h >= document.documentElement.scrollHeight - 2;
      let activo = alFinal ? enlaces.length - 1 : -1;
      if (!alFinal) cimas.forEach((cima, i) => cima <= h * 0.4 && (activo = i));
      if (activo === anterior) return;
      const previo = anterior;
      anterior = activo;
      return () => {
        if (previo !== null && previo >= 0) enlaces[previo].enlace.removeAttribute('aria-current');
        if (activo >= 0) enlaces[activo].enlace.setAttribute('aria-current', 'location');
      };
    });
    return () => {
      baja();
      enlaces.forEach(({ enlace }) => enlace.removeAttribute('aria-current'));
    };
  }, [portada]);

  const sobreHero = portada && !bajado && !abierto;

  return (
    <header
      ref={cabecera}
      className={cn(
        'fixed inset-x-0 top-0 z-10 text-(color:--m-tinta) bg-(color:--m-fondo) [&_:focus-visible]:outline-(color:--m-acento)',
        COLORES_OSCURO,
        sobreHero && COLORES_HERO,
        sobreHero && !desplegado && 'js:[--m-fondo:#0000]',
        abierto ? 'transition-none' : TRANSICION,
        noImprimir && 'print:hidden',
      )}
      onPointerOver={(evento) => {
        // Con ratón se abre al pasar por encima. La espera deja cruzar la cabecera sin que parpadee.
        if (evento.pointerType !== 'mouse' || matchMedia('(max-width: 960px)').matches) return;
        const destino = evento.target as Element;
        if (grupo.current?.contains(destino)) luego(true, desplegadoRef.current ? 0 : 90);
        else if (destino.closest('a')) luego(false, 160);
      }}
      onPointerLeave={(evento) => {
        if (evento.pointerType === 'mouse' && !matchMedia('(max-width: 960px)').matches) luego(false, 260);
      }}
      onClick={(evento) => {
        if (!(evento.target as Element).closest('a')) return;
        ponerPanel(false);
        ponerMenu(false);
      }}
    >
      <div className="frame flex h-(--bar) items-center justify-between max-[960px]:gap-[0.6rem]">
        {marca}
        <button
          ref={boton}
          className="hidden max-[960px]:order-3 max-[960px]:-mr-[0.6rem] max-[960px]:grid max-[960px]:size-11 max-[960px]:place-content-center max-[960px]:gap-[6px]"
          type="button"
          aria-label={abierto ? textos.cerrar : textos.abrir}
          aria-controls="navigation"
          aria-expanded={abierto}
          hidden={!listo}
          onClick={() => {
            ponerPanel(false);
            ponerMenu(!abiertoRef.current);
          }}
        >
          <span className={cn('h-[2px] w-[22px] bg-(color:--m-tinta) [transition:transform_0.3s]', abierto && '[transform:translateY(4px)_rotate(45deg)]')} />
          <span className={cn('h-[2px] w-[22px] bg-(color:--m-tinta) [transition:transform_0.3s]', abierto && '[transform:translateY(-4px)_rotate(-45deg)]')} />
        </button>
        <nav
          aria-label={textos.navegacion}
          id="navigation"
          className={cn(
            'ml-auto mr-[clamp(1.5rem,3vw,3rem)] flex gap-[clamp(1.3rem,2.6vw,2.6rem)] text-[0.95rem] font-semibold',
            // En la portada los enlaces van junto al logo y el idioma se aparta a la derecha, para dejar caer la luz.
            portada && 'min-[961px]:ml-[clamp(2.5rem,4vw,4rem)] min-[961px]:flex-1 min-[961px]:items-center min-[961px]:[&>[data-idioma]]:ml-auto',
            'max-[960px]:absolute max-[960px]:inset-[100%_0_auto] max-[960px]:m-0 max-[960px]:grid max-[960px]:gap-0 max-[960px]:max-h-[calc(100svh-var(--bar))] max-[960px]:overflow-y-auto',
            'max-[960px]:bg-fondo-oscuro max-[960px]:px-(--gutter) max-[960px]:pt-2 max-[960px]:pb-6 max-[960px]:border-y max-[960px]:border-(color:--line-dark)',
            'max-[960px]:shadow-[0_24px_40px_-12px_#00072899]',
            !abierto && 'js:max-[960px]:hidden',
          )}
        >
          <a href={hrefs.demo} className={cn(ENLACE_NAV, portada && 'nav-demo')} hidden={portada && !demoLista}>
            {textos.demo}
          </a>
          <div className="nav-grupo" ref={grupo}>
            <button
              ref={servicios}
              className={cn(
                'nav-boton group/boton flex items-center gap-[0.35rem] max-[960px]:w-full max-[960px]:justify-between max-[960px]:text-[1.2rem]',
                'py-[0.6rem] max-[960px]:py-[0.9rem] [font-weight:inherit] text-(color:--m-suave)',
                '[background:linear-gradient(var(--m-acento),var(--m-acento))_0_calc(100%-0.3rem)/0_2px_no-repeat] max-[960px]:bg-none',
                '[transition:background-size_0.35s_var(--ease-salida)]',
                'hover:text-(color:--m-tinta) aria-expanded:text-(color:--m-tinta) aria-[current]:text-(color:--m-tinta) aria-[current]:[background-size:100%_2px]',
              )}
              type="button"
              data-seccion="#services"
              aria-expanded={desplegado}
              aria-controls="menu-servicios"
              aria-current={dentro ? 'true' : undefined}
              onClick={() => {
                // Si ya lo abrió el ratón, el primer clic lo deja abierto.
                if (desplegadoRef.current && conRaton.current) conRaton.current = false;
                else ponerPanel(!desplegadoRef.current);
              }}
            >
              {textos.servicios}
              <svg
                viewBox="0 0 12 12"
                aria-hidden="true"
                className="size-3 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:rotate_0.3s_var(--ease-salida)] group-aria-expanded/boton:rotate-180 max-[960px]:size-[1.1rem]"
              >
                <path d="m3 4.5 3 3 3-3" />
              </svg>
            </button>
            <div
              id="menu-servicios"
              className={cn(
                'desplegable',
                'min-[961px]:absolute min-[961px]:inset-[100%_0_auto] min-[961px]:max-h-[calc(100svh-var(--bar))] min-[961px]:overflow-y-auto min-[961px]:bg-(color:--m-panel)',
                'min-[961px]:border-b min-[961px]:border-b-[color-mix(in_srgb,currentColor_16%,transparent)]',
                desplegado
                  ? 'min-[961px]:visible min-[961px]:[clip-path:inset(0)] min-[961px]:[transition:clip-path_0.35s_var(--ease-salida),visibility_0s]'
                  : 'min-[961px]:invisible min-[961px]:[clip-path:inset(0_0_100%)] min-[961px]:[transition:clip-path_0.35s_var(--ease-salida),visibility_0s_0.35s]',
                !desplegado && 'js:max-[960px]:hidden',
              )}
            >
              {panel}
            </div>
          </div>
          <a href={hrefs.usos} className={ENLACE_NAV}>
            {textos.usos}
          </a>
          <a href={hrefs.proyectos} className={ENLACE_NAV}>
            {textos.proyectos}
          </a>
          <a href={hrefs.proceso} className={ENLACE_NAV}>
            {textos.proceso}
          </a>
          {selector}
        </nav>
        <a
          href={hrefs.contacto}
          className={cn(
            'nav-contact rounded-[0.375rem] bg-(color:--m-boton) px-[1.1rem] py-[0.62rem] text-[0.95rem] leading-[1.4] font-bold text-(color:--m-boton-tinta) hover:bg-[#1440c4]',
            'max-[960px]:ml-auto max-[960px]:px-[0.9rem] max-[960px]:py-[0.6rem] max-[960px]:text-[0.9rem]',
            'forced-colors:border forced-colors:border-current',
          )}
        >
          {textos.contacto}
        </a>
      </div>
    </header>
  );
}
