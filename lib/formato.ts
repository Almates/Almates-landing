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
