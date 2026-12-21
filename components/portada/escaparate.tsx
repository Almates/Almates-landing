'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Icono } from '@/components/ui/icono';

export interface PestanaEscaparate {
  id: string;
  /** Clase con el color de la pestaña (--acento), en app/proyectos.css. */
  clase: string;
  nombre: string;
  texto: string;
  href: string;
  pantalla: ReactNode;
}

/** Segundos que pasa cada pestaña antes de dar paso a la siguiente. */
const CICLO = 7;

/**
 * Escaparate de proyectos: pestañas a la izquierda y la pantalla del sistema elegido a la derecha. Avanza solo: la
 * barra de la pestaña activa se llena en CICLO segundos y al terminar pasa a la siguiente. Se detiene con el puntero o
 * el foco dentro y mientras la sección no se ve, y deja de avanzar en cuanto se elige una pestaña. Con movimiento
 * reducido la barra no se anima, así que no avanza solo. Sin JavaScript se ve la primera pantalla.
 */
export function Escaparate({ pestanas, etiqueta, ver }: { pestanas: PestanaEscaparate[]; etiqueta: string; ver: string }) {
  const [activa, setActiva] = useState(0);
  const [elegida, setElegida] = useState(false);
  const [encima, setEncima] = useState(false);
  const [visible, setVisible] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const vista = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    vista.observe(el);
    return () => vista.disconnect();
  }, []);

  function elegir(i: number, foco = false) {
    setElegida(true);
    setActiva(i);
    if (foco) botones.current[i]?.focus();
  }

  function teclado(evento: KeyboardEvent) {
    const n = pestanas.length;
    const destino = {
      ArrowDown: (activa + 1) % n,
      ArrowRight: (activa + 1) % n,
      ArrowUp: (activa - 1 + n) % n,
      ArrowLeft: (activa - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    elegir(destino, true);
  }

  const avanza = !elegida && visible && !encima;

  return (
    <div
      ref={raiz}
      className="esc"
      data-avanza={avanza || undefined}
      data-elegida={elegida || undefined}
      style={{ '--ciclo': `${CICLO}s` } as CSSProperties}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setEncima(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setEncima(false)}
      onFocus={() => setEncima(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setEncima(false)}
    >
      <div className="esc-pestanas" role="tablist" aria-label={etiqueta} aria-orientation="vertical" onKeyDown={teclado}>
        {pestanas.map((p, i) => (
          <button
            ref={(b) => {
              botones.current[i] = b;
            }}
            className={`esc-pestana ${p.clase}`}
            type="button"
            role="tab"
            id={`esc-tab-${p.id}`}
            aria-controls={`esc-panel-${p.id}`}
            aria-selected={i === activa}
            tabIndex={i === activa ? 0 : -1}
            onClick={() => elegir(i)}
            key={p.id}
          >
            <span className="esc-nombre">{p.nombre}</span>
            <span className="esc-texto">{p.texto}</span>
            <span className="esc-progreso" aria-hidden="true">
              <i onAnimationEnd={() => setActiva((actual) => (actual + 1) % pestanas.length)} />
            </span>
          </button>
        ))}
      </div>
      <div className={`esc-ventana ${pestanas[activa].clase}`}>
        {pestanas.map((p, i) => (
          <div
            className="esc-panel"
            role="tabpanel"
            id={`esc-panel-${p.id}`}
            aria-labelledby={`esc-tab-${p.id}`}
            data-activo={i === activa || undefined}
            key={p.id}
          >
            <div className="esc-barra">
              <span className="esc-puntos" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="esc-titulo">{p.nombre}</span>
              <a className="esc-ver" href={p.href} tabIndex={i === activa ? undefined : -1}>
                {ver} <Icono id="i-derecha" />
              </a>
            </div>
            <div className="esc-pantalla text-marino" aria-hidden="true">
              {p.pantalla}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
