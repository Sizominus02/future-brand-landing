import { NAV_LINKS } from '../../data/content';

const MOBILE_LINKS = [...NAV_LINKS, { href: '#footer-cta', label: 'Join waitlist' }];

export default function MobileNav({ open, onNavigate }) {
  return (
    <nav
      className={`mobile-nav${open ? ' open' : ''}`}
      aria-hidden={!open}
      aria-label="Mobile"
    >
      {MOBILE_LINKS.map(({ href, label }) => (
        <a key={href} href={href} onClick={onNavigate}>
          {label}
        </a>
      ))}
    </nav>
  );
}
