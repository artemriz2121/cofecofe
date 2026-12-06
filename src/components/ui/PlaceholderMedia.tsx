interface PlaceholderMediaProps {
  label: string;
  alt?: string;
  className?: string;
}

export function PlaceholderMedia({ label, alt, className = '' }: PlaceholderMediaProps) {
  return (
    <div className={`placeholder-media ${className}`} role="img"
      aria-label={alt ?? label}>
      <span className="placeholder-media__label" aria-hidden="true" />
    </div>
  );
}
