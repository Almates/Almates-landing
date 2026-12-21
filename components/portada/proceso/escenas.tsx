/**
 * Las cuatro escenas de la sección Proceso. El dibujo es la escena terminada:
 * el fotograma estático que se muestra con movimiento reducido o sin JavaScript.
 * components/portada/proceso/guiones.ts las mueve; las clases no deben cambiar.
 */
import type {
  TextosAnalisis,
  TextosPrototipo,
  TextosDesarrollo,
  TextosLanzamiento,
} from '@/content/proceso';

/** Análisis: las herramientas sueltas se ordenan en un mapa y sale el atasco. */
export function EscenaAnalisis({ textos }: { textos: TextosAnalisis }) {
  return (
    <>
      <path className="l-cable a-enredo" opacity="0" d="M150 48C262 8 330 112 262 168S142 236 206 250 336 206 276 158 158 150 198 214 342 246 392 80C446 190 318 176 262 206S196 292 300 268 430 236 372 312C318 372 196 344 226 250S214 130 160 196 182 326 128 335C84 330 48 270 70 205" />
      <g className="a-rutas">
        <path className="l-cable" d="M100 62C150 62 124 178 172 188" />
        <path className="l-cable" d="M100 195H172" />
        <path className="l-cable" d="M100 328C150 328 124 212 172 202" />
        <path className="l-cable" d="M308 188C356 178 330 118 380 118" />
        <path className="l-cable" d="M308 202C356 212 330 272 380 272" />
      </g>
      <g className="a-pulsos">
        <path className="l-pulso" opacity="0" pathLength="100" d="M100 62C150 62 124 178 172 188" />
        <path className="l-pulso" opacity="0" pathLength="100" d="M100 195H172" />
        <path className="l-pulso" opacity="0" pathLength="100" d="M100 328C150 328 124 212 172 202" />
        <path className="l-pulso" opacity="0" pathLength="100" d="M308 188C356 178 330 118 380 118" />
      </g>
      <g transform="translate(240 195)">
        <g className="a-cuello">
          <g className="a-pila">
            <g transform="translate(-28 -48) rotate(-8)"><path className="l-hoja" d="M-12-16H6l6 6V22h-24z" /></g>
            <g transform="translate(0 -54) rotate(3)"><path className="l-hoja" d="M-12-16H6l6 6V22h-24z" /></g>
            <g transform="translate(29 -47) rotate(10)"><path className="l-hoja" d="M-12-16H6l6 6V22h-24z" /></g>
          </g>
          <rect className="l-ambar" x="-68" y="-38" width="136" height="76" rx="10" />
          <text className="l-t-ambar" y="-4">{textos.cuelloDeBotella}</text>
          <rect className="l-ambar-2" x="-46" y="12" width="92" height="6" rx="3" />
          <rect className="l-ambar-3 a-lento" x="-46" y="12" width="92" height="6" rx="3" />
        </g>
        <rect className="l-aro a-aro" x="-78" y="-48" width="156" height="96" rx="16" />
        <g transform="translate(0 72)"><g className="a-inicio">
          <rect className="l-azul" x="-72" y="-15" width="144" height="30" rx="15" />
          <text className="l-t-blanco" y="5">{textos.inicio}</text>
        </g></g>
      </g>
      <g className="a-fichas">
        <g transform="translate(54 62)"><g><rect className="l-sombra" x="-40" y="-30" width="80" height="85" rx="14" /><rect className="l-papel" x="-46" y="-38" width="92" height="76" rx="10" /><use className="l-trazo" href="#i-correo" x="-13" y="-27" width="26" height="26" /><text y="22">{textos.correo}</text></g></g>
        <g transform="translate(54 195)"><g><rect className="l-sombra" x="-40" y="-30" width="80" height="85" rx="14" /><rect className="l-papel" x="-46" y="-38" width="92" height="76" rx="10" /><use className="l-trazo" href="#i-mensajes" x="-13" y="-27" width="26" height="26" /><text y="22">{textos.mensajes}</text></g></g>
        <g transform="translate(54 328)"><g><rect className="l-sombra" x="-40" y="-30" width="80" height="85" rx="14" /><rect className="l-papel" x="-46" y="-38" width="92" height="76" rx="10" /><use className="l-trazo" href="#i-documento" x="-13" y="-27" width="26" height="26" /><text y="22">{textos.archivos}</text></g></g>
        <g transform="translate(426 118)"><g><rect className="l-sombra" x="-40" y="-30" width="80" height="85" rx="14" /><rect className="l-papel" x="-46" y="-38" width="92" height="76" rx="10" /><use className="l-trazo" href="#i-hoja" x="-13" y="-27" width="26" height="26" /><text y="22">{textos.hojas}</text></g></g>
        <g transform="translate(426 272)"><g><rect className="l-sombra" x="-40" y="-30" width="80" height="85" rx="14" /><rect className="l-papel" x="-46" y="-38" width="92" height="76" rx="10" /><use className="l-trazo" href="#i-agenda" x="-13" y="-27" width="26" height="26" /><text y="22">{textos.agenda}</text></g></g>
      </g>
      <circle className="l-alerta a-alerta" cx="240" cy="205" r="46" opacity="0" />
      <g className="a-lupa" opacity="0">
        <path className="l-mango" d="m30 30 25 25" />
        <circle className="l-lente" r="41" />
        <path className="l-brillo" d="M-27-9A28 28 0 0 1-8-27" />
      </g>
    </>
  );
}

