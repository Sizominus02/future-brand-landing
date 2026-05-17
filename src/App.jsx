import { useCallback, useState } from 'react';
import AmbientBackground from './components/layout/AmbientBackground';
import CursorGlow from './components/layout/CursorGlow';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Showcase from './components/Showcase/Showcase';
import Stats from './components/Stats/Stats';
import Footer from './components/Footer/Footer';
import { usePrefersReducedMotion } from './hooks/useMedia';
import { useRevealObserver } from './hooks/useRevealObserver';
import { useScrollEffects } from './hooks/useScrollEffects';

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const closeMobileNav = useCallback(() => {
    if (mobileNavOpen) {
      setMobileNavOpen(false);
      document.body.style.overflow = '';
    }
  }, [mobileNavOpen]);

  useRevealObserver(prefersReducedMotion);
  useScrollEffects({ onCloseMobileNav: closeMobileNav });

  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <Navbar onMobileNavChange={setMobileNavOpen} />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Stats />
      </main>
      <Footer />
    </>
  );
}
