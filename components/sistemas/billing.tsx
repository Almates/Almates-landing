import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

export function PlanoFacturacion({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma].billing.plano;

  return (
    <div className="cap cap-facturas">
      <div className="cap-centro">
        <div className="cap-titulo"><b>{plano.titulo}</b><span>{plano.subtitulo}</span></div>
        <table>
          <tbody>
            <tr><th>{plano.columnas.numero}</th><th>{plano.columnas.estado}</th><th>{plano.columnas.importe}</th></tr>
            {plano.facturas.map((factura, posicion) => (
              <tr key={factura.numero} className={posicion === 0 ? 'on' : undefined}>
                <td>{factura.numero}</td>
                <td><em className={posicion === 1 ? undefined : 'si'}>{factura.estado}</em></td>
                <td>{factura.importe}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cap-eventos">
        <b>{plano.tituloEventos}</b>
        <ol>{plano.eventos.map((evento) => <li key={evento.codigo}><code>{evento.codigo}</code>{evento.detalle}</li>)}</ol>
      </div>
    </div>
  );
}
