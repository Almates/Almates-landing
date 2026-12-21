'use client';

import { useEffect, useRef } from 'react';

/**
 * Movimiento de Usos: cada tarjeta entra al asomar y las seis mini interfaces trabajan solas mientras la sección se
 * ve. Los textos y números salen del propio HTML, así que vale para los dos idiomas. Con movimiento reducido solo
 * queda la entrada, sin desplazamiento (app/usos.css), y las pantallas se quedan quietas.
 */
export function UsosVivos() {
  const ancla = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const seccion = ancla.current?.closest('section');
    if (!seccion) return;
    const $ = <T extends Element = HTMLElement>(sel: string) => seccion.querySelector<T>(sel);
    const $$ = <T extends Element = HTMLElement>(sel: string) => [...seccion.querySelectorAll<T>(sel)];
    const limpiezas: (() => void)[] = [];

    const entrada = new IntersectionObserver(
      (cambios) => {
        for (const c of cambios) {
          if (!c.isIntersecting) continue;
          c.target.classList.add('visto');
          entrada.unobserve(c.target);
        }
      },
      { threshold: 0.15 },
    );
    $$('.ux-tarjeta').forEach((t) => entrada.observe(t));
    limpiezas.push(() => entrada.disconnect());

    let visible = false;
    let vivo = true;
    const vista = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vista.observe(seccion);
    limpiezas.push(() => vista.disconnect());

    // Cada bucle espera mientras la sección no se ve y se corta al desmontar (después de restaurar el HTML).
    const espera = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const turno = async (ms: number) => {
      await espera(ms);
      while (vivo && !visible) await espera(400);
      if (!vivo) throw new Error('fin');
    };
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bucle = (paso: () => Promise<void>, restaurar: () => void) => {
      if (quieto) return;
      limpiezas.push(restaurar);
      (async () => {
        try {
          for (;;) await paso();
        } catch {
          // Desmontado: el estado original ya se ha restaurado.
        }
      })();
    };
    // Escribe `n` con el separador de miles de la muestra («1.936» o «1,936»).
    const conMiles = (n: number, muestra: string) => {
      const sep = /\d([.,])\d{3}$/.exec(muestra)?.[1] ?? '';
      const s = String(n);
      return sep && s.length > 3 ? `${s.slice(0, -3)}${sep}${s.slice(-3)}` : s;
    };
    const numero = (texto: string) => Number(texto.replace(/[.,]/g, ''));

    // Reservas: llega el correo, se crea la reserva y sale la confirmación.
    const reservas = $('.ux-reservas');
    const filas = $$('.ux-reservas .ux-fila');
    if (reservas && filas.length) {
      bucle(
        async () => {
          reservas.classList.add('vivo');
          await turno(500);
          for (const f of filas) {
            f.classList.add('on');
            await turno(1100);
          }
          await turno(2600);
          filas.forEach((f) => f.classList.remove('on'));
        },
        () => {
          reservas.classList.remove('vivo');
          filas.forEach((f) => f.classList.remove('on'));
        },
      );
    }

    // Pedidos: la IA escribe cada código y al final se reservan las unidades.
    const codigos = $$('.ux-pedidos code');
    const boton = $('.ux-pedidos .ux-boton');
    if (codigos.length && boton) {
      const textos = codigos.map((c) => c.textContent ?? '');
      const textoBoton = boton.textContent ?? '';
      const restaurar = () => {
        codigos.forEach((c, i) => {
          c.textContent = textos[i];
          c.classList.remove('escribe');
        });
        boton.classList.remove('on');
        boton.textContent = textoBoton;
      };
      bucle(async () => {
        restaurar();
        codigos.forEach((c) => (c.textContent = ''));
        await turno(700);
        for (const [i, c] of codigos.entries()) {
          c.classList.add('escribe');
          for (const letra of textos[i]) {
            c.textContent += letra;
            await turno(70);
          }
          c.classList.remove('escribe');
          await turno(350);
        }
        await turno(600);
        boton.classList.add('on');
        boton.textContent = boton.dataset.hecho ?? textoBoton;
        await turno(3200);
      }, restaurar);
    }

    // Facturas: el importe se extrae contando y después se aprueba.
    const importe = $('.ux-facturas [data-importe]');
    const aprobar = $('.ux-facturas .ux-aprobar');
    if (importe && aprobar) {
      const muestra = importe.dataset.importe ?? '';
      const final = numero(muestra);
      const restaurar = () => {
        importe.textContent = muestra;
        aprobar.classList.remove('on');
      };
      bucle(async () => {
        aprobar.classList.remove('on');
        const pasos = 28;
        for (let i = 1; i <= pasos; i++) {
          importe.textContent = conMiles(Math.round(final * (1 - (1 - i / pasos) ** 3)), muestra);
          await turno(40);
        }
        await turno(900);
        aprobar.classList.add('on');
        await turno(3400);
      }, restaurar);
    }

    // Solicitudes: cada correo pasa de «Clasificando…» a su equipo.
    const etiquetas = $$('.ux-solicitudes li em');
    if (etiquetas.length) {
      const equipos = etiquetas.map((e) => e.textContent ?? '');
      const restaurar = () =>
        etiquetas.forEach((e, i) => {
          e.textContent = equipos[i];
          e.classList.remove('espera');
        });
      bucle(async () => {
        etiquetas.forEach((e) => {
          e.textContent = e.dataset.espera ?? '';
          e.classList.add('espera');
        });
        await turno(900);
        for (const [i, e] of etiquetas.entries()) {
          await turno(800);
          e.textContent = equipos[i];
          e.classList.remove('espera');
        }
        await turno(3000);
      }, restaurar);
    }

    // Tienda y almacén: cada venta baja el stock en los dos lados a la vez.
    const tienda = $('.ux-tienda');
    const venta = $('.ux-tienda .ux-venta');
    const stocks = $$('.ux-tienda [data-stock]');
    if (tienda && venta && stocks.length) {
      const inicial = numero(stocks[0].textContent ?? '12');
      let stock = inicial;
      const restaurar = () => {
        tienda.classList.remove('vivo', 'pulso');
        venta.classList.remove('on');
        stocks.forEach((s) => {
          s.textContent = String(inicial);
          s.classList.remove('cambia');
        });
      };
      bucle(async () => {
        tienda.classList.add('vivo');
        await turno(1200);
        venta.classList.add('on');
        await turno(500);
        tienda.classList.remove('pulso');
        void tienda.offsetWidth;
        tienda.classList.add('pulso');
        await turno(650);
        stock = stock > inicial - 4 ? stock - 1 : inicial;
        stocks.forEach((s) => {
          s.textContent = String(stock);
          s.classList.add('cambia');
        });
        await turno(1600);
        stocks.forEach((s) => s.classList.remove('cambia'));
        venta.classList.remove('on');
      }, restaurar);
    }

    // Control interno: el dato cambia a la vez para todas las áreas.
    const datos = $$('.ux-control [data-dato]');
    if (datos.length) {
      const muestra = datos[0].textContent ?? '';
      const inicial = numero(muestra);
      let dato = inicial;
      const restaurar = () =>
        datos.forEach((d) => {
          d.textContent = muestra;
          d.classList.remove('cambia');
        });
      bucle(async () => {
        await turno(3000);
        dato = dato > inicial - 12 ? dato - 4 : inicial;
        datos.forEach((d) => {
          d.textContent = conMiles(dato, muestra);
          d.classList.add('cambia');
        });
        await turno(1400);
        datos.forEach((d) => d.classList.remove('cambia'));
      }, restaurar);
    }

    return () => {
      vivo = false;
      limpiezas.forEach((l) => l());
    };
  }, []);

  return <span ref={ancla} hidden />;
}