/** Prototipo: se arma la pantalla, el equipo pide un cambio y se acuerda. */
export function EscenaPrototipo({ textos }: { textos: TextosPrototipo }) {
  return (
    <>
      <rect className="l-sombra l-sombra-grande" x="60" y="48" width="360" height="316" rx="16" />
      <rect className="l-papel" x="50" y="34" width="380" height="296" rx="12" />
      <path className="l-nube" d="M50.500 68V46a11.500 11.500 0 0 1 11.500-11.500h356A11.500 11.500 0 0 1 429.500 46v22z" />
      <g className="l-hueco b-huecos" opacity="0">
        <rect x="64" y="82" width="170" height="234" rx="8" />
        <rect x="246" y="82" width="170" height="111" rx="8" />
        <rect x="246" y="205" width="170" height="111" rx="8" />
      </g>
      <g className="b-color">
        <path className="l-tinta" d="M50 68V46a12 12 0 0 1 12-12h356a12 12 0 0 1 12 12v22z" />
        <text className="l-t-blanco l-izq" x="66" y="56">{textos.hoy}</text>
      </g>
      <g className="l-esqueleto"><rect x="112" y="47" width="44" height="8" rx="4" /><rect x="166" y="47" width="44" height="8" rx="4" /><rect x="220" y="47" width="44" height="8" rx="4" /></g>
      <g className="b-guias l-guia">
        <path opacity="0" d="M64 14V350M234 14V350" />
        <path opacity="0" d="M246 14V350M30 193H450" />
        <path opacity="0" d="M416 14V350M30 316H450" />
      </g>
      <g className="b-bloque">
        <rect className="l-pieza" x="64" y="82" width="170" height="234" rx="8" />
        <text className="l-izq" x="80" y="108">{textos.tareas}</text>
        <g className="l-esqueleto">
          <rect x="80" y="126" width="18" height="18" rx="5" /><rect x="108" y="131" width="104" height="8" rx="4" />
          <rect x="80" y="172" width="18" height="18" rx="5" /><rect x="108" y="177" width="82" height="8" rx="4" />
          <rect x="80" y="218" width="18" height="18" rx="5" /><rect x="108" y="223" width="96" height="8" rx="4" />
          <rect x="80" y="264" width="18" height="18" rx="5" /><rect x="108" y="269" width="70" height="8" rx="4" />
        </g>
        <g className="b-color">
          <rect className="l-verde" x="80" y="126" width="18" height="18" rx="5" /><path className="l-visto" d="m84.500 135.500 3.200 3.200 6-6.500" />
          <rect className="l-verde" x="80" y="172" width="18" height="18" rx="5" /><path className="l-visto" d="m84.500 181.500 3.200 3.200 6-6.500" />
        </g>
      </g>
      <g className="b-bloque"><g className="b-cambio" transform="translate(0 123)">
        <rect className="l-pieza" x="246" y="82" width="170" height="111" rx="8" />
        <text className="l-izq" x="262" y="106">{textos.solicitudes}</text>
        <g className="l-esqueleto"><rect x="262" y="150" width="20" height="30" rx="3" /><rect x="290" y="140" width="20" height="40" rx="3" /><rect x="318" y="146" width="20" height="34" rx="3" /><rect x="346" y="130" width="20" height="50" rx="3" /><rect x="374" y="120" width="20" height="60" rx="3" /></g>
        <g className="b-color l-cielo"><rect x="262" y="150" width="20" height="30" rx="3" /><rect x="290" y="140" width="20" height="40" rx="3" /><rect x="318" y="146" width="20" height="34" rx="3" /><rect x="346" y="130" width="20" height="50" rx="3" /><rect className="l-azul" x="374" y="120" width="20" height="60" rx="3" /></g>
      </g></g>
      <g className="b-bloque"><g className="b-cambio" transform="translate(0 -123)">
        <rect className="l-pieza" x="246" y="205" width="170" height="111" rx="8" />
        <text className="l-izq" x="262" y="229">{textos.agenda}</text>
        <g className="l-esqueleto"><rect x="262" y="242" width="138" height="26" rx="5" /><rect x="286" y="275" width="114" height="26" rx="5" /></g>
        <g className="b-color"><rect className="l-azul" x="262" y="242" width="138" height="26" rx="5" /><rect className="l-cielo" x="286" y="275" width="114" height="26" rx="5" /><rect className="l-blanco" x="272" y="251" width="62" height="8" rx="4" /><rect className="l-azul" x="296" y="284" width="48" height="8" rx="4" /></g>
      </g></g>
      <g className="b-nota" opacity="0">
        <path className="l-tinta" d="M216 330h150a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H216a10 10 0 0 1-10-10v-22a10 10 0 0 1 10-10z" />
        <text className="l-t-blanco" x="291" y="356">{textos.peticionCambio}</text>
      </g>
      <g transform="translate(404 34)"><g className="b-acuerdo">
        <rect className="l-verde" x="-58" y="-16" width="116" height="32" rx="16" />
        <path className="l-visto" d="m-43 .5 4.500 4.500 8.500-9.500" /><text className="l-t-blanco l-izq" x="-21" y="5">{textos.acuerdo}</text>
      </g></g>
      <circle className="l-toque b-toque" r="20" opacity="0" cx="382" cy="140" />
      <g className="b-puntero" opacity="0"><path className="l-puntero l-azul" d="M0 0 18 9.500 10 12 6.300 19.500z" /><rect className="l-azul" x="14" y="18" width="74" height="24" rx="6" /><text className="l-t-blanco l-t-menor" x="51" y="34.500">{textos.almates}</text></g>
      <g className="b-puntero" opacity="0"><path className="l-puntero l-tinta" d="M0 0 18 9.500 10 12 6.300 19.500z" /><rect className="l-tinta" x="14" y="18" width="84" height="24" rx="6" /><text className="l-t-blanco l-t-menor" x="56" y="34.500">{textos.tuEquipo}</text></g>
    </>
  );
}

