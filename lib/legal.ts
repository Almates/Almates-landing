/** Datos que aparecen en las páginas legales. Lo que esté vacío sale como «Pendiente» y esa página no se indexa. */
export const DATOS_LEGALES = {
  titular: '', // Nombre legal de la empresa o de la persona responsable
  identificacion: '', // Número fiscal o de registro
  domicilio: '', // Dirección completa
  ley: { es: '', en: '' }, // «las leyes de México» / «the laws of Mexico»
  correo: 'almatech@tecalmates.com',
  conservacion: { es: '12 meses', en: '12 months' },
  plazo: { es: '10 días hábiles', en: '10 business days' },
  fecha: '2026-12-20', // Fecha de la versión. Cámbiala cuando cambie un texto legal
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
