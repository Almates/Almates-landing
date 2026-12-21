'use client';

import { useEffect, useRef } from 'react';
import { AURORA_FRAGMENTO, AURORA_VERTICES } from './aurora-shaders';

export interface AuroraProps {
  /** Selector (dentro de la sección) del primer elemento del texto que la aurora debe dejar despejado. */
  desde: string;
  /** Selector del último elemento de ese texto. */
  hasta: string;
  /** Momento inicial de la onda, en segundos. */
  segundos?: number;
  className?: string;
}

// Tramos de cada hilo (cada hilo es una tira de triángulos).
const TRAMOS = 150;

/**
 * Aurora de hilos de luz con WebGL (dist/aurora.js). Decorativa: la usan el hero, el contacto y las páginas de servicio.
 * Ocupa toda su sección (que necesita `relative isolate`: el envoltorio va con `z-[-1]`) y pausa el dibujo fuera de pantalla, con la pestaña oculta
 * y con movimiento reducido (entonces dibuja un solo cuadro). Sin WebGL quedan los velos de color del fondo.
 */
export function Aurora({ desde, hasta, segundos = 8, className = '' }: AuroraProps) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    if (!canvas) return;
    // La sección que contiene la aurora: el texto que debe quedar despejado y el puntero se miden contra ella.
    const seccion = canvas.closest('section') ?? document.body;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) {
      canvas.style.display = 'none';
      return;
    }

    const programa = gl.createProgram();
    const partes: WebGLShader[] = [];
    for (const [tipo, codigo] of [
      [gl.VERTEX_SHADER, AURORA_VERTICES],
      [gl.FRAGMENT_SHADER, AURORA_FRAGMENTO],
    ] as const) {
      const parte = gl.createShader(tipo)!;
      gl.shaderSource(parte, codigo);
      gl.compileShader(parte);
      gl.attachShader(programa, parte);
      partes.push(parte);
    }
    gl.linkProgram(programa);
    const liberar = () => {
      for (const parte of partes) gl.deleteShader(parte);
      gl.deleteProgram(programa);
    };
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) {
      liberar();
      canvas.style.display = 'none';
      return;
    }
    gl.useProgram(programa);

    // Cada hilo es una tira de triángulos. Se repiten los extremos para unirlas en una sola.
    const puntos: number[] = [];
    function tender(hilos: number): [number, number] {
      const inicio = puntos.length / 4;
      for (let cortina = 0; cortina < 2; cortina++) {
        for (let hilo = 0; hilo < hilos; hilo++) {
          const s = hilos > 1 ? hilo / (hilos - 1) : 0.5;
          puntos.push(0, -1, s, cortina);
          for (let i = 0; i <= TRAMOS; i++) puntos.push(i / TRAMOS, -1, s, cortina, i / TRAMOS, 1, s, cortina);
          puntos.push(1, 1, s, cortina);
        }
      }
      return [inicio, puntos.length / 4 - inicio];
    }
    const halos = tender(5);
    const hilos = tender(innerWidth <= 820 ? 26 : 44);
    const memoria = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, memoria);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(puntos), gl.STATIC_DRAW);
    const dato = gl.getAttribLocation(programa, 'dato');
    gl.enableVertexAttribArray(dato);
    gl.vertexAttribPointer(dato, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(1, 1, 1, 1);
    const u = {
      tamano: gl.getUniformLocation(programa, 'tamano'),
      puntero: gl.getUniformLocation(programa, 'puntero'),
      tiempo: gl.getUniformLocation(programa, 'tiempo'),
      halo: gl.getUniformLocation(programa, 'halo'),
      nitidez: gl.getUniformLocation(programa, 'nitidez'),
      texto: gl.getUniformLocation(programa, 'texto'),
    };

    let tiempo = segundos;
    let antes = 0;
    let cuadro = 0;
    let visible = true;
    let activa = true;
    const p = { x: 0, y: 0, tx: 0, ty: 0 };

    function pintar() {
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.uniform1f(u.tiempo, tiempo);
      gl!.uniform2f(u.puntero, p.x, p.y);
      gl!.uniform1f(u.halo, 1);
      gl!.uniform1f(u.nitidez, 1);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, ...halos);
      gl!.uniform1f(u.halo, 0);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, ...hilos);
    }
    function medir() {
      if (!activa) return;
      const escala = Math.min(2, devicePixelRatio || 1);
      const ancho = canvas!.clientWidth;
      const alto = canvas!.clientHeight;
      canvas!.width = Math.max(1, Math.round(ancho * escala));
      canvas!.height = Math.max(1, Math.round(alto * escala));
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      gl!.uniform2f(u.tamano, ancho, alto);
      const marco = canvas!.getBoundingClientRect();
      const primero = seccion.querySelector(desde);
      const ultimo = seccion.querySelector(hasta);
      if (!primero || !ultimo) return;
      const t = primero.getBoundingClientRect();
      const b = ultimo.getBoundingClientRect();
      gl!.uniform4f(
        u.texto,
        t.left + t.width / 2 - marco.left,
        (t.top + b.bottom) / 2 - marco.top,
        Math.max(ancho * 0.36, 190),
        Math.max((b.bottom - t.top) * 0.62, 165),
      );
      pintar();
    }
    function avanzar(ahora: number) {
      cuadro = 0;
      tiempo += Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      p.x += (p.tx - p.x) * 0.05;
      p.y += (p.ty - p.y) * 0.05;
      pintar();
      arrancar();
    }
    function arrancar() {
      if (activa && !cuadro && visible && !document.hidden && !reduceMotion.matches) cuadro = requestAnimationFrame(avanzar);
    }
    function perdido() {
      activa = false;
      visible = false;
      canvas!.style.display = 'none';
    }
    function mover(evento: PointerEvent) {
      p.tx = evento.clientX / innerWidth - 0.5;
      p.ty = evento.clientY / innerHeight - 0.5;
    }

    canvas.addEventListener('webglcontextlost', perdido);
    const tamano = new ResizeObserver(medir);
    tamano.observe(canvas);
    void document.fonts.ready.then(medir);
    const pantalla = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      arrancar();
    });
    pantalla.observe(canvas);
    document.addEventListener('visibilitychange', arrancar);
    reduceMotion.addEventListener('change', arrancar);
    seccion.addEventListener('pointermove', mover as EventListener, { passive: true });
    medir();
    arrancar();

    return () => {
      activa = false;
      cancelAnimationFrame(cuadro);
      canvas.removeEventListener('webglcontextlost', perdido);
      tamano.disconnect();
      pantalla.disconnect();
      document.removeEventListener('visibilitychange', arrancar);
      reduceMotion.removeEventListener('change', arrancar);
      seccion.removeEventListener('pointermove', mover as EventListener, { passive: true } as EventListenerOptions);
      gl.deleteBuffer(memoria);
      liberar();
    };
  }, [desde, hasta, segundos]);

  return (
    <div
      className={[
        'aurora absolute inset-0 z-[-1] overflow-hidden',
        // Velos de color que quedan sin WebGL (regla .aurora de dist/portada.css).
        '[background:radial-gradient(34%_30%_at_4%_52%,#8ebeff52,transparent),radial-gradient(32%_30%_at_98%_34%,#a99bf83d,transparent),white]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      <canvas ref={lienzo} className="block h-full w-full" />
    </div>
  );
}