/** Desarrollo: el código levanta la aplicación, se conecta y una prueba falla hasta que se corrige. */
export function EscenaDesarrollo({ textos }: { textos: TextosDesarrollo }) {
  return (
    <>
      <g className="c-cables">
        <path className="l-cable" d="M306 236C306 284 74 250 74 300" />
        <path className="l-cable" d="M351 236C351 276 240 262 240 300" />
        <path className="l-cable" d="M396 236C396 270 406 270 406 300" />
      </g>
      <path className="l-cable l-cable-ambar c-fallo" opacity="0" d="M351 236C351 276 240 262 240 300" />
      <g className="c-pulsos">
        <path className="l-pulso" opacity="0" pathLength="100" d="M74 300C74 250 306 284 306 236" />
        <path className="l-pulso" opacity="0" pathLength="100" d="M240 300C240 262 351 276 351 236" />
        <path className="l-pulso" opacity="0" pathLength="100" d="M406 300C406 270 396 270 396 236" />
      </g>
      <rect className="l-sombra l-sombra-grande" x="24" y="30" width="230" height="224" rx="16" />
      <rect className="l-tinta" x="14" y="16" width="250" height="208" rx="12" />
      <g className="l-puntos"><circle cx="32" cy="34" r="4" /><circle cx="46" cy="34" r="4" /><circle cx="60" cy="34" r="4" /></g>
      <g className="c-codigo">
        <rect className="k-azul" x="32" y="56" width="52" height="8" rx="4" /><rect className="k-cielo" x="92" y="56" width="88" height="8" rx="4" />
        <rect className="k-gris" x="48" y="75" width="74" height="8" rx="4" /><rect className="k-verde" x="130" y="75" width="54" height="8" rx="4" />
        <rect className="k-azul" x="48" y="94" width="40" height="8" rx="4" /><rect className="k-cielo" x="96" y="94" width="66" height="8" rx="4" />
        <rect className="k-gris" x="64" y="113" width="58" height="8" rx="4" /><rect className="k-verde" x="130" y="113" width="80" height="8" rx="4" />
        <rect className="k-azul" x="64" y="132" width="34" height="8" rx="4" /><rect className="k-cielo" x="106" y="132" width="58" height="8" rx="4" />
        <rect className="k-gris" x="48" y="170" width="46" height="8" rx="4" /><rect className="k-cielo" x="102" y="170" width="72" height="8" rx="4" />
      </g>
      <rect className="k-fondo c-error" opacity="0" x="22" y="144" width="208" height="20" rx="4" />
      <rect className="k-cielo c-mala" opacity="0" x="64" y="151" width="122" height="8" rx="4" />
      <rect className="k-ambar c-mala" opacity="0" x="64" y="151" width="122" height="8" rx="4" />
      <rect className="k-verde c-buena" x="64" y="151" width="92" height="8" rx="4" />
      <rect className="k-cursor c-cursor" opacity="0" x="0" y="0" width="2.500" height="14" rx="1" />
      <g>
        <text className="l-t-cielo l-t-menor l-izq" x="32" y="207">{textos.pruebas}</text>
        <g className="k-prueba"><rect x="92" y="196" width="38" height="13" rx="4" /><rect x="136" y="196" width="38" height="13" rx="4" /><rect x="180" y="196" width="38" height="13" rx="4" /></g>
        <g className="c-pruebas"><rect className="k-verde" x="92" y="196" width="38" height="13" rx="4" /><rect className="k-verde" x="136" y="196" width="38" height="13" rx="4" /><rect className="k-verde" x="180" y="196" width="38" height="13" rx="4" /></g>
        <rect className="k-ambar c-roja" opacity="0" x="136" y="196" width="38" height="13" rx="4" />
      </g>
      <rect className="l-sombra l-sombra-grande" x="246" y="72" width="210" height="200" rx="16" />
      <rect className="l-papel" x="236" y="58" width="230" height="180" rx="12" />
      <g className="c-partes">
        <g><path className="l-tinta" d="M236 88V70a12 12 0 0 1 12-12h206a12 12 0 0 1 12 12v18z" /><text className="l-t-blanco l-izq l-t-menor" x="250" y="77.500">{textos.hoy}</text><g className="l-tenue"><rect x="288" y="69.500" width="34" height="7" rx="3.500" /><rect x="330" y="69.500" width="34" height="7" rx="3.500" /></g></g>
        <g><rect className="l-verde" x="250" y="104" width="16" height="16" rx="4" /><path className="l-visto" d="m254 112.500 3 3 5.200-6" /><rect className="l-renglon" x="274" y="108" width="66" height="8" rx="4" /></g>
        <g><rect className="l-verde" x="250" y="132" width="16" height="16" rx="4" /><path className="l-visto" d="m254 140.500 3 3 5.200-6" /><rect className="l-renglon" x="274" y="136" width="52" height="8" rx="4" /></g>
        <g><rect className="l-casilla" x="251" y="161" width="14" height="14" rx="4" /><rect className="l-renglon" x="274" y="164" width="60" height="8" rx="4" /></g>
        <g><rect className="l-azul" x="250" y="190" width="90" height="30" rx="6" /><rect className="l-blanco" x="262" y="201" width="50" height="8" rx="4" /></g>
      </g>
      <g className="c-barras l-cielo"><rect x="360" y="184" width="13" height="36" rx="3" /><rect x="379" y="166" width="13" height="54" rx="3" /><rect x="398" y="176" width="13" height="44" rx="3" /><rect x="417" y="146" width="13" height="74" rx="3" /><rect className="l-azul" x="436" y="112" width="13" height="108" rx="3" /></g>
      <g className="c-nodos">
        <g transform="translate(74 332)"><g><rect className="l-sombra" x="-50" y="-24" width="100" height="73" rx="14" /><rect className="l-papel" x="-56" y="-32" width="112" height="64" rx="10" /><use className="l-trazo" href="#i-correo" x="-44" y="-11" width="22" height="22" /><text className="l-izq" x="-14" y="5">{textos.correo}</text></g></g>
        <g transform="translate(240 332)"><g><rect className="l-sombra" x="-50" y="-24" width="100" height="73" rx="14" /><rect className="l-papel" x="-56" y="-32" width="112" height="64" rx="10" /><use className="l-trazo" href="#i-datos" x="-44" y="-11" width="22" height="22" /><text className="l-izq" x="-14" y="5">{textos.datos}</text></g></g>
        <g transform="translate(406 332)"><g><rect className="l-sombra" x="-50" y="-24" width="100" height="73" rx="14" /><rect className="l-papel" x="-56" y="-32" width="112" height="64" rx="10" /><use className="l-trazo" href="#i-agenda" x="-44" y="-11" width="22" height="22" /><text className="l-izq" x="-14" y="5">{textos.agenda}</text></g></g>
      </g>
      <g className="c-vistos">
        <g transform="translate(126 302)"><g><circle className="l-verde l-borde" r="13" /><path className="l-visto" d="m-5 .5 3.500 3.500 7-7.500" /></g></g>
        <g transform="translate(292 302)"><g><circle className="l-verde l-borde" r="13" /><path className="l-visto" d="m-5 .5 3.500 3.500 7-7.500" /></g></g>
        <g transform="translate(458 302)"><g><circle className="l-verde l-borde" r="13" /><path className="l-visto" d="m-5 .5 3.500 3.500 7-7.500" /></g></g>
      </g>
      <g transform="translate(292 302)"><g className="c-aviso" opacity="0"><circle className="l-naranja l-borde" r="13" /><path className="l-visto" d="M0-6V1.500M0 6v.1" /></g></g>
    </>
  );
}

