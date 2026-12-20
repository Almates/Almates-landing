import type { ReactNode } from 'react';
import { Documento } from '@/components/documento';

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="en">{children}</Documento>;
}
