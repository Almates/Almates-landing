import type { Metadata } from 'next';
import { Aurora } from '@/components/aurora';
import { DatosEstructurados } from '@/components/datos-estructurados';
import { MarcoPagina } from '@/components/marco-pagina';
import { PreguntaDetalle } from '@/components/portada/preguntas';
import { PLANOS } from '@/components/sistemas';
import { Boton } from '@/components/ui/boton';
import { Icono } from '@/components/ui/icono';
import { PANTALLAS, servicios, serviciosComunes, type IdServicio } from '@/content/servicios';
import { sistemas } from '@/content/sistemas';
import { metadatos } from '@/lib/metadatos';
import { ruta, url, WEB, type Idioma } from '@/lib/rutas';

const ORDEN: IdServicio[] = ['software', 'integracion', 'automatizacion'];

/** Fondo de la pantalla de la entrada: solo el marketplace lleva el azul claro; el resto, el azul de la marca. */
const FONDOS_PLANO: Record<IdServicio, string> = {
  software: 'bg-[#c4dcff]',
  integracion: 'bg-cobalto',
  automatizacion: 'bg-cobalto',
};

/** Etiquetas, título (con el sufijo de la marca) y descripción de la página; `og:title` y `og:description` repiten los de la página y no hay `og:image:alt`. */
export function metadatosServicio(servicio: IdServicio, idioma: Idioma): Metadata {
  const { titulo, descripcion } = servicios[idioma][servicio];
  return metadatos({ pagina: servicio, idioma, titulo: `${titulo} | Almates`, descripcion, ogTitulo: titulo, ogDescripcion: descripcion });
}

/** JSON-LD de la página: el servicio y la miga de pan. */
function datosServicio(servicio: IdServicio, idioma: Idioma) {
  const x = servicios[idioma][servicio];
  const comunes = serviciosComunes[idioma];
  const pagina = url(servicio, idioma);
  const inicio = url('inicio', idioma);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pagina}#servicio`,
        name: x.enlace,
        serviceType: x.servicio,
        description: x.descripcion,
        url: pagina,
        areaServed: comunes.zonas,
        provider: { '@type': 'Organization', '@id': `${WEB}/#empresa`, name: 'Almates', url: inicio },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: comunes.inicio, item: inicio },
          { '@type': 'ListItem', position: 2, name: x.enlace, item: pagina },
        ],
      },
    ],
  };
}

/** Señales: `h2` pegajoso a la izquierda y la lista a la derecha en pantallas anchas. */
const REJILLA_2 =
  'grid grid-cols-[1fr_1.4fr] items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 max-[960px]:grid-cols-[minmax(0,1fr)]';

/** Celdas de la tabla; las de la cabecera no llevan línea, las del cuerpo sí (`LINEA`). */
const CELDA =
  'w-[38%] px-6 py-[1.3rem] align-top first:w-[24%] first:pl-0 last:bg-[#eaf1ff] last:text-marino ' +
  'max-[720px]:w-auto! max-[720px]:px-[1.1rem]! max-[720px]:py-[0.9rem]!';

const LINEA = 'border-t border-solid border-linea max-[720px]:border-0!';

