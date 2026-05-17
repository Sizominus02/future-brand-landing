export default function FeatureCard({ index, icon, title, text }) {
  return (
    <article className="feature-card reveal-item">
      <div className="feature-card__icon" aria-hidden="true">
        {icon}
      </div>
      <span className="feature-card__index">{index}</span>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{text}</p>
    </article>
  );
}
