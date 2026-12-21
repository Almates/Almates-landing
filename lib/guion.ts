export type Curva = 'linear' | readonly [number, number, number, number];
export type Valor = number | string;
/** Un cambio: entre `desde` y `hasta` (segundos) el valor pasa a `valor`. */
export type Cambio = readonly [desde: number, hasta: number, valor: Valor, curva?: Curva];
/** Valor inicial seguido de sus cambios. Entre cambio y cambio el valor se mantiene. */
export type Pista = readonly [Valor, ...Cambio[]];
export type Pistas = Record<string, Pista>;

export const SALIDA = [0.16, 1, 0.3, 1] as const;
export const SUAVE = [0.65, 0, 0.35, 1] as const;
export const REBOTE = [0.34, 1.5, 0.64, 1] as const;

export interface Fotogramas {
  valores: Valor[];
  tiempos: number[];
  curvas: Curva[];
}

export function fotogramas([inicio, ...cambios]: Pista, dura: number): Fotogramas {
  const valores: Valor[] = [inicio];
  const tiempos = [0];
  const curvas: Curva[] = [];
  let valor = inicio;
  for (const [desde, hasta, nuevo, curva = SUAVE] of cambios) {
    valores.push(valor, nuevo);
    tiempos.push(desde / dura, hasta / dura);
    curvas.push('linear', curva);
    valor = nuevo;
  }
  valores.push(valor);
  tiempos.push(1);
  curvas.push('linear');
  return { valores, tiempos, curvas };
}

export const ver = (desde: number, hasta: number, t = 0.25): Pista =>
  [0, [desde, desde + t, 1, 'linear'], [hasta, hasta + t, 0, 'linear']];

export const brotar = (desde: number, hasta: number) => ({
  opacity: ver(desde, hasta),
  scale: [0.6, [desde, desde + 0.5, 1, REBOTE], [hasta + 0.25, hasta + 0.26, 0.6]] as Pista,
});

export const recorrer = (desde: number, t = 0.9) => ({
  opacity: [0, [desde, desde + 0.01, 1], [desde + t, desde + t + 0.12, 0]] as Pista,
  strokeDashoffset: [0, [desde, desde + t, -100, SUAVE], [desde + t + 0.2, desde + t + 0.21, 0]] as Pista,
});

export const tocar = (en: number) => ({
  opacity: [0, [en, en + 0.05, 1], [en + 0.08, en + 0.55, 0, 'linear']] as Pista,
  scale: [0.3, [en, en + 0.5, 1.2, SALIDA], [en + 0.6, en + 0.61, 0.3]] as Pista,
});
