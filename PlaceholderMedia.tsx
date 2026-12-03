interface PlaceholderMediaProps {
  label: string;
  className?: string;
  number?: string;
}

export function PlaceholderMedia({ label, className = '', number }: PlaceholderMediaProps) {
  return (
    <div className={`placeholder-media ${className}`} role="img" aria-label={`${label}. Временная заглушка изображения`}>
      <span className="placeholder-media__mark" aria-hidden="true">{number ?? '—'}</span>
      <span className="placeholder-media__label mono">{label}</span>
      <span className="placeholder-media__note mono">ФОТО БУДЕТ ДОБАВЛЕНО</span>
    </div>
  );
}
