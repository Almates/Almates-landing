import { enlaces } from '@/content/enlaces';
import { menu, nombresIdioma } from '@/content/menu';
import { enlacesServicios, enlacesSistemas, esServicio, inicioDe, type PaginaMarco } from '@/lib/navegacion';
import { otroIdioma, ruta, type Idioma } from '@/lib/rutas';
import { MenuCliente } from './menu-cliente';
import { SelectorIdioma } from './selector-idioma';

const ENLACE_PANEL =
  'block py-[0.36rem] text-[1.12rem] leading-[1.4] tracking-[-0.015em] text-inherit bg-none ' +
  'hover:text-(color:--m-acento) aria-[current]:underline aria-[current]:underline-offset-[0.3em] aria-[current]:[text-decoration-thickness:1px] ' +
  'max-[960px]:py-[0.6rem] max-[960px]:text-[1.05rem]';
const TITULO_PANEL = 'mb-2 text-[0.9rem] font-medium opacity-65';

/** Enlace de salto, cabecera con el menú y selector de idioma. En la 404 el selector va a `/es/`. */
export function Menu({ idioma, pagina }: { idioma: Idioma; pagina: PaginaMarco }) {
  const t = menu[idioma];
  const e = enlaces[idioma];
  const portada = pagina === 'inicio';
  const inicio = inicioDe(idioma, pagina);
  const nombres: Record<string, string> = { ...e.servicios, ...e.sistemas };

  const logo = (clase: string, src: string) => (
    // Logotipo SVG estático: next/image no aporta nada en una exportación estática.
    // eslint-disable-next-line @next/next/no-img-element
    <img className={clase} src={src} width={162} height={30} alt="" />
  );
  const marca = portada ? (
    <a className="grid" href="#home" aria-label={t.inicio}>
      {logo('[grid-area:1/1] w-40 h-auto max-[960px]:w-[8.6rem] opacity-[calc(1_-_var(--m-claro))]', '/assets/almates.svg')}
      {logo('[grid-area:1/1] w-40 h-auto max-[960px]:w-[8.6rem] opacity-(--m-claro)', '/assets/almates-tinta.svg')}
    </a>
  ) : (
    <a href={ruta('inicio', idioma)} aria-label={t.inicio}>
      {logo('w-40 h-auto max-[960px]:w-[8.6rem]', '/assets/almates.svg')}
    </a>
  );

  const columnas = [
    {
      titulo: e.servicios.titulo,
      enlaces: [
        ...enlacesServicios(idioma, pagina).map((x) => ({ href: x.href, texto: nombres[x.clave], actual: x.actual })),
        { href: `${inicio}#support`, texto: e.servicios.soporte, actual: false },
      ],
    },
    {
      titulo: e.sistemas.titulo,
      enlaces: enlacesSistemas(idioma).map((x) => ({ href: x.href, texto: nombres[x.clave], actual: false })),
    },
    {
      titulo: t.conocenos,
      enlaces: [
        { href: `${inicio}#process`, texto: e.comoTrabajamos, actual: false },
        { href: `${inicio}#technologies`, texto: e.tecnologias, actual: false },
        { href: `${inicio}#faq`, texto: e.preguntas, actual: false },
      ],
    },
  ];
  const panel = (
    <div className="frame min-[961px]:grid min-[961px]:grid-cols-[repeat(3,max-content)] min-[961px]:gap-[clamp(3rem,7vw,6.5rem)] min-[961px]:pt-5 min-[961px]:pb-9 max-[960px]:grid max-[960px]:w-auto max-[960px]:gap-[1.4rem] max-[960px]:border-l max-[960px]:border-(color:--line-dark) max-[960px]:pt-[0.3rem] max-[960px]:pr-0 max-[960px]:pb-[1.2rem] max-[960px]:pl-4">
      {columnas.map((columna, n) => (
        <div key={n} role="group" aria-labelledby={`menu-${n + 1}`}>
          {/* El botón ya dice «Servicios» en móvil. */}
          <p id={`menu-${n + 1}`} className={`${TITULO_PANEL} ${n === 0 ? 'max-[960px]:hidden' : ''}`}>
            {columna.titulo}
          </p>
          {columna.enlaces.map((x) => (
            <a key={x.href} className={ENLACE_PANEL} href={x.href} aria-current={x.actual ? 'page' : undefined}>
              {x.texto}
            </a>
          ))}
        </div>
      ))}
    </div>
  );

  const otro = otroIdioma(idioma);
  return (
    <>
      <a
        className="fixed top-4 left-4 z-15 -translate-y-[180%] bg-white px-4 py-3 text-marino focus:translate-y-0"
        href="#contenido"
      >
        {t.saltar}
      </a>
      <MenuCliente
        textos={t}
        hrefs={{
          demo: `${inicio}#demo`,
          usos: `${inicio}#use-cases`,
          proyectos: `${inicio}#projects`,
          proceso: `${inicio}#process`,
          contacto: `${inicio}#contact`,
        }}
        portada={portada}
        dentro={esServicio(pagina)}
        noImprimir={!portada}
        marca={marca}
        panel={panel}
        selector={
          <SelectorIdioma
            donde="menu"
            href={pagina === 'perdida' ? '/es/' : ruta(pagina, otro)}
            idioma={otro}
            nombre={nombresIdioma[otro]}
          />
        }
      />
    </>
  );
}
