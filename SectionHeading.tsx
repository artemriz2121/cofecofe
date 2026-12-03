interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}

export function SectionHeading({ index, eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <div className="section-heading__meta">
        <span className="eyebrow">{eyebrow}</span>
        <span className="mono section-heading__index">{index}</span>
      </div>
      <div className="section-heading__body">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
