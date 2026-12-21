import { sistemas } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';

const ILUSTRACIONES = [
  <svg key="diagonal" viewBox="0 0 120 150"><path fill="#f1f5fa" d="M0 0h120v150H0z" /><path fill="#174edd" d="M8 150 76 0h22L30 150z" /><path fill="#8ebeff" d="M50 150 118 0h22L72 150z" /></svg>,
  <svg key="nocturno" viewBox="0 0 120 150"><path fill="#0b1d39" d="M0 0h120v150H0z" /><path fill="#8ebeff" d="M-20 150 48 0h24L4 150z" /><path fill="#174edd" d="M20 150 88 0h24L44 150z" /><path fill="#fff" d="M60 150 128 0h24L84 150z" /></svg>,
  <svg key="horizonte" viewBox="0 0 120 150"><path fill="#8ebeff" d="M0 0h120v150H0z" /><circle cx="60" cy="66" r="34" fill="#fff" /><path fill="#0b1d39" d="M0 104h120v46H0z" /></svg>,
];

export function PlanoGaleria({ idioma }: { idioma: Idioma }) {
  const plano = sistemas[idioma]['art-gallery'].plano;

  return (
    <div className="cap cap-galeria">
      <div className="cap-titulo"><b>{plano.titulo}</b><span>{plano.categorias}</span></div>
      <div className="cap-obras">
        {plano.obras.map((obra, posicion) => (
          <div key={obra.titulo}>
            {ILUSTRACIONES[posicion]}<b>{obra.titulo}</b><span>{obra.detalle}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
