export default function StatItem({ value, animate, suffix, label, detail }) {
  const animateProps =
    animate != null
      ? { 'data-animate': animate, 'data-suffix': suffix }
      : {};

  return (
    <div className="stat reveal-item">
      <span className="stat__value" {...animateProps}>
        {value}
      </span>
      <span className="stat__label">{label}</span>
      <span className="stat__detail">{detail}</span>
    </div>
  );
}
