import { brotar, recorrer, REBOTE, SALIDA, tocar, ver, type Cambio, type Pista, type Pistas } from '@/lib/guion';

/** Anima los nodos de la lámina que cumplen el selector. Si `pistas` es una función, recibe el índice de cada nodo. */
export type Mover = (que: string, pistas: Pistas | ((i: number, total: number) => Pistas)) => void;
/** Duración del bucle en segundos y la función que reparte las pistas entre los nodos. */
export type Guion = readonly [dura: number, escribir: (mover: Mover) => void];

/**
 * Los cuatro guiones de dist/proceso.js (Análisis, Prototipo, Desarrollo y Lanzamiento), con los mismos tiempos y
 * selectores. Cada pista es [valor inicial, ...[desde, hasta, valor, curva]] en segundos; la curva por omisión es SUAVE.
 */
export const GUIONES: readonly [Guion, Guion, Guion, Guion] = [
  // Análisis
  [
    10,
    (mover) => {
      const sueltas = [[150, 48, -8], [392, 80, 9], [70, 205, -6], [128, 335, 7], [372, 312, -9]];
      const puestas = [[54, 62], [54, 195], [54, 328], [426, 118], [426, 272]];
      mover('.a-fichas > g > g', (i) => {
        const dx = sueltas[i][0] - puestas[i][0];
        const dy = sueltas[i][1] - puestas[i][1];
        const d = 3.9 + i * 0.07;
        const v = 9 + i * 0.04;
        // Mientras están sueltas flotan un poco; al volver acaban justo donde empieza el bucle.
        return {
          x: [dx, [d, d + 0.95, 0, SALIDA], [v, v + 0.8, dx]],
          y: [dy, [0, 1.6, dy + (i % 2 ? 6 : -6)], [1.6, 3.3, dy], [d, d + 0.95, 0, SALIDA], [v, v + 0.8, dy]],
          rotate: [sueltas[i][2], [d, d + 0.95, 0, SALIDA], [v, v + 0.8, sueltas[i][2]]],
        };
      });
      mover('.a-enredo', {
        opacity: [0, [0.1, 0.15, 1], [3.8, 4.2, 0, 'linear']],
        pathLength: [0, [0.1, 1.9, 1]],
      });
      mover('.a-lupa', {
        opacity: ver(0.9, 3.75),
        x: [400, [0.9, 1.7, 160], [1.7, 2.5, 330], [2.5, 3.1, 240], [3.6, 4.1, 300]],
        y: [350, [0.9, 1.7, 110], [1.7, 2.5, 150], [2.5, 3.1, 205], [3.6, 4.1, 260]],
      });
      mover('.a-alerta', {
        opacity: [0, [3.1, 3.15, 1], [3.5, 3.95, 0, 'linear']],
        scale: [0.8, [3.1, 3.95, 1.7, SALIDA]],
      });
      mover('.a-cuello', {
        opacity: ver(3.75, 9),
        scale: [0.5, [3.75, 4.35, 1, REBOTE], [9, 9.3, 0.85]],
      });
      mover('.a-rutas path', (i) => ({
        opacity: [0, [4.5 + i * 0.07, 4.55 + i * 0.07, 1], [8.9, 9.2, 0, 'linear']],
        pathLength: [0, [4.5 + i * 0.07, 5.2 + i * 0.07, 1]],
      }));
      // Llegan tres tareas y solo sale una: las demás se amontonan.
      mover('.a-pulsos path', (i) => recorrer([5.3, 5.55, 5.8, 7.5][i]));
      mover('.a-pila > g > path', (i) => ({
        opacity: [0, [6.15 + i * 0.25, 6.25 + i * 0.25, 1]],
        y: [34, [6.15 + i * 0.25, 6.65 + i * 0.25, 0, REBOTE]],
      }));
      mover('.a-lento', { width: [0, [6.2, 7.5, 92, 'linear']] });
      mover('.a-aro', { opacity: ver(7.3, 9), scale: [1.25, [7.3, 7.8, 1, SALIDA]] });
      mover('.a-inicio', brotar(7.45, 9));
    },
  ],

  // Prototipo
  [
    11,
    (mover) => {
      const de = [[-40, 62, -5], [52, -44, 6], [50, 62, -6]];
      const a = [0.5, 1.9, 3.1];
      mover('.b-bloque', (i) => ({
        opacity: [0, [a[i] - 0.3, a[i], 1, 'linear'], [10.2, 10.5, 0, 'linear']],
        x: [de[i][0], [a[i], a[i] + 0.8, 0]],
        y: [de[i][1], [a[i], a[i] + 0.8, 0]],
        rotate: [de[i][2], [a[i], a[i] + 0.8, 0]],
      }));
      mover('.b-guias path', (i) => ({ opacity: [0, [a[i] + 0.6, a[i] + 0.7, 1], [a[i] + 0.95, a[i] + 1.15, 0]] }));
      mover('.b-huecos rect', (i) => ({ opacity: [1, [a[i] + 0.7, a[i] + 0.9, 0], [10.2, 10.5, 1]] }));
      // Los dos bloques de la derecha se cruzan cuando el equipo lo pide.
      mover('.b-cambio', (i) => ({
        y: [0, [6.2, 6.95, i ? -123 : 123], [10.5, 10.51, 0]],
        scale: [1, [6.2, 6.55, i ? 1.05 : 0.95], [6.6, 6.95, 1]],
      }));
      const suelta = [[160, 220], [346, 150], [340, 274]];
      const x: [number, ...Cambio[]] = [suelta[0][0] + de[0][0]];
      const y: [number, ...Cambio[]] = [suelta[0][1] + de[0][1]];
      a.forEach((t, i) => {
        if (i) {
          x.push([a[i - 1] + 0.95, t - 0.05, suelta[i][0] + de[i][0]]);
          y.push([a[i - 1] + 0.95, t - 0.05, suelta[i][1] + de[i][1]]);
        }
        x.push([t, t + 0.8, suelta[i][0]]);
        y.push([t, t + 0.8, suelta[i][1]]);
      });
      mover('.b-puntero', (i) =>
        i === 0
          ? { opacity: ver(0.2, 4.1), x, y }
          : {
              opacity: ver(4.3, 9.9),
              x: [440, [4.3, 5, 352], [6.1, 6.95, 356], [7.9, 8.5, 384]],
              y: [336, [4.3, 5, 268], [6.1, 6.95, 142], [7.9, 8.5, 136]],
            },
      );
      mover('.b-nota', { opacity: ver(5, 7.4), y: [12, [5, 5.4, 0, SALIDA]], scale: [0.85, [5, 5.4, 1, REBOTE]] });
      mover('.b-color', { opacity: [0, [7.3, 7.9, 1], [10.2, 10.5, 0]] });
      mover('.b-toque', tocar(8.6));
      mover('.b-acuerdo', brotar(8.7, 10.2));
    },
  ],

  // Desarrollo
  [
    12,
    (mover) => {
      const fin: Cambio = [11.4, 11.7, 0, 'linear'];
      const escribir = (t: number, largo = 0.28): Pistas => ({
        opacity: [0, [t, t + 0.01, 1], fin],
        scaleX: [0, [t, t + largo, 1, 'linear']],
      });
      const origen: Pistas = { originX: [0] };
      const teclas = [0.3, 0.6, 1.1, 1.4, 1.9, 2.2, 2.7, 3, 3.5, 3.8, 4.7, 5];
      mover('.c-codigo rect', (i) => ({ ...escribir(teclas[i]), ...origen }));
      // La línea equivocada parece normal hasta que falla la prueba; entonces se marca y se reescribe.
      mover('.c-mala', (i) => ({
        opacity: [0, i ? [6.9, 7, 1] : [4.2, 4.21, 1], [7.9, 7.91, 0]],
        scaleX: [0, [4.2, 4.6, 1, 'linear'], [7.4, 7.9, 0, 'linear']],
        ...origen,
      }));
      mover('.c-buena', { ...escribir(8, 0.5), ...origen });
      mover('.c-error', { opacity: ver(6.9, 8.6) });
      mover('.c-cursor', {
        opacity: [1],
        x: [32, [0.3, 0.88, 184, 'linear'], [1, 1.01, 48], [1.1, 1.68, 188, 'linear'], [1.8, 1.81, 48], [1.9, 2.48, 166, 'linear'],
          [2.6, 2.61, 64], [2.7, 3.28, 214, 'linear'], [3.4, 3.41, 64], [3.5, 4.08, 168, 'linear'], [4.12, 4.13, 64],
          [4.2, 4.6, 190, 'linear'], [4.64, 4.65, 48], [4.7, 5.28, 178, 'linear'], [7.1, 7.35, 190], [7.4, 7.9, 64, 'linear'],
          [8, 8.5, 160, 'linear'], [11.7, 11.71, 32]],
        y: [53, [1, 1.01, 72], [1.8, 1.81, 91], [2.6, 2.61, 110], [3.4, 3.41, 129], [4.12, 4.13, 148], [4.64, 4.65, 167],
          [7.1, 7.35, 148], [11.7, 11.71, 53]],
      });
      // Cada par de líneas hace aparecer una parte de la aplicación.
      const partes = [0.9, 1.7, 2.1, 2.5, 3.3];
      mover('.c-partes > g', (i) => ({
        opacity: [0, [partes[i], partes[i] + 0.25, 1, 'linear'], fin],
        y: [i ? 10 : 0, [partes[i], partes[i] + 0.5, 0, SALIDA]],
      }));
      mover('.c-barras rect', (i) => ({
        opacity: [0, [4 + i * 0.1, 4.01 + i * 0.1, 1], fin],
        scaleY: [0, [4 + i * 0.1, 4.6 + i * 0.1, 1, REBOTE]],
        originY: [1],
      }));
      mover('.c-cables path', (i) => ({
        opacity: [0, [5.2 + i * 0.15, 5.21 + i * 0.15, 1], fin],
        pathLength: [0, [5.2 + i * 0.15, 5.9 + i * 0.15, 1]],
      }));
      mover('.c-nodos > g > g', (i) => ({ y: [0, [5.75 + i * 0.15, 5.9 + i * 0.15, 5], [5.9 + i * 0.15, 6.3 + i * 0.15, 0, REBOTE]] }));
      // La segunda prueba falla, se corrige el código y vuelve a pasar.
      const pasa = [6.7, 9.4, 7.1];
      mover('.c-pulsos path', (i) => recorrer([6, 8.6, 6.4][i], 0.7));
      mover('.c-vistos > g > g', (i) => brotar(pasa[i], 11.4));
      mover('.c-pruebas rect', (i) => ({ opacity: [0, [pasa[i], pasa[i] + 0.2, 1], fin] }));
      mover('.c-aviso', { ...brotar(6.9, 8.5), rotate: [0, [6.9, 7, -12], [7, 7.1, 12], [7.1, 7.2, -8], [7.2, 7.35, 0]] });
      mover('.c-roja', { opacity: ver(6.9, 8.5) });
      mover('.c-fallo', { opacity: ver(6.9, 8.5) });
    },
  ],

  // Lanzamiento
  [
    12,
    (mover) => {
      mover('.d-publicar', { opacity: [1, [2.5, 2.7, 0], [11.4, 11.7, 1]], scale: [1, [1.1, 1.2, 0.92], [1.2, 1.5, 1, REBOTE]] });
      mover('.d-marcha', { opacity: ver(2.6, 11.4), scale: [0.7, [2.6, 3.1, 1, REBOTE], [11.8, 11.81, 0.7]] });
      mover('.d-carga', { opacity: ver(1.2, 2.6, 0.15), scaleX: [0, [1.3, 1.7, 0.35], [1.8, 2.5, 1], [2.9, 2.91, 0]], originX: [0] });
      mover('.d-ondas rect', (i) => ({
        opacity: [0, [2.6 + i * 0.3, 2.62 + i * 0.3, 0.7], [2.65 + i * 0.3, 3.9 + i * 0.3, 0, 'linear']],
        scale: [1, [2.6 + i * 0.3, 3.9 + i * 0.3, 1.1, SALIDA], [4.3, 4.31, 1]],
      }));
      const latidos = [3.4, 5, 6.6, 8.2, 9.8];
      mover('.d-latido', {
        opacity: [0, ...latidos.flatMap((t): Cambio[] => [[t, t + 0.05, 0.5], [t + 0.05, t + 1.1, 0, 'linear']])],
        scale: [1, ...latidos.flatMap((t): Cambio[] => [[t, t + 1.1, 2.6, SALIDA], [t + 1.2, t + 1.21, 1]])],
      });
      mover('.d-movil', { opacity: ver(3, 11.4), x: [-46, [3, 3.8, 0, SALIDA], [11.4, 11.7, -20]], y: [26, [3, 3.8, 0, SALIDA]], rotate: [-7, [3, 3.9, 0, REBOTE]] });
      mover('.d-visto', (i) => brotar([5, 6.4, 8.8][i], 11.4));
      mover('.d-visto-movil', (i) => brotar(i ? 8.5 : 7.8, 11.4));
      mover('.d-toques circle', (i) => tocar([1.1, 4.9, 6.3, 7.7, 8.7][i]));
      // El gráfico crece con cada tarea resuelta.
      const alto = [0.62, 0.5, 0.66, 0.4, 0.16];
      mover('.d-barras rect', (i) => {
        const paso = (n: number) => alto[i] + ((1 - alto[i]) * n) / 4;
        const scaleY: Pista = [
          alto[i],
          ...[5.1, 6.5, 7.9, 8.8].map((t, n): Cambio => [t + i * 0.04, t + 0.6 + i * 0.04, paso(n + 1), REBOTE]),
          [11.4, 11.8, alto[i]],
        ];
        return { scaleY, originY: [1] };
      });
      mover('.d-puntero', (i) =>
        [
          { opacity: ver(0.2, 2), x: [270, [0.2, 1, 334]], y: [190, [0.2, 1, 64]] } satisfies Pistas,
          { opacity: ver(4, 9.5), x: [140, [4, 4.8, 52], [5.5, 6.2, 150], [7.9, 8.6, 52]], y: [300, [4, 4.8, 140], [5.5, 6.2, 288], [7.9, 8.6, 228]] } satisfies Pistas,
          { opacity: ver(5.2, 11.2), x: [230, [5.2, 6.2, 52], [7, 7.7, 246], [9, 10.5, 240]], y: [210, [5.2, 6.2, 184], [7, 7.7, 138], [9, 10.5, 144]] } satisfies Pistas,
        ][i],
      );
      mover('.d-aviso', { ...brotar(9.2, 11.4), y: [16, [9.2, 9.7, 0, SALIDA], [11.8, 11.81, 16]] });
    },
  ],
];
