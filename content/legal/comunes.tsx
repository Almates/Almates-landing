import { DATOS_LEGALES } from '@/lib/legal';

/** Enlace al correo de contacto, igual que `CORREO` de paginas/generar.py. */
export function Correo() {
  return <a href={`mailto:${DATOS_LEGALES.correo}`}>{DATOS_LEGALES.correo}</a>;
}

/** Dato que falta: resaltado para que se vea que la página legal aún no está completa. */
export function Pendiente({ texto }: { texto: string }) {
  return (
    <mark className="pendiente rounded-[0.3rem] bg-[#ffe9a8] px-2 py-[0.1rem] font-semibold text-[#5b4300]">{texto}</mark>
  );
}

/** Un dato de `DATOS_LEGALES`: su valor, o «Pendiente: …» si está vacío (`dato()` de generar.py). */
export function Dato({ valor, pendiente }: { valor: string; pendiente?: string }) {
  return valor ? <span>{valor}</span> : <Pendiente texto={pendiente ?? ''} />;
}
