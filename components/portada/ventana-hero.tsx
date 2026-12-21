import type { CSSProperties, ReactNode } from 'react';
import type { EtiquetaVentana, HeroTextos, PersonaVentana, TarjetaVentana } from '@/content/hero';

// Ventana de la aplicación bajo el hero (app/hero.css, «Ventana de la aplicación»): una app de operaciones de ejemplo
// con riel de iconos, áreas, tablero de solicitudes y actividad. Es decorativa (aria-hidden e inert); los textos
// salen de content/hero.ts y aquí van los iconos y colores.

const ICONOS = {
  campana: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </>
  ),
  calendario: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  chat: (
    <>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </>
  ),
  tareas: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="m9 12 2 2 4-4" />
    </>
  ),
  grafico: (
    <>
      <path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
    </>
  ),
  mas: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  buscar: (
    <>
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </>
  ),
  carpeta: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  tablero: (
    <>
      <rect x="3" y="4" width="5" height="16" rx="1" /><rect x="10" y="4" width="5" height="10" rx="1" /><rect x="17" y="4" width="4" height="13" rx="1" />
    </>
  ),
  lista: (
    <>
      <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />
    </>
  ),
  filtro: (
    <>
      <path d="M3 5h18M6 12h12M10 19h4" />
    </>
  ),
  clip: (
    <>
      <path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
    </>
  ),
  correo: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
    </>
  ),
  chispa: (
    <>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    </>
  ),
  cerrar: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  documento: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" />
    </>
  ),
  caja: (
    <>
      <path d="m21 8-9-5-9 5 9 5z" /><path d="M3 8v8l9 5 9-5V8" />
    </>
  ),
  diamante: (
    <>
      <path d="m12 3 9 9-9 9-9-9z" />
    </>
  ),
  circulo: (
    <>
      <circle cx="12" cy="12" r="8" />
    </>
  ),
  triangulo: (
    <>
      <path d="M12 4 21 20H3z" />
    </>
  ),
  cuadrado: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" />
    </>
  ),
} satisfies Record<string, ReactNode>;
type NombreIcono = keyof typeof ICONOS;

/** Fondo de cada etiqueta (texto oscuro encima). */
const ETIQUETA: Record<EtiquetaVentana, string> = {
  alta: '#ffb3a6',
  media: '#b8cfff',
  baja: '#bfeed6',
  ventas: '#ffc78c',
  atencion: '#a9e2ff',
  admin: '#d6c9ff',
  almacen: '#c9ecbd',
  ia: '#e0d2ff',
};
/** Degradado del avatar de cada persona. */
const GENTE: Record<PersonaVentana, [string, string]> = {
  MG: ['#f59e7a', '#d9467a'],
  IS: ['#7aa7ff', '#3b47d6'],
  AL: ['#7fe0c2', '#178a72'],
  LP: ['#ffd27a', '#e07a1f'],
  RV: ['#c6a2ff', '#6d3fe0'],
  DC: ['#9fd6ff', '#2f7fd1'],
};
/** Forma y color de las cuatro áreas del menú, y color de las cuatro columnas del tablero. */
const AREAS: [NombreIcono, string][] = [['diamante', '#ff7a59'], ['circulo', '#3b8cff'], ['triangulo', '#a78bfa'], ['cuadrado', '#5ad19a']];
const COLUMNAS = ['#ff8a4c', '#3b8cff', '#a78bfa', '#2fbf8a'];
const RIEL: NombreIcono[] = ['campana', 'calendario', 'chat', 'tareas', 'grafico', 'reloj'];

const variable = (nombre: string, valor: string | number) => ({ [nombre]: valor }) as CSSProperties;

function Icono({ nombre }: { nombre: NombreIcono }) {
  return (
    <svg className="hx-i" viewBox="0 0 24 24" aria-hidden="true">
      {ICONOS[nombre]}
    </svg>
  );
}

function Cara({ persona, grande }: { persona: PersonaVentana | 'IA'; grande?: boolean }) {
  const clase = grande ? 'hx-cara hx-cara-g' : 'hx-cara';
  if (persona === 'IA')
    return (
      <i className={`${clase} hx-cara-ia`}>
        <Icono nombre="chispa" />
      </i>
    );
  const [a, b] = GENTE[persona];
  return (
    <i className={clase} style={{ '--a': a, '--b': b } as CSSProperties}>
      {persona}
    </i>
  );
}

function Tarjeta({ datos, nombres, arrastre }: { datos: TarjetaVentana; nombres: Record<EtiquetaVentana, string>; arrastre?: boolean }) {
  const listo = datos.avance === 100;
  return (
    <div className={arrastre ? 'hx-t hx-arrastre' : 'hx-t'}>
      {datos.documento && (
        <div className="hx-vista-doc">
          <b />
          <i />
          <i />
          <i />
          <span>
            <i />
            <i />
          </span>
        </div>
      )}
      <strong>{datos.titulo}</strong>
      <p className="hx-chips">
        {datos.etiquetas.map((e) => (
          <em style={variable('--k', ETIQUETA[e])} key={e}>
            {nombres[e]}
          </em>
        ))}
      </p>
      <p className="hx-meta">
        <span className={listo ? 'hx-avance listo' : 'hx-avance'} style={variable('--p', datos.avance)}>
          <i />
          {datos.avance}%
        </span>
        {datos.origen && (
          <span className="hx-origen">
            <Icono nombre={datos.origen.icono} />
            {datos.origen.texto}
          </span>
        )}
      </p>
      <p className="hx-pie-t">
        <span className="hx-caras2">
          {datos.personas.map((p) => (
            <Cara persona={p} key={p} />
          ))}
        </span>
        <span className="hx-cuentas">
          <Icono nombre="clip" />
          {datos.adjuntos}
          <Icono nombre="chat" />
          {datos.comentarios}
        </span>
      </p>
    </div>
  );
}

