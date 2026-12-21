import type { IdCaso } from '@/content/sistemas';
import type { Idioma } from '@/lib/rutas';
import { PlanoCorreo } from './email-support';
import { PlanoDocumental } from './document-assistant';
import { PlanoFinanzas } from './financial-platform';
import { PlanoFacturacion } from './billing';
import { PlanoMarketplace } from './marketplace';
import { PlanoClinica } from './clinic';
import { PlanoGaleria } from './art-gallery';

export type { IdCaso } from '@/content/sistemas';

export const PLANOS: Record<IdCaso, (p: { idioma: Idioma }) => React.JSX.Element> = {
  'email-support': PlanoCorreo,
  'document-assistant': PlanoDocumental,
  'financial-platform': PlanoFinanzas,
  billing: PlanoFacturacion,
  marketplace: PlanoMarketplace,
  clinic: PlanoClinica,
  'art-gallery': PlanoGaleria,
};
