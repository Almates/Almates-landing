import { Aurora } from '@/components/aurora';
import { contacto } from '@/content/contacto';
import { DATOS_LEGALES } from '@/lib/legal';
import { ruta, type Idioma } from '@/lib/rutas';
import { ContactoCliente } from './contacto-cliente';

/**
 * Contacto: cabecera con la aurora de hilos y el cuadro de escritura (components/portada/contacto-cliente.tsx). La
 * aurora deja despejada `.contact-cabeza`; esa clase la leen las dos props de <Aurora />.
 */
export function Contacto({ idioma }: { idioma: Idioma }) {
  const textos = contacto[idioma];
  return (
    <section
      className="relative isolate bg-white pt-(--band) pb-[calc(var(--band)*1.1)] bajo:pt-8 bajo:pb-10"
      id="contact"
      aria-labelledby="contact-title"
    >
      <Aurora desde=".contact-cabeza" hasta=".contact-cabeza" segundos={46} />
      <div className="frame">
        <div className="contact-cabeza text-center">
          <h2 className="[font-size:clamp(2.5rem,5.2vw,4.8rem)] leading-[1.04] bajo:[font-size:clamp(2.2rem,3.4vw,3.2rem)]" id="contact-title">
            {textos.cabeza.titulo}
          </h2>
          <p className="mt-[1.3rem] [font-size:clamp(1.05rem,1.35vw,1.25rem)] text-pizarra text-balance bajo:mt-2 bajo:text-base">
            {textos.cabeza.texto}
          </p>
        </div>
        <ContactoCliente
          idioma={idioma}
          textos={textos}
          hrefPrivacidad={ruta('privacidad', idioma)}
          fecha={DATOS_LEGALES.fecha}
        />
      </div>
    </section>
  );
}
