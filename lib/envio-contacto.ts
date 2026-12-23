import type { ProgramaContacto, TipoContacto } from '@/content/contacto';
import type { Idioma } from './rutas';

export interface Consulta {
  id: string;
  idioma: Idioma;
  tipo: TipoContacto;
  tarea: string;
  programas: readonly ProgramaContacto[];
  nombre: string;
  correo: string;
  empresa: string;
  telefono: string;
  privacidad: string;
  acepta: boolean;
  web: string;
}

export function urlContacto(valor?: string): string {
  const url = valor?.trim() ?? '';
  if (url && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
    throw new Error('NEXT_PUBLIC_CONTACTO_URL debe ser la URL /exec de Google Apps Script.');
  }
  return url;
}

type Resultado = 'recibida' | 'limite' | 'datos' | 'version' | 'error';

export async function enviarConsulta(url: string, datos: Consulta): Promise<Resultado> {
  try {
    // POST simple: Apps Script recibe JSON en e.postData.contents sin preflight.
    const respuesta = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(25000),
    });
    if (!respuesta.ok) return 'error';
    const recibo = await respuesta.json();
    if (recibo?.ok === true && recibo.id === datos.id) return 'recibida';
    if (recibo?.ok === false && ['limite', 'datos', 'version'].includes(recibo.error)) return recibo.error;
  } catch {
    // Una interrupción de red o una pantalla de login de Google no confirman la recepción.
  }
  return 'error';
}
