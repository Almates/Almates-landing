import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

export function PlanoFinanzas({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma]['financial-platform'].plano;

  return (
    <div className="cap cap-finanzas">
      <div className="cap-lado">
        <b>{plano.tituloOrganizaciones}</b>
        {plano.organizaciones.map((organizacion, posicion) => (
          <span key={organizacion} className={posicion === 0 ? 'on' : undefined}>{organizacion}</span>
        ))}
        <small>{plano.notaOrganizaciones}</small>
      </div>
      <div className="cap-centro">
        <div className="cap-titulo"><b>{plano.titulo}</b><span>{plano.organizacionActual}</span></div>
        <table>
          <tbody>
            <tr><th>{plano.columnas.concepto}</th><th>{plano.columnas.estado}</th><th>{plano.columnas.importe}</th></tr>
            {plano.movimientos.map((movimiento, posicion) => (
              <tr key={movimiento.concepto}>
                <td>{movimiento.concepto}</td>
                <td><em className={posicion === 2 ? undefined : 'si'}>{movimiento.estado}</em></td>
                <td>{movimiento.importe}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
