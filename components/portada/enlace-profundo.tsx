'use client';

import { useEffect } from 'react';

/**
 * Enlaces profundos de la portada (/#services, /#faq, /#contact, /?type=software#contact): el navegador salta al
 * fragmento con la página recién llegada, antes de hidratar, y lo que aparece después (el formulario, las secciones
 * que muestran su contenido con JavaScript) empuja el destino. Tras hidratar se espera un cuadro y se vuelve a él sin
 * animación, respetando `scroll-padding-top` de la cabecera. Antes lo hacía la demo de pedidos al mostrarse.
 * Va al final de <main>: su efecto corre después de los del resto de secciones.
 */
/** Id del fragmento, o '' si está mal codificado (`/#%`), para no romper la portada por una URL rara. */
function idDelFragmento(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return '';
  }
}

export function EnlaceProfundo() {
  useEffect(() => {
    const id = idDelFragmento(location.hash);
    const destino = id ? document.getElementById(id) : null;
    if (!destino) return;
    const cuadro = requestAnimationFrame(() => destino.scrollIntoView({ block: 'start', behavior: 'instant' }));
    return () => cancelAnimationFrame(cuadro);
  }, []);
  return null;
}
