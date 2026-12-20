export function Icono({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg className={['i', className].filter(Boolean).join(' ')} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
