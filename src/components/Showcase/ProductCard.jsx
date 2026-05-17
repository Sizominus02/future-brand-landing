export default function ProductCard({ name, price, featured, badge, delayClass = '' }) {
  const classNames = ['product', 'reveal', featured && 'product--hero', delayClass]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classNames}>
      {badge && <span className="product__badge">{badge}</span>}
      <div className="product__shine" />
      <div className="product__meta">
        <div>
          <p className="product__name">{name}</p>
          <p className="product__price">{price}</p>
        </div>
        <span className="product__arrow" aria-hidden="true">
          →
        </span>
      </div>
    </article>
  );
}
