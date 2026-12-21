'use client';

import { useEffect, useRef } from 'react';
import { CASCADA_FRAGMENTO, CASCADA_VERTICES } from './cascada-shaders';

// La resolución del lienzo no pasa de 1,25 por píxel CSS: la luz es difusa y así el fragmento pesa poco.
const DPR_MAX = 1.25;

/**
 * Cascada de luz del hero con WebGL, más la capa escondida del fondo que se revela alrededor del puntero.
 * Mide su sección: la ventana `.hx-app` (donde choca la luz) y los textos de `.hero-copy` (el haz cae a su derecha
 * sin cruzarlos ni tapar un enlace del menú). Escribe `--impacto` en la ventana para alinear su borde iluminado, y
 * `--haz-x` y `--win-t` en la sección para que la capa escondida deje libres el haz y el canto de la ventana.
 * Pausa fuera de pantalla y con la pestaña oculta; con movimiento reducido pinta un solo cuadro.
 * Sin WebGL el lienzo se oculta y queda el fondo negro con la ventana.
 */
export function Cascada() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const hero = canvas?.closest('section');
    const ventana = hero?.querySelector<HTMLElement>('.hx-app');
    const copia = hero?.querySelector<HTMLElement>('.hero-copy');
    if (!canvas || !hero || !ventana || !copia) return;

    // Capa escondida: sigue al puntero por todo el hero.
    const mover = (e: PointerEvent) => {
      const h = hero.getBoundingClientRect();
      hero.style.setProperty('--hx-x', `${e.clientX - h.left}px`);
      hero.style.setProperty('--hx-y', `${e.clientY - h.top}px`);
      hero.classList.add('encendido');
    };
    const salir = () => hero.classList.remove('encendido');
    hero.addEventListener('pointermove', mover);
    hero.addEventListener('pointerleave', salir);
    const quitarPuntero = () => {
      hero.removeEventListener('pointermove', mover);
      hero.removeEventListener('pointerleave', salir);
    };

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) {
      canvas.style.display = 'none';
      return quitarPuntero;
    }
    const programa = gl.createProgram();
    const partes: WebGLShader[] = [];
    for (const [tipo, codigo] of [
      [gl.VERTEX_SHADER, CASCADA_VERTICES],
      [gl.FRAGMENT_SHADER, CASCADA_FRAGMENTO],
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
      return quitarPuntero;
    }
    gl.useProgram(programa);
    const memoria = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, memoria);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posicion = gl.getAttribLocation(programa, 'p');
    gl.enableVertexAttribArray(posicion);
    gl.vertexAttribPointer(posicion, 2, gl.FLOAT, false, 0, 0);
    const uniforme = (nombre: string) => gl.getUniformLocation(programa, nombre);
    const u = { res: uniforme('uRes'), t: uniforme('uT'), dpr: uniforme('uDpr'), win: uniforme('uWin'), x: uniforme('uX') };

    const reducido = matchMedia('(prefers-reduced-motion: reduce)');
    const dpr = Math.min(devicePixelRatio || 1, DPR_MAX);
    let t = 7;
    let antes = 0;
    let visible = true;
    let cuadro = 0;

    // Borde derecho del texto más ancho (el de las letras, no el de sus cajas).
    const bordeTexto = () => {
      let derecha = 0;
      for (const el of copia.querySelectorAll('h1, .lead, .hero-actions > :not([hidden])')) {
        const rango = document.createRange();
        rango.selectNodeContents(el);
        derecha = Math.max(derecha, rango.getBoundingClientRect().right);
      }
      return derecha;
    };

    const hazEscritorio = (h: DOMRect, v: DOMRect) => {
      let x = Math.min(v.right - v.width * 0.12, Math.max(bordeTexto() + 90, v.left + v.width * 0.6));
      // El haz no cae encima de un enlace del menú: se aparta a su derecha.
      const enlaces = [...document.querySelectorAll('header #navigation > a:not([hidden]), header .nav-boton, header .nav-contact')]
        .map((a) => a.getBoundingClientRect())
        .filter((r) => r.width)
        .sort((a, b) => a.left - b.left);
      for (const r of enlaces) {
        const izquierda = r.left - 28;
        const derecha = r.right + 28;
        if (x > izquierda && x < derecha) x = derecha + 6;
      }
      return Math.min(x, v.right - v.width * 0.08) - h.left;
    };

    const pintar = () => {
      gl.uniform1f(u.t, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const medir = () => {
      const h = hero.getBoundingClientRect();
      const v = ventana.getBoundingClientRect();
      canvas.width = Math.round(h.width * dpr);
      canvas.height = Math.round(h.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const caja = { l: v.left - h.left, t: v.top - h.top, r: v.right - h.left, b: v.bottom - h.top };
      const movil = parseFloat(getComputedStyle(hero).getPropertyValue('--haz-movil'));
      const x = movil ? h.width * movil / 100 : hazEscritorio(h, v);
      // En móvil también reducimos el grosor del haz y su halo, manteniendo el impacto en el canto de la ventana.
      const escala = Math.min(1, h.width / 960);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.dpr, dpr * escala);
      gl.uniform4f(u.win, caja.l / escala, caja.t / escala, caja.r / escala, caja.b / escala);
      gl.uniform1f(u.x, x / escala);
      // La capa escondida del hover deja libre la columna de luz y el canto de la ventana.
      hero.style.setProperty('--haz-x', `${x.toFixed(1)}px`);
      hero.style.setProperty('--win-t', `${caja.t.toFixed(1)}px`);
      // Filas de la capa escondida a la izquierda: el hueco sobre el titular y el que queda bajo los botones.
      const titular = copia.querySelector('h1')?.getBoundingClientRect();
      const botones = copia.querySelector('.hero-actions')?.getBoundingClientRect();
      if (titular && botones) {
        hero.style.setProperty('--copia-t', `${(titular.top - h.top).toFixed(1)}px`);
        hero.style.setProperty('--copia-b', `${(botones.bottom - h.top).toFixed(1)}px`);
      }
      ventana.style.setProperty('--impacto', `${(((x - caja.l) / v.width) * 100).toFixed(2)}%`);
      pintar();
    };

    const vuelta = (ahora: number) => {
      cuadro = 0;
      t += Math.min(0.05, antes ? (ahora - antes) / 1000 : 0);
      antes = ahora;
      pintar();
      seguir();
    };
    const seguir = () => {
      if (!cuadro && visible && !document.hidden && !reducido.matches) cuadro = requestAnimationFrame(vuelta);
    };
    const reanudar = () => {
      antes = 0;
      pintar();
      seguir();
    };

    const tamano = new ResizeObserver(medir);
    tamano.observe(hero);
    tamano.observe(copia);
    const vista = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      reanudar();
    });
    vista.observe(hero);
    document.addEventListener('visibilitychange', reanudar);
    reducido.addEventListener('change', reanudar);
    let vivo = true;
    document.fonts?.ready.then(() => vivo && medir());
    medir();
    seguir();

    return () => {
      vivo = false;
      cancelAnimationFrame(cuadro);
      tamano.disconnect();
      vista.disconnect();
      document.removeEventListener('visibilitychange', reanudar);
      reducido.removeEventListener('change', reanudar);
      quitarPuntero();
      gl.deleteBuffer(memoria);
      liberar();
    };
  }, []);

  return <canvas ref={lienzo} className="hx-cascada" aria-hidden="true" />;
}
