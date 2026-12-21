/** Rellena los huecos {0}, {1}… de una plantilla de texto, como la función `t()` de la web estática (dist/menu.js). */
export function formatear(plantilla: string, ...valores: (string | number)[]): string {
  return plantilla.replace(/\{(\d)\}/g, (_, i: string) => String(valores[Number(i)]));
}

/** Importes: en inglés `$1,234.56` y en español `1.234,56 €`, con separador de miles también en cuatro cifras. */
export function formatoDinero(idioma: 'en' | 'es'): Intl.NumberFormat {
  return idioma === 'en'
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    : new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', useGrouping: 'always' });
}

const MESES = {
  es: 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),
  en: 'January February March April May June July August September October November December'.split(' '),
};

/** Fecha larga de una fecha ISO (`2026-12-20`): `20 de diciembre de 2026` o `December 20, 2026`. Sin Intl, para que no dependa del ICU del equipo. */
export function fechaLarga(iso: string, idioma: 'en' | 'es'): string {
  const [anio, mes, dia] = iso.split('-').map(Number);
  const nombre = MESES[idioma][mes - 1];
  return idioma === 'es' ? `${dia} de ${nombre} de ${anio}` : `${nombre} ${dia}, ${anio}`;
}
