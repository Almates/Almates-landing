export type Escritura = (() => void) | void;
export type Lector = () => Escritura;

const lectores: Lector[] = [];
let pendiente = 0;
let tamano: ResizeObserver | undefined;

// Primero se mide todo el DOM y después se escribe, como en dist/motion.js.
function cuadro() {
  pendiente = 0;
  const escrituras = [...lectores].map((lector) => lector());
  for (const escritura of escrituras) {
    if (typeof escritura === 'function') escritura();
  }
}

function pedir() {
  if (!pendiente) pendiente = requestAnimationFrame(cuadro);
}

/** Registra un lector. Devuelve la función para darlo de baja. También pide un cuadro (para pintar al montar). */
export function alCuadro(lector: Lector): () => void {
  lectores.push(lector);
  // Las escuchas y el observador se comparten mientras quede algún lector.
  if (lectores.length === 1) {
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    window.addEventListener('pageshow', pedir);
    tamano = new ResizeObserver(pedir);
    tamano.observe(document.body);
  }
  pedir();

  let registrado = true;
  return () => {
    if (!registrado) return;
    registrado = false;
    lectores.splice(lectores.indexOf(lector), 1);
    if (lectores.length) return;

    window.removeEventListener('scroll', pedir);
    window.removeEventListener('resize', pedir);
    window.removeEventListener('pageshow', pedir);
    tamano?.disconnect();
    tamano = undefined;
    if (pendiente) cancelAnimationFrame(pendiente);
    pendiente = 0;
  };
}

/** Pide un cuadro aunque no haya scroll (p. ej. tras limpiar estilos). */
export function pedirCuadro(): void {
  pedir();
}
