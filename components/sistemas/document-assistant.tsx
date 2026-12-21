import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

export function PlanoDocumental({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma]['document-assistant'].plano;

  return (
    <div className="cap cap-ia">
      <div className="cap-lado">
        <b>{plano.tituloDocumentos}</b>
        {plano.documentos.map((documento, posicion) => (
          <span key={documento} className={posicion === 0 ? 'on' : undefined}>{documento}</span>
        ))}
        <small>{plano.documentosListos}</small>
      </div>
      <div className="cap-centro">
        <p className="cap-pregunta">{plano.pregunta}</p>
        <div className="cap-respuesta">
          <p>{plano.respuesta}</p>
          <div>{plano.citas.map((cita) => <span key={cita}>{cita}</span>)}</div>
        </div>
        <p className="cap-campo">{plano.campo}</p>
      </div>
      <div className="cap-fuente">
        <b>{plano.fuente.titulo}</b>
        <small>{plano.fuente.documento}</small>
        <p>{plano.fuente.introduccion}<mark>{plano.fuente.plazo}</mark>{plano.fuente.solicitud}<mark>{plano.fuente.adjuntos}</mark>{plano.fuente.cierre}</p>
      </div>
    </div>
  );
}
