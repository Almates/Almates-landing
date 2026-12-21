import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

const ILUSTRACIONES = [
  <svg key="caja" viewBox="0 0 64 48"><path fill="#174edd" d="M14 20h36v20H14z" /><path fill="#0b1d39" d="M10 14h44v8H10z" /></svg>,
  <svg key="altavoz" viewBox="0 0 64 48"><circle cx="32" cy="24" r="16" fill="#0b1d39" /><circle cx="32" cy="24" r="7" fill="#8ebeff" /></svg>,
  <svg key="lampara" viewBox="0 0 64 48"><path fill="#174edd" d="M22 8h20l6 14H16z" /><path fill="#0b1d39" d="M30 22h4v16h-4zM22 38h20v4H22z" /></svg>,
  <svg key="portatil" viewBox="0 0 64 48"><path fill="#0b1d39" d="M12 10h40v24H12z" /><path fill="#8ebeff" d="M16 14h32v16H16z" /><path fill="#174edd" d="M8 36h48v4H8z" /></svg>,
  <svg key="taza" viewBox="0 0 64 48"><path fill="#174edd" d="M18 14h24v26H18z" /><path fill="none" stroke="#0b1d39" strokeWidth="4" d="M42 20h8v12h-8" /></svg>,
  <svg key="cuaderno" viewBox="0 0 64 48"><path fill="#8ebeff" d="M16 8h32v34H16z" /><path fill="#0b1d39" d="M16 8h6v34h-6z" /></svg>,
];

export function PlanoMarketplace({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma].marketplace.plano;

  return (
    <div className="cap cap-mercado">
      <div className="cap-centro">
        <p className="cap-campo">{plano.campo}</p>
        <div className="cap-productos">
          {plano.productos.map((producto, posicion) => (
            <div key={producto.nombre}>
              <i>{ILUSTRACIONES[posicion]}</i><b>{producto.nombre}</b><span>{producto.precio}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="cap-eventos">
        <b>{plano.tituloEventos}</b>
        <ol>{plano.eventos.map((evento) => <li key={evento}>{evento}</li>)}</ol>
        <small>{plano.nota}</small>
      </div>
    </div>
  );
}
