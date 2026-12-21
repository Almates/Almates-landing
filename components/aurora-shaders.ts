// Shaders de la aurora (components/aurora.tsx), copiados tal cual de dist/aurora.js.
/* Aurora: cortinas de hilos finos. Cada hilo es una cinta que se ensancha y se aclara
   cuando queda lejos del plano de enfoque, así que el desenfoque sale de la geometría. */
export const AURORA_VERTICES = `precision highp float;
attribute vec4 dato; // avance, lado, hilo dentro de la cortina, cortina
uniform vec2 tamano, puntero;
uniform float tiempo, halo, nitidez;
uniform vec4 texto;
varying float borde, fuerza;
varying vec3 color;

vec2 punto(float t, float s, float c) {
  float u = t * 1.24 - .12, T = tiempo;
  float eje = c < .5
    ? .66 - .50 * smoothstep(-.1, 1.1, u) + .055 * sin(u * 5.2 + T * .34)
    : .20 + .42 * smoothstep(-.1, 1.1, u) + .065 * sin(u * 4.4 - T * .28 + 2.);
  // La cortina se abre, se cierra y se cruza consigo misma.
  float abre = .05 + .15 * sin(u * 3.3 + T * .21 + c * 2.6) + .05 * sin(u * 7.1 - T * .17 + c);
  float y = eje + (s - .5) * 2. * abre + .012 * sin(u * 11. + s * 5. + T * .6);
  // En pantallas estrechas la curva sigue midiendo 1000 px y se ve solo su parte central.
  float x = (u - .5) * max(tamano.x, 1000.) + tamano.x * .5;
  return vec2(x + puntero.x * 16. * (c + 1.), (y + puntero.y * .014 * (s + .3)) * tamano.y);
}
// Turquesa, cielo, cobalto y violeta, en bucle.
vec3 tono(float k) {
  k = abs(fract(k) * 2. - 1.) * 3.;
  vec3 a = vec3(.05, .76, .70), b = vec3(.24, .62, 1.), c = vec3(.09, .31, .87), d = vec3(.48, .30, .96);
  return k < 1. ? mix(a, b, k) : k < 2. ? mix(b, c, k - 1.) : mix(c, d, k - 2.);
}
void main() {
  float t = dato.x, s = dato.z, c = dato.w, T = tiempo;
  vec2 p = punto(t, s, c), q = punto(t + .004, s, c);
  vec2 n = normalize(vec2(p.y - q.y, q.x - p.x));
  float foco = pow(abs(sin(t * 2.7 + s * 1.5 + c * 1.9 - T * .13)), 4.);
  float radio = mix(.95 + foco * 15., 130., halo);
  p += n * dato.y * radio;

  // La luz recorre los hilos y cada zona sube y baja a su ritmo.
  float ola = .5 + .5 * sin(t * 5. - T * .55 + s * 2.6 + c * 2.1);
  float zona = .5 + .5 * sin(t * 2.3 + T * .23 + c * 3.7);
  float destello = pow(.5 + .5 * sin(t * 7. - T * 1.1 + s * 27.), 14.);
  float luz = .16 + .5 * ola * zona + .5 * destello;
  luz *= mix(1. / pow(1. + foco * 12., .72), .085, halo);
  // Los bordes de cada cortina se deshacen, sin corte.
  luz *= smoothstep(-.02, .3, s) * smoothstep(-.02, .3, 1. - s);

  // Se apaga detrás del texto y se funde con el blanco por abajo.
  vec2 e = (p - texto.xy) / texto.zw;
  float r = dot(e, e);
  luz *= 1. - .86 * exp(-r * r);
  luz *= 1. - smoothstep(.70, .97, p.y / tamano.y);

  borde = dato.y;
  fuerza = luz * nitidez;
  color = tono(t * .8 + s * .2 + c * .42 + T * .022);
  gl_Position = vec4(p.x / tamano.x * 2. - 1., 1. - p.y / tamano.y * 2., 0., 1.);
}`;
export const AURORA_FRAGMENTO = `precision mediump float;
varying float borde, fuerza;
varying vec3 color;
void main() {
  float a = (exp(-borde * borde * 4.5) - .011) * fuerza;
  gl_FragColor = vec4(color * a, a);
}`;
