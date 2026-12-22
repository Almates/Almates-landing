/** Datos que aparecen en las páginas legales. Lo que esté vacío sale como «Pendiente» y esa página no se indexa. */
export const DATOS_LEGALES = {
  titular: 'ALMATECH LLC',
  identificacion: '6000111614', // Número de registro de la Secretaría de Estado de Texas.
  domicilio: 'Richmond, Texas',
  ley: { es: 'las leyes del estado de Texas', en: 'the laws of the State of Texas' },
  correo: 'almatech@tecalmates.com',
  conservacion: { es: '12 meses', en: '12 months' },
  plazo: { es: '10 días hábiles', en: '10 business days' },
  fecha: '2026-12-22', // Fecha de la versión. Cámbiala cuando cambie un texto legal
};

export type DatosLegales = typeof DATOS_LEGALES;

const OBLIGATORIOS = ['titular', 'identificacion', 'domicilio', 'ley'] as const;

export function faltan(datos: DatosLegales = DATOS_LEGALES): string[] {
  return OBLIGATORIOS.filter((clave) => {
    const valor = datos[clave];
    return typeof valor === 'string' ? valor.trim() === '' : !valor.es.trim() || !valor.en.trim();
  });
}

export function legalesCompletos(datos: DatosLegales = DATOS_LEGALES): boolean {
  return faltan(datos).length === 0;
}