/** Recorrido de un caso: cada pieza apunta a la siguiente. En móvil pasa a filas con la etapa a la izquierda. */
function FlujoCaso({ etapas }: { etapas: { etapa: string; detalle: string }[] }) {
  return (
    <ol className="grid auto-cols-[minmax(0,1fr)] grid-flow-col gap-[0.3rem] text-marino max-[900px]:grid-flow-row">
      {etapas.map((paso, i) => {
        const primera = i === 0;
        const ultima = i === etapas.length - 1;
        const forma = ultima
          ? 'rounded-r-[0.4rem] bg-cobalto text-white [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,var(--punta)_50%)]'
          : primera
            ? 'rounded-l-[0.4rem] bg-[#e6eefb] [clip-path:polygon(0_0,calc(100%-var(--punta))_0,100%_50%,calc(100%-var(--punta))_100%,0_100%)]'
            : 'bg-[#e6eefb] [clip-path:polygon(0_0,calc(100%-var(--punta))_0,100%_50%,calc(100%-var(--punta))_100%,0_100%,var(--punta)_50%)]';
        return (
          <li
            className={`pt-[0.9rem] pr-2 pb-[0.95rem] ${primera ? 'pl-[1.1rem]' : 'pl-[1.6rem]'} [--punta:0.8rem] max-[900px]:grid max-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-[900px]:items-baseline max-[900px]:gap-x-4 max-[900px]:rounded-[0.3rem]! max-[900px]:px-4! max-[900px]:py-3! max-[900px]:[clip-path:none]! ${forma}`}
            key={paso.etapa}
          >
            <b className="block text-base leading-[1.35] tracking-[-0.02em]">{paso.etapa}</b>
            <span className={`mt-[0.2rem] block text-[0.88rem] leading-[1.35] max-[900px]:mt-0 ${ultima ? 'text-white' : 'text-pizarra'}`}>
              {paso.detalle}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Página de uno de los tres servicios. */
export function PaginaServicio({ idioma, servicio }: { idioma: Idioma; servicio: IdServicio }) {
  const x = servicios[idioma][servicio];
  const comunes = serviciosComunes[idioma];
  const contacto = `${ruta('inicio', idioma)}?type=${x.tipo}#contact`;
  const [titulos, ...filas] = x.tabla;
  const Plano = PLANOS[PANTALLAS[servicio]];

  return (
    <MarcoPagina idioma={idioma} pagina={servicio}>
      <DatosEstructurados datos={datosServicio(servicio, idioma)} />
      <main id="contenido">
        <section className="entrada relative isolate overflow-clip pt-[calc(var(--bar)+2rem)] pb-(--band)">
          <Aurora desde="h1" hasta=".entrada-texto" segundos={24} />
          <div className="frame">
            <nav className="flex flex-wrap gap-[0.7rem] text-[0.95rem] text-pizarra" aria-label={comunes.ruta}>
              <a className="underline underline-offset-[0.25em] hover:text-cobalto" href={ruta('inicio', idioma)}>
                {comunes.inicio}
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{x.enlace}</span>
            </nav>
            <div className="entrada-texto mt-[clamp(2rem,5vw,4rem)] mb-[clamp(2.5rem,5vw,4rem)] grid grid-cols-[1.35fr_1fr] items-end gap-x-[clamp(2rem,5vw,5rem)] gap-y-6 max-[960px]:grid-cols-[minmax(0,1fr)]">
              <h1 className="[font-size:clamp(2.4rem,5.2vw,4.9rem)] leading-[1.03] tracking-[-0.05em]">{x.h1}</h1>
              <div>
                <p className="[font-size:clamp(1.05rem,1.35vw,1.22rem)] leading-[1.6] text-[#3b4f68] text-pretty">{x.lead}</p>
                <Boton className="group mt-[1.6rem] max-[720px]:flex" href={contacto}>
                  {comunes.cuentanos}{' '}
                  <Icono id="i-derecha" className="transition-transform duration-300 ease-salida group-hover:translate-x-[3px]" />
                </Boton>
              </div>
            </div>
            <div
              className={`grid place-items-center overflow-clip rounded-[1.1rem] px-[clamp(1.25rem,3.4vw,2.75rem)] py-[clamp(1.25rem,5vw,4.5rem)] shadow-[0_50px_80px_-45px_#17367a80] [&_.cap]:max-w-[56rem] ${FONDOS_PLANO[servicio]}`}
              aria-hidden="true"
            >
              <Plano idioma={idioma} />
            </div>
          </div>
        </section>

        <section className="pb-(--band)">
          <div className={`frame ${REJILLA_2}`}>
            <h2 className="sticky top-[calc(var(--bar)+2.5rem)] max-[960px]:static">{x.senalesTitulo}</h2>
            <ul>
              {x.senales.map((senal) => (
                <li className="border-t border-solid border-linea py-[1.7rem] last:border-b" key={senal.titulo}>
                  <h3 className="[font-size:clamp(1.3rem,2.2vw,1.85rem)] leading-[1.2]">{senal.titulo}</h3>
                  <p className="mt-2 max-w-[34em] text-pizarra">{senal.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-nube py-(--band)">
          <div className="frame">
            <h2>{x.ofreceTitulo}</h2>
            <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-[1fr_1fr] gap-px overflow-hidden rounded-[1.1rem] bg-linea max-[720px]:grid-cols-[minmax(0,1fr)]">
              {x.ofrece.map((item) => (
                <li className="bg-white p-[clamp(1.5rem,3.4vw,2.75rem)]" key={item.titulo}>
                  <h3 className="[font-size:clamp(1.25rem,1.9vw,1.6rem)] leading-[1.25]">{item.titulo}</h3>
                  <p className="mt-[0.6rem] max-w-[30em] text-pizarra">{item.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-(--band)">
          <div className="frame">
            <div className="grid grid-cols-[1.4fr_1fr] items-end gap-x-[clamp(2rem,6vw,6rem)] gap-y-4 max-[960px]:grid-cols-[minmax(0,1fr)]">
              <h2>{x.tablaTitulo}</h2>
              <p className="text-pizarra">{x.tablaTexto}</p>
            </div>
            <table className="mt-[clamp(2rem,4vw,3.5rem)] w-full border-collapse text-left leading-[1.5] max-[720px]:block">
              <thead className="max-[720px]:hidden">
                <tr>
                  {titulos.map((titulo, i) =>
                    i === 0 && !titulo ? (
                      <td className={`${CELDA} text-[1.15rem] tracking-[-0.02em] text-pizarra`} key={i} />
                    ) : (
                      <th
                        className={`${CELDA} text-[1.15rem] tracking-[-0.02em] ${i === titulos.length - 1 ? 'rounded-t-[0.8rem]' : ''}`}
                        scope="col"
                        key={i}
                      >
                        {titulo}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="max-[720px]:block">
                {filas.map((fila, f) => (
                  <tr
                    className="max-[720px]:mb-4 max-[720px]:block max-[720px]:overflow-hidden max-[720px]:rounded-[0.8rem] max-[720px]:border max-[720px]:border-solid max-[720px]:border-linea"
                    key={fila[0]}
                  >
                    {fila.map((celda, i) => {
                      const ultimaFila = f === filas.length - 1;
                      const esquina = i === fila.length - 1 && ultimaFila ? 'rounded-b-[0.8rem] max-[720px]:rounded-none!' : 'max-[720px]:rounded-none!';
                      if (i === 0) {
                        return (
                          <th className={`${CELDA} ${LINEA} max-[720px]:block max-[720px]:text-[1.15rem] ${esquina}`} scope="row" key={i}>
                            {celda}
                          </th>
                        );
                      }
                      return (
                        <td
                          className={`${CELDA} ${LINEA} text-pizarra last:text-marino max-[720px]:block max-[720px]:before:block max-[720px]:before:text-[0.9rem] max-[720px]:before:font-bold max-[720px]:before:text-marino max-[720px]:before:content-[attr(data-titulo)] ${esquina}`}
                          data-titulo={titulos[i]}
                          key={i}
                        >
                          {celda}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-fondo-oscuro py-(--band) text-white [&_:focus-visible]:outline-cielo">
          <div className="frame">
            <h2>{comunes.proyectos}</h2>
            <div className="mt-[clamp(2rem,4vw,3.5rem)]">
              {x.casos.map((id) => {
                const caso = sistemas[idioma][id];
                return (
                  <article
                    className="grid scroll-mt-4 grid-cols-[1fr_1.4fr] items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-6 border-t border-solid border-[#aec8ff33] py-[clamp(1.8rem,3.5vw,2.8rem)] max-[960px]:grid-cols-[minmax(0,1fr)]"
                    id={id}
                    key={id}
                  >
                    <div>
                      <h3 className="[font-size:clamp(1.35rem,2.2vw,1.85rem)] leading-[1.2]">{caso.titulo}</h3>
                      <p className="mt-[0.7rem] text-[1.03rem] leading-[1.6] text-suave">{caso.resumen}</p>
                    </div>
                    <FlujoCaso etapas={caso.flujo} />
                    <details className="group col-span-full">
                      <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-[0.7rem] font-bold text-cielo after:-mt-1 after:size-2 after:rotate-45 after:border-2 after:border-solid after:border-t-0 after:border-l-0 after:border-current after:content-[''] group-open:after:mt-1 group-open:after:rotate-[225deg] [&::-webkit-details-marker]:hidden">
                        {comunes.comoResolvimos}
                      </summary>
                      <dl className="mt-4 grid grid-cols-[repeat(3,minmax(0,1fr))] gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-6 max-[960px]:grid-cols-[minmax(0,1fr)]">
                        {caso.claves.map((clave) => (
                          <div key={clave.termino}>
                            <dt className="leading-[1.4] font-bold tracking-[-0.02em]">{clave.termino}</dt>
                            <dd className="mt-[0.4rem] text-base leading-[1.6] text-suave">{clave.definicion}</dd>
                          </div>
                        ))}
                      </dl>
                      <ul className="mt-[1.6rem] flex flex-wrap gap-[0.4rem]" aria-label={caso.etiquetaTecnologias}>
                        {caso.tecnologias.map((tecnologia) => (
                          <li className="rounded-[0.25rem] bg-[#ffffff1a] px-[0.6rem] py-[0.2rem] [font:500_0.82rem/1.5_var(--font-mono)]" key={tecnologia}>
                            {tecnologia}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-(--band)">
          <div className="frame grid grid-cols-[1fr_1.4fr] items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 max-[960px]:grid-cols-[minmax(0,46rem)] max-[960px]:justify-center max-[960px]:gap-y-16">
            <h2 className="sticky top-[calc(var(--bar)+2.5rem)] max-[960px]:static">{comunes.preguntas}</h2>
            <div>
              {x.preguntas.map((p, i) => (
                <PreguntaDetalle pregunta={p.pregunta} respuesta={p.respuesta} abierta={i === 0} key={p.pregunta} />
              ))}
            </div>
          </div>
        </section>

        <section className="pb-(--band) text-center">
          <div className="frame rounded-[1.3rem] bg-nube px-[clamp(1.2rem,4vw,4rem)] py-[clamp(2.8rem,7vw,6rem)]">
            <h2 className="mx-auto max-w-[14em]">{x.cierre}</h2>
            <Boton className="group mt-8 max-[720px]:flex" href={contacto}>
              {comunes.cuentanos}{' '}
              <Icono id="i-derecha" className="transition-transform duration-300 ease-salida group-hover:translate-x-[3px]" />
            </Boton>
            <p className="mt-[clamp(2rem,4vw,3rem)] [font-size:1rem] text-pizarra">{comunes.tambien}</p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-[0.2rem]">
              {ORDEN.filter((otro) => otro !== servicio).map((otro) => (
                <a className="group inline-flex min-h-11 items-center gap-[0.6rem] font-bold text-cobalto" href={ruta(otro, idioma)} key={otro}>
                  {servicios[idioma][otro].enlace}{' '}
                  <Icono id="i-derecha" className="transition-transform duration-300 ease-salida group-hover:translate-x-[3px]" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </MarcoPagina>
  );
}
