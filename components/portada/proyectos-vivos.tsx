'use client';

import { useEffect, useRef } from 'react';

/**
 * Movimiento de la sección de proyectos: cada tarjeta entra al asomar, un brillo de su color sigue al puntero
 * (`--mx`, `--my`) y las tres pantallas trabajan solas mientras la sección está a la vista. Los textos que usa
 * salen de las propias pantallas, así que vale para los dos idiomas. Con movimiento reducido solo queda el brillo.
 */
export function ProyectosVivos() {
  const ancla = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const seccion = ancla.current?.closest('section');
    if (!seccion) return;
    const tarjetas = [...seccion.querySelectorAll<HTMLElement>('.sistema')];
    const limpiezas: (() => void)[] = [];

    tarjetas.forEach((tarjeta, n) => {
      tarjeta.style.setProperty('--n', String(n));
      const mover = (e: PointerEvent) => {
        const r = tarjeta.getBoundingClientRect();
        tarjeta.style.setProperty('--mx', `${e.clientX - r.left}px`);
        tarjeta.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      tarjeta.addEventListener('pointermove', mover);
      limpiezas.push(() => tarjeta.removeEventListener('pointermove', mover));
    });

    // Entrada: cada tarjeta al asomar (en el móvil van una debajo de otra).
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
    tarjetas.forEach((t) => entrada.observe(t));
    limpiezas.push(() => entrada.disconnect());

    let visible = false;
    let vivo = true;
    const vista = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vista.observe(seccion);
    limpiezas.push(() => vista.disconnect());

    // Cada bucle espera mientras la sección no se ve y se corta al desmontar.
    const espera = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const turno = async (ms: number) => {
      await espera(ms);
      while (vivo && !visible) await espera(400);
      if (!vivo) throw new Error('fin');
    };
    // Con movimiento reducido las pantallas se quedan quietas.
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

    // Software a medida: alguien busca un producto y el catálogo se filtra.
    const campo = seccion.querySelector<HTMLElement>('.cap-mercado .cap-campo');
    const rejilla = seccion.querySelector<HTMLElement>('.cap-mercado .cap-productos');
    if (campo && rejilla) {
      const original = campo.textContent ?? '';
      const productos = [...rejilla.children].slice(0, 3);
      let n = 2;
      const restaurar = () => {
        campo.classList.remove('escribe');
        campo.textContent = original;
        rejilla.classList.remove('filtra');
        productos.forEach((p) => p.classList.remove('elegido'));
      };
      bucle(async () => {
        await turno(0);
        const elegido = productos[n];
        n = (n + 1) % productos.length;
        const palabra = (elegido.querySelector('b')?.textContent ?? '').split(' ')[0];
        campo.classList.add('escribe');
        campo.textContent = '';
        for (const letra of palabra) {
          campo.textContent += letra;
          await turno(110);
        }
        rejilla.classList.add('filtra');
        elegido.classList.add('elegido');
        await turno(2200);
        restaurar();
        await turno(1600);
      }, restaurar);
    }

    // Integración: llega el pago de la factura pendiente y cambia de estado.
    const filas = [...seccion.querySelectorAll<HTMLElement>('.cap-facturas tr')].slice(1);
    const pendiente = filas.find((f) => f.querySelector('em:not(.si)'));
    const pagada = seccion.querySelector('.cap-facturas em.si');
    const marca = pendiente?.querySelector('em');
    if (pendiente && pagada && marca) {
      const textoPendiente = marca.textContent ?? '';
      const encendida = filas.find((f) => f.classList.contains('on'));
      const restaurar = () => {
        marca.textContent = textoPendiente;
        marca.classList.remove('si', 'cambia');
        filas.forEach((f) => f.classList.toggle('on', f === encendida));
      };
      bucle(async () => {
        await turno(0);
        filas.forEach((f) => f.classList.toggle('on', f === pendiente));
        await turno(1400);
        marca.textContent = pagada.textContent;
        marca.classList.add('si', 'cambia');
        await turno(2600);
        marca.classList.remove('cambia');
        filas.forEach((f) => f.classList.toggle('on', f === filas[0]));
        await turno(1800);
        marca.textContent = textoPendiente;
        marca.classList.remove('si');
        await turno(800);
      }, restaurar);
    }

    // Automatización con IA: los correos entran de uno en uno y se clasifican al llegar.
    const correos = [...seccion.querySelectorAll<HTMLElement>('.cap-correo li')];
    if (correos.length) {
      const restaurar = () => correos.forEach((li) => li.classList.remove('llega', 'sin-clase'));
      bucle(async () => {
        await turno(0);
        correos.forEach((li) => li.classList.add('llega', 'sin-clase'));
        await turno(500);
        for (const li of correos) {
          li.classList.remove('llega');
          await turno(650);
          li.classList.remove('sin-clase');
          await turno(500);
        }
        await turno(4000);
      }, restaurar);
    }

    return () => {
      vivo = false;
      limpiezas.forEach((l) => l());
    };
  }, []);

  return <span ref={ancla} hidden />;
}
