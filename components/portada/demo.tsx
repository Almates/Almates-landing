import { demo } from '@/content/demo';
import type { Idioma } from '@/lib/rutas';
import { DemoCliente, SeccionDemo } from './demo-cliente';

/**
 * Demo de pedidos: llega un PDF y sale un pedido listo. La sección sigue con `hidden` hasta que la demo está montada.
 * Las clases `demo-hueco` y el id `ejemplo` los lee el movimiento ligado al desplazamiento (dist/motion.js, Tarea 16).
 */
export function Demo({ idioma }: { idioma: Idioma }) {
  const textos = demo[idioma];
  return (
    <SeccionDemo>
      <div className="frame mb-[clamp(1.8rem,3.5vw,3rem)] text-center">
        <h2 id="demo-titulo">{textos.titulo}</h2>
        <p className="mt-[0.9rem] text-pizarra">{textos.intro}</p>
      </div>
      <div className="frame demo-hueco">
        <DemoCliente textos={textos} idioma={idioma} />
      </div>
    </SeccionDemo>
  );
}
