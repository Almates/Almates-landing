// Shaders de la cascada de luz del hero (components/portada/cascada.tsx).
// Un solo rectángulo a pantalla completa: el fragmento pinta, con luz que se suma sobre negro, el haz que cae a la
// derecha de los textos, su choque contra el canto de la ventana, la cortina que se derrama por la esquina derecha
// y la nebulosa que fluye detrás. uWin es la caja de la ventana (izquierda, arriba, derecha, abajo) en px CSS y uX
// la columna del haz.

export const CASCADA_VERTICES = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';

export const CASCADA_FRAGMENTO = `precision highp float;
uniform vec2 uRes; uniform float uT; uniform float uDpr; uniform vec4 uWin; uniform float uX;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; } return v; }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  float iy = uWin.y;
  float dx = p.x - uX;
  float d = iy - p.y;               // distancia por encima del canto (negativa debajo)
  float da = max(d, 0.);
  float t = clamp(p.y / iy, 0., 1.);

  // Distancia a la ventana (caja redondeada de 16 px): positiva fuera.
  vec2 centro = (uWin.xy + uWin.zw) * .5, media = (uWin.zw - uWin.xy) * .5;
  vec2 qq = abs(p - centro) - media + 16.;
  float sd = length(max(qq, 0.)) + min(max(qq.x, qq.y), 0.) - 16.;
  // Dentro de la ventana (opaca, por encima del lienzo) no hace falta calcular la luz.
  if (sd < -4.) { gl_FragColor = vec4(0., 0., 0., 1.); return; }
  float fuera = smoothstep(-1., 1.5, sd);
  // Sobre la ventana todo se corta en su canto; a los lados la luz se apaga suave al bajar.
  float enX = smoothstep(uWin.x - 30., uWin.x + 10., p.x) * (1. - smoothstep(uWin.z - 10., uWin.z + 30., p.x));
  float corte = mix(exp(-max(-d, 0.) / 110.), smoothstep(-2., 3., d), enX);

  // Movimiento orgánico: niebla con dominio deformado que baja despacio.
  vec2 q = vec2(dx / 90., p.y / 140. - uT * .15);
  vec2 w = vec2(fbm(q + vec2(0., uT * .05)), fbm(q + vec2(5.2, 1.3)));
  float niebla = fbm(q + 1.6 * w);
  float respira = .95 + .05 * sin(uT * .55);

  // El haz se ensancha al bajar y se abre en campana justo antes del canto.
  float campana = exp(-da / 75.);
  float lado = dx > 0. ? 1.3 : 1.;
  float anchoNucleo = 1.2 + 4.5 * t * t + 11. * campana;
  float anchoBrillo = (5. + 42. * t * t + 85. * campana) * lado * (.92 + .16 * niebla);
  float anchoHalo = (22. + 105. * t * t + 150. * campana) * lado * (.8 + .4 * niebla);
  float nucleo = exp(-pow(dx / anchoNucleo, 2.));
  float brillo = exp(-pow(dx / anchoBrillo, 2.)) * respira;
  float interior = exp(-pow(dx / (anchoBrillo * .5), 2.));
  float halo = exp(-pow(dx / anchoHalo, 2.)) * (.3 + .7 * t) * mix(.4, 1., smoothstep(0., 170., p.y));
  float filo = exp(-pow((abs(dx) - anchoBrillo * .95) / (4. + 8. * campana), 2.)) * smoothstep(.4, 1., t) * campana;

  // Nebulosa: una nube grande, deformada dos veces, que fluye despacio y cambia de forma sin repetirse.
  vec2 n0 = p / 430. + vec2(uT * .011, -uT * .017);
  vec2 w1 = vec2(fbm(n0 + vec2(0., uT * .028)), fbm(n0 + vec2(4.1, 2.7) - uT * .021));
  vec2 w2 = vec2(fbm(n0 + 2.3 * w1 + vec2(1.7, 9.2)), fbm(n0 + 2.3 * w1 + vec2(8.3, 2.8) + uT * .017));
  float nube = fbm(n0 + 2.6 * w2);
  float zonaNube = exp(-pow((dx - 170.) / 470., 2.)) * smoothstep(-60., iy * .75, p.y);
  float bruma = smoothstep(.38, .82, nube) * zonaNube;

  // Canto y costado derecho: la luz corre del impacto a la esquina y se derrama por todo el borde derecho.
  float desdeImpacto = (exp(-abs(dx) / 150.) + smoothstep(uX - 120., uX + 60., p.x) * .8) * (1. - smoothstep(uWin.z - 4., uWin.z + 36., p.x));
  float pegado = exp(-max(sd, 0.) / 10.) * fuera;
  float pegadoMedio = exp(-max(sd, 0.) / 34.) * fuera;
  float pegadoAncho = exp(-max(sd, 0.) / 110.) * fuera;
  float enCanto = 1. - smoothstep(iy + 10., iy + 30., p.y);
  // Cortina: al llegar a la esquina la luz se derrama hacia fuera y cae en abanico, como agua por un borde.
  float bajadaY = max(p.y - iy, 0.);
  float abre = 8. + 9.5 * sqrt(bajadaY);
  float u = (p.x - uWin.z) / abre;
  float perfil = (exp(-pow((u - .08) / .28, 2.)) * .8 + exp(-pow((u - .35) / .6, 2.)) * .45) * smoothstep(-.12, .04, u);
  // Vetas largas y finas: mucha frecuencia a lo ancho y poca a lo largo, para que parezcan hilos de luz que caen.
  float vetas = .62 + .6 * fbm(vec2(u * 16., bajadaY / 260. - uT * .38));
  float caida = exp(-bajadaY / 420.) * smoothstep(iy - 4., iy + 18., p.y) * (1. - smoothstep(uWin.w - 30., uWin.w + 120., p.y));
  float cortina = perfil * vetas * caida * fuera;
  // Labio: en la esquina la luz rebosa un poco hacia arriba y hacia fuera antes de caer.
  vec2 aEsquina = (p - vec2(uWin.z + 6., iy)) * vec2(1., 1.7);
  float labio = exp(-length(aEsquina) / 38.) * fuera;
  float enCostado = smoothstep(uWin.z - 30., uWin.z - 4., p.x) * smoothstep(iy - 10., iy + 14., p.y) * exp(-bajadaY / 260.);
  float borde = pegado * (enCanto * desdeImpacto + enCostado * .6);
  float bordeMedio = pegadoMedio * enCanto * desdeImpacto * .5;
  float bordeAncho = pegadoAncho * enCanto * desdeImpacto * .6;

  // Grano que cae con la luz (hash de buena calidad, sin dibujos diagonales).
  vec2 pg = floor(vec2(gl_FragCoord.x, gl_FragCoord.y + floor(uT * 26.)));
  vec3 p3 = fract(vec3(pg.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  float grano = fract((p3.x + p3.y) * p3.z) - .5;

  vec3 lila = vec3(.42, .36, 1.), cian = vec3(.35, .6, 1.), azul = vec3(.16, .3, 1.), violeta = vec3(.45, .25, 1.), rosa = vec3(.95, .55, 1.);
  vec3 col = vec3(0.);
  // Halo y bruma: luz azulada y tenue que se suma al negro.
  col += mix(lila, cian, niebla) * (halo * (.22 + .32 * niebla) * corte + bordeAncho * .55) * .9;
  // La nebulosa: azul profundo y violeta, mezclados según cómo se deforma.
  vec3 tonoNube = mix(vec3(.14, .24, .8), vec3(.4, .28, .9), smoothstep(.3, .75, w2.x));
  col += tonoNube * bruma * .62 * corte;
  // El derrame del costado va en violeta y rosa, más ancho que el filo.
  col += mix(violeta, rosa, .45) * bordeMedio * .75;
  // Cortina: rosa y blanca arriba, violeta y azul hacia fuera y al bajar.
  vec3 tonoCortina = mix(rosa, violeta, smoothstep(0., .9, u));
  tonoCortina = mix(tonoCortina, azul, smoothstep(120., 420., bajadaY) * .6);
  col += tonoCortina * cortina * 1.7;
  col += vec3(1.) * (cortina * cortina * exp(-bajadaY / 200.) * 1.3 + labio * .8);
  // Resplandor del haz y de los bordes de la ventana.
  vec3 tono = mix(azul, violeta, smoothstep(.3, 1., t) * .55 + .25 * niebla);
  tono = mix(tono, rosa, clamp(filo * .5 + borde * enCostado * .4, 0., 1.));
  col += tono * (brillo * corte * 1.1 + filo * .5 * corte + borde * 1.2);
  col += cian * interior * brillo * corte * .5;
  float esquina = exp(-length(p - vec2(uWin.z, iy)) / 60.) * fuera;
  float calor = nucleo * 1.2 * corte + borde * enCanto * .8 + esquina * .45 + pegado * enCostado * .4;
  col += vec3(1.) * calor;
  // Grano finísimo dentro de la luz: el polvo celestial.
  float velo = clamp(halo * (1. - brillo) * corte, 0., 1.);
  col += grano * .045 * velo;
  float puntos = hash(floor(gl_FragCoord.xy)) - .5;
  col += puntos * .035 * bruma * corte;
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}`;
