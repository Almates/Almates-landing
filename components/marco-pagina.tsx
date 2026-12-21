import type { ReactNode } from 'react';
import type { Idioma } from '@/lib/rutas';
import type { PaginaMarco } from '@/lib/navegacion';
import { Menu } from '@/components/menu/menu';
import { Pie } from '@/components/pie';
import { Sprite } from '@/components/sprite';

/** Lo que rodea al contenido de toda página: símbolos, cabecera y pie. El sprite solo está donde se usa (portada y servicios). */
export function MarcoPagina({ idioma, pagina, children }: { idioma: Idioma; pagina: PaginaMarco; children: ReactNode }) {
  const conSprite = pagina === 'inicio' || pagina === 'software' || pagina === 'integracion' || pagina === 'automatizacion';
  return (
    <>
      {conSprite && <Sprite />}
      <Menu idioma={idioma} pagina={pagina} />
      {children}
      <Pie idioma={idioma} pagina={pagina} />
    </>
  );
}
