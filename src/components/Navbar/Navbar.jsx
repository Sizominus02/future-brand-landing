import { useState, useCallback } from 'react';
import Brand from '../ui/Brand';
import Button from '../ui/Button';
import Container from '../ui/Container';
import MobileNav from './MobileNav';
import { NAV_LINKS } from '../../data/content';

export default function Navbar({ onMobileNavChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    onMobileNavChange?.(false);
    document.body.style.overflow = '';
  }, [onMobileNavChange]);

  const toggleMenu = () => {
    setMenuOpen((open) => {
      const next = !open;
      onMobileNavChange?.(next);
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  };

  return (
    <>
      <header className="site-header" id="siteHeader">
        <Container className="navbar">
          <Brand />

          <nav aria-label="Main">
            <ul className="nav-menu">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-end">
            <Button href="#footer-cta" className="nav-cta">
              Join waitlist
            </Button>
            <button
              type="button"
              className={`menu-toggle${menuOpen ? ' open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={toggleMenu}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </Container>
      </header>

      <MobileNav open={menuOpen} onNavigate={closeMenu} />
    </>
  );
}
