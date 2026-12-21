import type { Pagina } from './rutas';
import { ruta, type Idioma } from './rutas';

/** Página en la que se pinta el menú y el pie: una de las 7 de `lib/rutas.ts` o la 404. */
export type PaginaMarco = Pagina | 'perdida';

export interface Enlace {
  clave: string;
  href: string;
  /** Es la página en la que estamos (`aria-current="page"`). */
  actual: boolean;
}

/** En la portada los apartados van sin ruta (`#services`). En las demás, con la ruta de la portada. */
export function inicioDe(idioma: Idioma, pagina: PaginaMarco): string {
  return pagina === 'inicio' ? '' : ruta('inicio', idioma);
}

const SERVICIOS = [
  ['software', 'software'],
  ['integracion', 'integration'],
  ['automatizacion', 'ai'],
] as const;

/** Valores de `?type=` que el formulario de contacto reconoce desde una página de servicio. */
export type TipoServicio = (typeof SERVICIOS)[number][1];

/** Tipo de proyecto con el que el formulario de contacto llega preseleccionado desde cada página de servicio. */
export function tipoDe(pagina: PaginaMarco): string | undefined {
  return SERVICIOS.find(([p]) => p === pagina)?.[1];
}

export function esServicio(pagina: PaginaMarco): boolean {
  return tipoDe(pagina) !== undefined;
}

export function enlacesServicios(idioma: Idioma, pagina: PaginaMarco): (Enlace & { clave: 'software' | 'integracion' | 'automatizacion' })[] {
  return SERVICIOS.map(([clave]) => ({ clave, href: ruta(clave, idioma), actual: clave === pagina }));
}

/** Cada sistema se explica dentro de la página de servicio a la que pertenece. */
const SISTEMAS = [
  ['atencionCorreo', 'automatizacion', 'email-support'],
  ['asistenteDocumental', 'automatizacion', 'document-assistant'],
  ['plataformaFinanciera', 'software', 'financial-platform'],
  ['facturacion', 'integracion', 'billing'],
  ['marketplace', 'software', 'marketplace'],
  ['clinica', 'software', 'clinic'],
  ['galeria', 'software', 'art-gallery'],
] as const;

export function enlacesSistemas(idioma: Idioma) {
  return SISTEMAS.map(([clave, pagina, ancla]) => ({ clave, href: `${ruta(pagina, idioma)}#${ancla}` }));
}