/** Lanzamiento: se publica, sale en web y móvil y el equipo empieza a usarlo. */
export function EscenaLanzamiento({ textos }: { textos: TextosLanzamiento }) {
  return (
    <>
      <g className="d-ondas">
        <rect className="l-onda" opacity="0" x="22" y="40" width="370" height="274" rx="14" />
        <rect className="l-onda" opacity="0" x="22" y="40" width="370" height="274" rx="14" />
      </g>
      <rect className="l-sombra l-sombra-grande" x="32" y="56" width="350" height="294" rx="16" />
      <rect className="l-papel" x="22" y="40" width="370" height="274" rx="12" />
      <path className="l-tinta" d="M22 80V52a12 12 0 0 1 12-12h346a12 12 0 0 1 12 12v28z" />
      <text className="l-t-blanco l-izq" x="40" y="65">{textos.hoy}</text>
      <g className="l-tenue"><rect x="86" y="56" width="42" height="8" rx="4" /><rect x="138" y="56" width="42" height="8" rx="4" /><rect x="190" y="56" width="42" height="8" rx="4" /></g>
      <rect className="l-cielo d-carga" opacity="0" x="22" y="80" width="370" height="4" />
      <g transform="translate(330 60)">
        <g className="d-publicar" opacity="0"><rect className="l-azul" x="-50" y="-14" width="100" height="28" rx="7" /><text className="l-t-blanco" y="5">{textos.publicar}</text></g>
        <g className="d-marcha"><rect className="l-menta" x="-54" y="-14" width="108" height="28" rx="14" /><circle className="l-verde d-latido" cx="-39" r="5" /><circle className="l-verde" cx="-39" r="4" /><text className="l-t-verde l-izq" x="-28" y="5">{textos.enMarcha}</text></g>
      </g>
      <text className="l-izq" x="40" y="112">{textos.tareas}</text>
      <g className="d-tareas">
        <g><rect className="l-casilla" x="41" y="129" width="16" height="16" rx="5" /><g className="d-visto"><rect className="l-verde" x="40" y="128" width="18" height="18" rx="5" /><path className="l-visto" d="m44.500 137.500 3.200 3.200 6-6.500" /></g><text className="l-izq l-t-media" x="68" y="142">{textos.confirmarCita}</text></g>
        <g><rect className="l-casilla" x="41" y="173" width="16" height="16" rx="5" /><g className="d-visto"><rect className="l-verde" x="40" y="172" width="18" height="18" rx="5" /><path className="l-visto" d="m44.500 181.500 3.200 3.200 6-6.500" /></g><text className="l-izq l-t-media" x="68" y="186">{textos.archivarContrato}</text></g>
        <g><rect className="l-casilla" x="41" y="217" width="16" height="16" rx="5" /><g className="d-visto"><rect className="l-verde" x="40" y="216" width="18" height="18" rx="5" /><path className="l-visto" d="m44.500 225.500 3.200 3.200 6-6.500" /></g><text className="l-izq l-t-media" x="68" y="230">{textos.enviarRespuesta}</text></g>
        <g><rect className="l-casilla" x="41" y="261" width="16" height="16" rx="5" /><text className="l-izq l-t-media" x="68" y="274">{textos.prepararReunion}</text></g>
      </g>
      <path className="l-division" d="M40 158H200M40 202H200M40 246H200" />
      <rect className="l-nube" x="216" y="96" width="162" height="204" rx="8" />
      <text className="l-izq" x="230" y="120">{textos.resueltas}</text>
      <g className="d-barras l-cielo"><rect x="230" y="236" width="18" height="50" rx="3" /><rect x="255" y="214" width="18" height="72" rx="3" /><rect x="280" y="226" width="18" height="60" rx="3" /><rect x="305" y="186" width="18" height="100" rx="3" /><rect className="l-azul" x="330" y="146" width="18" height="140" rx="3" /></g>
      <g className="d-movil">
        <rect className="l-sombra l-sombra-grande" x="370" y="146" width="92" height="224" rx="22" />
        <rect className="l-tinta" x="360" y="132" width="110" height="208" rx="18" />
        <rect className="l-blanco" x="365" y="137" width="100" height="198" rx="13" />
        <text className="l-izq l-t-menor" x="375" y="162">{textos.saludo}</text>
        <rect className="l-suave" x="373" y="172" width="84" height="74" rx="7" />
        <text className="l-izq l-t-menor" x="381" y="190">{textos.hora}</text><rect className="l-renglon-azul" x="381" y="197" width="56" height="7" rx="3.500" />
        <rect className="l-azul" x="381" y="214" width="68" height="23" rx="5" /><text className="l-t-blanco l-t-menor" x="415" y="230">{textos.entrar}</text>
        <g className="l-renglones"><rect x="397" y="262" width="54" height="7" rx="3.500" /><rect x="397" y="288" width="42" height="7" rx="3.500" /><rect x="397" y="314" width="50" height="7" rx="3.500" /></g>
        <rect className="l-casilla" x="374" y="258" width="14" height="14" rx="4" /><rect className="l-casilla" x="374" y="284" width="14" height="14" rx="4" /><rect className="l-casilla" x="374" y="310" width="14" height="14" rx="4" />
        <g className="d-visto-movil"><rect className="l-verde" x="373" y="257" width="16" height="16" rx="4" /><path className="l-visto" d="m377 265.500 3 3 5.200-6" /></g>
        <g className="d-visto-movil"><rect className="l-verde" x="373" y="283" width="16" height="16" rx="4" /><path className="l-visto" d="m377 291.500 3 3 5.200-6" /></g>
      </g>
      <g transform="translate(176 338)"><g className="d-aviso">
        <rect className="l-sombra" x="-98" y="-12" width="196" height="53" rx="16" /><rect className="l-papel" x="-106" y="-22" width="212" height="44" rx="12" />
        <circle className="l-verde" cx="-84" r="12" /><path className="l-visto" d="m-89 .5 3.500 3.500 7-7.500" /><text className="l-izq" x="-62" y="5">{textos.avisoEquipo}</text>
      </g></g>
      <g className="d-toques"><circle className="l-toque" r="18" cx="330" cy="60" opacity="0" /><circle className="l-toque" r="18" cx="49" cy="137" opacity="0" /><circle className="l-toque" r="18" cx="49" cy="181" opacity="0" /><circle className="l-toque" r="18" cx="381" cy="265" opacity="0" /><circle className="l-toque" r="18" cx="49" cy="225" opacity="0" /></g>
      <g className="d-puntero" opacity="0"><path className="l-puntero l-azul" d="M0 0 18 9.500 10 12 6.300 19.500z" /><rect className="l-azul" x="14" y="18" width="74" height="24" rx="6" /><text className="l-t-blanco l-t-menor" x="51" y="34.500">{textos.almates}</text></g>
      <g className="d-puntero" opacity="0"><path className="l-puntero l-tinta" d="M0 0 18 9.500 10 12 6.300 19.500z" /><rect className="l-tinta" x="14" y="18" width="56" height="24" rx="6" /><text className="l-t-blanco l-t-menor" x="42" y="34.500">{textos.lucia}</text></g>
      <g className="d-puntero" opacity="0"><path className="l-puntero l-verde" d="M0 0 18 9.500 10 12 6.300 19.500z" /><rect className="l-verde" x="14" y="18" width="50" height="24" rx="6" /><text className="l-t-blanco l-t-menor" x="39" y="34.500">{textos.ivan}</text></g>
    </>
  );
}
