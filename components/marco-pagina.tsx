import type { ReactNode } from 'react';
import type { Idioma } from '@/lib/rutas';
import type { PaginaMarco } from '@/lib/navegacion';
import { Menu } from '@/components/menu/menu';
import { Pie } from '@/components/pie';
import { Sprite } from '@/components/sprite';

/** Lo que rodea al contenido de toda página: símbolos, cabecera y pie. El sprite solo está donde se usa (portada y servicios). */
export function MarcoPagina({
  idioma,
  pagina,
  pegarPie = false,
  children,
}: {
  idioma: Idioma;
  pagina: PaginaMarco;
  /** Páginas cortas (legales y 404): el pie queda abajo del todo aunque el contenido no llene la ventana (`.pagina` de dist/legal.css). */
  pegarPie?: boolean;
  children: ReactNode;
}) {
  const conSprite = pagina === 'inicio' || pagina === 'software' || pagina === 'integracion' || pagina === 'automatizacion';
  const marco = (
    <>
      {conSprite && <Sprite />}
      <Menu idioma={idioma} pagina={pagina} />
      {children}
      <Pie idioma={idioma} pagina={pagina} />
    </>
  );
  return pegarPie ? <div className="flex min-h-screen flex-col [&>footer]:mt-auto">{marco}</div> : marco;
}
