import Brand from '../ui/Brand';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { FOOTER_LINKS } from '../../data/content';

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="site-footer" id="footer-cta">
      <div className="footer-glow" aria-hidden="true" />

      <Container>
        <div className="footer-grid reveal">
          <div className="footer-brand">
            <Brand />
            <p className="footer-tagline">
              The future of fashion is personal, intelligent, and waste-free. Join the
              waitlist for early access.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul className="footer-links">
              {FOOTER_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-newsletter">
            <h4>Stay updated</h4>
            <form className="footer-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="footer-input"
                placeholder="Email address"
                aria-label="Email for waitlist"
                required
              />
              <Button type="submit">Join</Button>
            </form>
          </div>
        </div>

        <div className="footer-bar">
          <p className="footer-coords">48.2082° N · 16.3738° E · Vienna Lab</p>
          <p className="footer-copy">© 2026 Neural Thread. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
