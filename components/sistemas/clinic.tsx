import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

export function PlanoClinica({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma].clinic.plano;

  return (
    <div className="cap cap-salud">
      <div className="cap-centro">
        <div className="cap-titulo"><b>{plano.titulo}</b><span>{plano.paciente}</span></div>
        <div className="cap-form">
          {plano.constantes.map((constante, posicion) => (
            <div key={constante.etiqueta} className={posicion === 2 ? 'mal' : undefined}>
              <small>{constante.etiqueta}</small><p>{constante.valor}</p>
              {posicion === 2 && <span>{plano.errorTemperatura}</span>}
            </div>
          ))}
        </div>
      </div>
      <div className="cap-eventos">
        <b>{plano.tituloPermisos}</b>
        <ul>{plano.permisos.map((permiso, posicion) => <li key={permiso} className={posicion === 2 ? 'no' : 'si'}>{permiso}</li>)}</ul>
      </div>
    </div>
  );
}
