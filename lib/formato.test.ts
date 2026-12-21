import { describe, expect, it } from 'vitest';
import { formatear, formatoDinero } from './formato';

describe('formato', () => {
  it('rellena los huecos en orden', () => {
    expect(formatear('Hola, {0}: tu pedido está confirmado y llega {1}.', 'Marta', 'el lunes')).toBe(
      'Hola, Marta: tu pedido está confirmado y llega el lunes.',
    );
    expect(formatear('Pedido {0}', 1052)).toBe('Pedido 1052');
    expect(formatear('Sin huecos')).toBe('Sin huecos');
  });

  it('escribe los importes como la web estática', () => {
    expect(formatoDinero('en').format(1234.5)).toBe('$1,234.50');
    expect(formatoDinero('es').format(1234.5).replace(/\s/g, ' ')).toBe('1.234,50 €');
  });
});
