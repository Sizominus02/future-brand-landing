export default function Brand({ href = '#' }) {
  return (
    <a href={href} className="brand" aria-label="Neural Thread home">
      <span className="brand-mark">NT</span>
      <span className="brand-name">Neural Thread</span>
    </a>
  );
}
