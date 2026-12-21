import type { CasoDemo, PedidoDemo } from '@/content/demo';

// Modelo de la demo de pedidos (components/portada/demo-cliente.tsx): etapa y decisiones de cada pedido y lo que resulta.

export type Clave = 'lectura' | 'control';
export interface EstadoPedido {
  etapa: number;
  lectura: number;
  control: number;
}
export interface Modelo {
  estado: EstadoPedido[];
  actual: number;
}

export const modeloInicial = (n: number): Modelo => ({
  estado: Array.from({ length: n }, () => ({ etapa: 0, lectura: 0, control: 0 })),
  actual: 0,
});
export const copiar = (modelo: Modelo): Modelo => ({ actual: modelo.actual, estado: modelo.estado.map((e) => ({ ...e })) });

export function calcular(pedidos: PedidoDemo[], modelo: Modelo, i = modelo.actual) {
  const pedido = pedidos[i];
  const { etapa, lectura, control } = modelo.estado[i];
  const lineas = pedido.lineas.map((linea) => ({ espera: 0, ...linea }));
  const elegidas = [];
  for (const [clave, opcion, desde] of [
    ['lectura', lectura, 1],
    ['control', control, 2],
  ] as const) {
    const caso = pedido[clave];
    if (!caso || etapa < desde) continue;
    const elegida = caso.opciones[opcion];
    Object.assign(lineas[caso.linea], elegida.cambia);
    elegidas.push(elegida);
  }
  return {
    lineas,
    elegidas,
    total: lineas.reduce((suma, l) => suma + l.cantidad * l.precio, 0),
    unidades: lineas.reduce((suma, l) => suma + l.cantidad, 0),
    espera: lineas.reduce((suma, l) => suma + l.espera, 0),
  };
}
export type Datos = ReturnType<typeof calcular>;

/** La duda o incidencia que espera a la persona en la etapa actual del pedido, si la hay. */
export function pendiente(pedidos: PedidoDemo[], modelo: Modelo, i = modelo.actual): CasoDemo | undefined {
  const clave = ([null, 'lectura', 'control', null] as const)[modelo.estado[i].etapa];
  return clave ? pedidos[i][clave] : undefined;
}
