import Container from '../ui/Container';
import Button from '../ui/Button';
import HeroScene from './HeroScene';

const TITLE_LINES = [
  { text: 'Wear the', gradient: false },
  { text: 'future.', gradient: true },
  { text: 'On your skin.', gradient: false },
];

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <HeroScene />

      <Container className="hero-content">
        <p className="hero-eyebrow">AI-Generated Apparel · 2026</p>
        <h1 className="hero-title">
          {TITLE_LINES.map(({ text, gradient }) => (
            <span key={text} className="line">
              <span className={gradient ? 'text-gradient' : undefined}>{text}</span>
            </span>
          ))}
        </h1>
        <p className="hero-lead">
          Garments engineered by neural networks. Adaptive fabrics. Zero waste. One of one.
        </p>
        <div className="hero-cta">
          <Button href="#showcase">Explore collection</Button>
          <Button href="#features" variant="line">
            Discover technology
          </Button>
        </div>
      </Container>

      <div className="hero-scroll-hint" aria-hidden="true">
        Scroll
      </div>
    </section>
  );
}
