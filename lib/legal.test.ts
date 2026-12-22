import { describe, expect, it } from 'vitest';
import { DATOS_LEGALES, faltan, legalesCompletos } from './legal';

describe('datos legales', () => {
  it('identifica a la sociedad por el registro de Texas y tiene completos los datos públicos', () => {
    expect(DATOS_LEGALES.titular).toBe('ALMATECH LLC');
    expect(DATOS_LEGALES.identificacion).toBe('6000111614');
    expect(DATOS_LEGALES.domicilio).toContain('Richmond');
    expect(faltan()).toEqual([]);
    expect(legalesCompletos()).toBe(true);
  });

  it('lista los obligatorios que faltan, en orden, aunque solo contengan espacios', () => {
    const incompletos = {
      ...DATOS_LEGALES,
      titular: '',
      identificacion: ' ',
      domicilio: '',
      ley: { es: '', en: '' },
    };
    expect(faltan(incompletos)).toEqual(['titular', 'identificacion', 'domicilio', 'ley']);
    expect(legalesCompletos(incompletos)).toBe(false);
  });

  it.each(['es', 'en'])('la ley cuenta como pendiente si falta en %s', (idioma) => {
    const ley = { ...DATOS_LEGALES.ley, [idioma]: '' };
    expect(faltan({ ...DATOS_LEGALES, ley })).toEqual(['ley']);
  });
});
