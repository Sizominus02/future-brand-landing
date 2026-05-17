export default function SectionHeader({
  label,
  title,
  description,
  titleId,
  center = false,
  className = 'reveal',
}) {
  const headerClass = [
    'section-header',
    center && 'section-header--center',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass}>
      {label && <span className="section-label">{label}</span>}
      {title && (
        <h2 id={titleId} className="section-title">
          {title}
        </h2>
      )}
      {description && <p className="section-desc">{description}</p>}
    </header>
  );
}
