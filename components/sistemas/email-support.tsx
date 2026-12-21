import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

const ESTADOS = ['si', 'si', undefined, 'gris'] as const;

export function PlanoCorreo({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma]['email-support'].plano;

  return (
    <div className="cap cap-correo">
      <div className="cap-centro">
        <div className="cap-titulo"><b>{plano.titulo}</b><span>{plano.subtitulo}</span></div>
        <ul>
          {plano.correos.map((correo, posicion) => (
            <li key={correo.asunto} className={posicion === 2 ? 'on' : undefined}>
              <b>{correo.asunto}</b><span>{correo.categoria}</span><em className={ESTADOS[posicion]}>{correo.estado}</em>
            </li>
          ))}
        </ul>
      </div>
      <div className="cap-borrador">
        <b>{plano.borrador.titulo}</b>
        <p>{plano.borrador.saludo}</p>
        <p>{plano.borrador.mensaje}</p>
        <div><i>{plano.borrador.enviar}</i><span>{plano.borrador.editar}</span></div>
      </div>
    </div>
  );
}
