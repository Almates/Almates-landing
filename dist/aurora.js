'use strict';

// Aurora de hilos de luz con WebGL. La usan la portada y el contacto.
// Necesita $ y reduceMotion de demo.js. Con movimiento reducido se dibuja un solo cuadro.
/* Aurora: cortinas de hilos finos. Cada hilo es una cinta que se ensancha y se aclara
   cuando queda lejos del plano de enfoque, así que el desenfoque sale de la geometría. */
const AURORA_VERTICES = `precision highp float;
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
const AURORA_FRAGMENTO = `precision mediump float;
varying float borde, fuerza;
varying vec3 color;
void main() {
  float a = (exp(-borde * borde * 4.5) - .011) * fuerza;
  gl_FragColor = vec4(color * a, a);
}`;

// El texto que va de «desde» a «hasta» queda despejado. «segundos» elige el momento inicial de la onda.
function encenderAurora(seccion, { desde, hasta, segundos = 8 }) {
  const lienzo = $('.aurora canvas', seccion);
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return lienzo.remove();
  const programa = gl.createProgram();
  for (const [tipo, codigo] of [[gl.VERTEX_SHADER, AURORA_VERTICES], [gl.FRAGMENT_SHADER, AURORA_FRAGMENTO]]) {
    const parte = gl.createShader(tipo);
    gl.shaderSource(parte, codigo);
    gl.compileShader(parte);
    gl.attachShader(programa, parte);
  }
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return lienzo.remove();
  gl.useProgram(programa);

  // Cada hilo es una tira de triángulos. Se repiten los extremos para unirlas en una sola.
  const TRAMOS = 150;
  const puntos = [];
  function tender(hilos) {
    const inicio = puntos.length / 4;
    for (let cortina = 0; cortina < 2; cortina++) {
      for (let hilo = 0; hilo < hilos; hilo++) {
        const s = hilos > 1 ? hilo / (hilos - 1) : 0.5;
        puntos.push(0, -1, s, cortina);
        for (let i = 0; i <= TRAMOS; i++) puntos.push(i / TRAMOS, -1, s, cortina, i / TRAMOS, 1, s, cortina);
        puntos.push(1, 1, s, cortina);
      }
    }
    return [inicio, puntos.length / 4 - inicio];
  }
  const halos = tender(5);
  const hilos = tender(innerWidth <= 820 ? 26 : 44);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(puntos), gl.STATIC_DRAW);
  const dato = gl.getAttribLocation(programa, 'dato');
  gl.enableVertexAttribArray(dato);
  gl.vertexAttribPointer(dato, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(1, 1, 1, 1);
  const u = Object.fromEntries(
    ['tamano', 'puntero', 'tiempo', 'halo', 'nitidez', 'texto'].map((n) => [n, gl.getUniformLocation(programa, n)]),
  );

  let antes = 0;
  let cuadro = 0;
  let visible = true;
  const p = { x: 0, y: 0, tx: 0, ty: 0 };
  function pintar() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.tiempo, segundos);
    gl.uniform2f(u.puntero, p.x, p.y);
    gl.uniform1f(u.halo, 1);
    gl.uniform1f(u.nitidez, 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, ...halos);
    gl.uniform1f(u.halo, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, ...hilos);
  }
  function medir() {
    const escala = Math.min(2, devicePixelRatio || 1);
    const ancho = lienzo.clientWidth;
    const alto = lienzo.clientHeight;
    lienzo.width = Math.max(1, Math.round(ancho * escala));
    lienzo.height = Math.max(1, Math.round(alto * escala));
    gl.viewport(0, 0, lienzo.width, lienzo.height);
    gl.uniform2f(u.tamano, ancho, alto);
    const marco = lienzo.getBoundingClientRect();
    const t = $(desde, seccion).getBoundingClientRect();
    const b = $(hasta, seccion).getBoundingClientRect();
    gl.uniform4f(
      u.texto,
      t.left + t.width / 2 - marco.left,
      (t.top + b.bottom) / 2 - marco.top,
      Math.max(ancho * 0.36, 190),
      Math.max((b.bottom - t.top) * 0.62, 165),
    );
    pintar();
  }
  function avanzar(ahora) {
    cuadro = 0;
    segundos += Math.min(0.05, (ahora - antes) / 1000);
    antes = ahora;
    p.x += (p.tx - p.x) * 0.05;
    p.y += (p.ty - p.y) * 0.05;
    pintar();
    arrancar();
  }
  function arrancar() {
    if (!cuadro && visible && !document.hidden && !reduceMotion.matches) cuadro = requestAnimationFrame(avanzar);
  }
  lienzo.addEventListener('webglcontextlost', () => {
    visible = false;
    lienzo.remove();
  });
  new ResizeObserver(medir).observe(lienzo);
  document.fonts.ready.then(medir);
  new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    arrancar();
  }).observe(lienzo);
  document.addEventListener('visibilitychange', arrancar);
  reduceMotion.addEventListener('change', arrancar);
  seccion.addEventListener('pointermove', (evento) => {
    p.tx = evento.clientX / innerWidth - 0.5;
    p.ty = evento.clientY / innerHeight - 0.5;
  });
  medir();
  arrancar();
}
