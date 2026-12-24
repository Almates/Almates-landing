import { Correo, Dato } from '@/content/legal/comunes';
import { DATOS_LEGALES } from '@/lib/legal';
import type { Bilingue, Idioma } from '@/lib/rutas';
import type { ReactNode } from 'react';

interface Textos {
  marca: string;
  titular: string;
  identificacion: string;
  direccion: string;
  pais: string;
  correo: string;
  pendienteTitular: string;
  pendienteIdentificacion: string;
  pendienteDireccion: string;
}

const textos: Bilingue<Textos> = {
  es: {
    marca: 'Marca',
    titular: 'Titular de la web',
    identificacion: 'Registro en Texas',
    direccion: 'Ubicación',
    pais: 'Estados Unidos',
    correo: 'Correo',
    pendienteTitular: 'Pendiente: nombre legal',
    pendienteIdentificacion: 'Pendiente: número de registro',
    pendienteDireccion: 'Pendiente: ubicación',
  },
  en: {
    marca: 'Brand',
    titular: 'Website operator',
    identificacion: 'Texas file number',
    direccion: 'Location',
    pais: 'United States',
    correo: 'Email',
    pendienteTitular: 'Pending: legal name',
    pendienteIdentificacion: 'Pending: registration number',
    pendienteDireccion: 'Pending: location',
  },
};

const FILA = 'grid grid-cols-[11rem_1fr] gap-x-4 gap-y-[0.1rem] border-b border-linea py-[0.7rem] max-[560px]:grid-cols-[minmax(0,1fr)]';

/** Quién está detrás de la web. Un dato vacío sale como «Pendiente: …». */
export function FichaTitular({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const domicilio = DATOS_LEGALES.domicilio.trim();
  const filas: { etiqueta: string; valor: ReactNode }[] = [
    { etiqueta: t.titular, valor: <Dato valor={DATOS_LEGALES.titular} pendiente={t.pendienteTitular} /> },
    { etiqueta: t.marca, valor: 'AlmaTech' },
    { etiqueta: t.identificacion, valor: <Dato valor={DATOS_LEGALES.identificacion} pendiente={t.pendienteIdentificacion} /> },
    { etiqueta: t.direccion, valor: <Dato valor={domicilio && `${domicilio}, ${t.pais}`} pendiente={t.pendienteDireccion} /> },
    { etiqueta: t.correo, valor: <Correo /> },
  ];
  return (
    <dl className="ficha mt-[0.9rem]">
      {filas.map((fila) => (
        <div key={fila.etiqueta} className={FILA}>
          <dt className="text-pizarra">{fila.etiqueta}</dt>
          <dd className="font-semibold">{fila.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
