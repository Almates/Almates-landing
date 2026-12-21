'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';

// Cada haz va de un punto de la capa de abajo a otro de la de arriba (dist/portada.js).
const HACES = {
  datos: [[130, 98], [130, 256], [350, 256], [350, 460], [570, 460], [570, 664], [790, 664], [790, 822]],
  conexiones: [[98, 150], [256, 240], [256, 400], [460, 400], [460, 560], [664, 560], [664, 720], [822, 780]],
};
// En el móvil hay dos tablas y tres programas. Las medidas van sobre 920, el ancho del dibujo.
const HACES_MOVIL = {
  datos: [[235, 156], [235, 476], [685, 476], [685, 782]],
  conexiones: [[156, 220], [156, 420], [476, 420], [476, 640], [782, 700]],
};
const TONOS = ['#0fc2b3', '#3d9eff', '#174edd', '#7a4df5'];
const ESTRECHA = '(max-width: 720px)';

// Se crea la primera vez que se pide, ya en el cliente.
let consulta: MediaQueryList | undefined;
const estrechaMQ = () => (consulta ??= matchMedia(ESTRECHA));

function suscribir(aviso: () => void) {
  const mq = estrechaMQ();
  mq.addEventListener('change', aviso);
  return () => mq.removeEventListener('change', aviso);
}

/**
 * Hilos de luz que suben de una capa a la siguiente. Los dibuja el cliente: el servidor deja el SVG vacío,
 * como la web anterior sin JavaScript, y el dibujo depende del ancho de la pantalla.
 */
export function Hilos({ tipo }: { tipo: 'datos' | 'conexiones' }) {
  const estrecha = useSyncExternalStore(
    suscribir,
    () => estrechaMQ().matches,
    () => null,
  );
  const haces = estrecha === null ? [] : (estrecha ? HACES_MOVIL : HACES)[tipo];
  return (
    <svg
      className="hilos absolute top-[calc(var(--alto)-154px)] left-0 h-(--hueco) w-full max-w-none origin-[50%_0] [transform:rotateX(90deg)_scaleY(var(--g,1))] overflow-visible"
      data-hilos={tipo}
      viewBox="0 0 920 250"
      preserveAspectRatio="none"
    >
      {haces.map(([a, b], i) => {
        const color = TONOS[i % TONOS.length];
        const hilos = [];
        for (let k = -5; k <= 5; k++) {
          hilos.push(<Trazo key={k} a={a + k * 5} b={b + k * 8} color={color} opacidad={0.9 - Math.abs(k) * 0.13} />);
        }
        return [...hilos, <Trazo key="pulso" a={a} b={b} color={color} opacidad={1} espera={`${-((i * 1.37) % 3.6)}s`} />];
      })}
    </svg>
  );
}

function Trazo({ a, b, color, opacidad, espera }: { a: number; b: number; color: string; opacidad: number; espera?: string }) {
  return (
    <path
      className={
        'fill-none [stroke-width:1.3] [vector-effect:non-scaling-stroke]' +
        (espera
          ? ' pulso [stroke-width:2.6] [stroke-linecap:round] [stroke-dasharray:9_130] [stroke-dashoffset:9] animate-[pulso_3.6s_var(--espera)_linear_infinite] motion-reduce:hidden'
          : '')
      }
      d={`M${a} 0C${a} 120 ${b} 130 ${b} 250`}
      pathLength={100}
      stroke={color}
      strokeOpacity={opacidad}
      style={espera ? ({ '--espera': espera } as CSSProperties) : undefined}
    />
  );
}