/** La ventana entera, con el marco que la centra bajo los textos del hero. */
export function VentanaHero({ v }: { v: HeroTextos['ventana'] }) {
  return (
    <div className="hx-marco">
      <div className="hx-app" aria-hidden="true" inert>
        <div className="hx-riel">
          <span className="hx-logo">
            <Icono nombre="chispa" />
          </span>
          <span className="hx-medidor">
            <b>
              62<sup>%</sup>
            </b>
            <small>{v.progreso}</small>
          </span>
          {RIEL.map((n) => (
            <span className={n === 'tareas' ? 'hx-r activo' : 'hx-r'} key={n}>
              <Icono nombre={n} />
            </span>
          ))}
          <span className="hx-r hx-r-mas">
            <Icono nombre="mas" />
          </span>
        </div>

        <div className="hx-lado">
          <h4>{v.modulo}</h4>
          <p className="hx-busca">
            <Icono nombre="buscar" />
            {v.buscar}
          </p>
          <ul className="hx-menu">
            <li>
              <Icono nombre="tareas" />
              {v.menu[0]}
            </li>
            <li>
              <Icono nombre="carpeta" />
              {v.menu[1]}
            </li>
          </ul>
          <ul className="hx-menu hx-sep">
            <li>
              <Icono nombre="carpeta" />
              {v.todos}
            </li>
          </ul>
          <p className="hx-tus">{v.tus}</p>
          <ul className="hx-areas">
            {v.areas.map((area, i) => (
              <li className={area.secciones.length ? 'hx-area abierta' : 'hx-area'} style={variable('--c', AREAS[i][1])} key={area.nombre}>
                <Icono nombre={AREAS[i][0]} />
                {area.nombre}
                {area.secciones.length > 0 && (
                  <ul>
                    {area.secciones.map((s, k) => (
                      <li className={k === 0 ? 'activo' : undefined} key={s}>
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="hx-centro">
          <div className="hx-cabeza">
            <span className="hx-ruta">
              {v.ruta.map((r, i) =>
                i === v.ruta.length - 1 ? (
                  <b key={r}>{r}</b>
                ) : (
                  <span key={r}>
                    {r} <i>/</i>{' '}
                  </span>
                ),
              )}
            </span>
            <span className="hx-equipo2">
              <span className="hx-muestra">{v.muestra}</span>
              <span className="hx-caras2">
                {(['MG', 'IS', 'AL', 'LP'] as const).map((p) => (
                  <Cara persona={p} key={p} />
                ))}
                <b>+4</b>
              </span>
              <span className="hx-mas3">⋮</span>
            </span>
          </div>
          <h3>{v.titulo}</h3>
          <div className="hx-vistas">
            {(['tablero', 'lista', 'calendario'] as const).map((n, i) => (
              <span className={i === 0 ? 'activo' : undefined} key={n}>
                <Icono nombre={n} />
                {v.vistas[i]}
              </span>
            ))}
            <span className="hx-filtro">
              <Icono nombre="filtro" />
              {v.filtro}
            </span>
          </div>
          <div className="hx-tablero">
            {v.columnas.map((col, i) => (
              <div className="hx-col" style={variable('--c', COLUMNAS[i])} key={col.nombre}>
                <h5>
                  <i />
                  {col.nombre}
                  <small>{col.total}</small>
                  <span>···</span>
                </h5>
                <p className="hx-nueva">
                  <Icono nombre="mas" />
                </p>
                {col.tarjetas.map((t) => (
                  <Tarjeta datos={t} nombres={v.etiquetas} key={t.titulo} />
                ))}
              </div>
            ))}
            <Tarjeta datos={v.arrastre} nombres={v.etiquetas} arrastre />
          </div>
        </div>

        <div className="hx-bandeja">
          <h4>
            {v.actividad}
            <Icono nombre="cerrar" />
          </h4>
          <div className="hx-pestanas">
            {(['lista', 'tareas', 'chat'] as const).map((n, i) => (
              <span className={i === 0 ? 'activo' : undefined} key={n}>
                <Icono nombre={n} />
                {v.pestanas[i]}
                {i === 1 && <b>2</b>}
              </span>
            ))}
          </div>
          <div className="hx-avisos">
            {v.avisos.map((a, i) => (
              <div className={a.nuevo ? 'hx-aviso2b nuevo' : 'hx-aviso2b'} key={i}>
                <Cara persona={a.persona} grande />
                <div>
                  <p>
                    {a.texto.map((t, k) => (typeof t === 'string' ? t : <b key={k}>{t.fuerte}</b>))}
                  </p>
                  <small>
                    {a.cuando} <i>·</i> {a.area}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
