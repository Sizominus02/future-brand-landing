import { useEffect } from 'react';
import { NAV_LINKS } from '../data/content';
import { useIsNarrowViewport, useIsTouchDevice, usePrefersReducedMotion } from './useMedia';

export function useScrollEffects({ onCloseMobileNav }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouchDevice = useIsTouchDevice();
  const isNarrow = useIsNarrowViewport();

  useEffect(() => {
    const siteHeader = document.getElementById('siteHeader');
    const cursorGlow = document.getElementById('cursorGlow');

    const onScroll = () => {
      siteHeader?.classList.toggle('scrolled', window.scrollY > 24);

      const parallaxEnabled = !prefersReducedMotion && !isTouchDevice && !isNarrow;

      document.querySelectorAll('[data-parallax]').forEach((el) => {
        if (!parallaxEnabled) {
          el.style.transform = '';
          return;
        }

        const speed = parseFloat(el.dataset.parallax) || 0.1;
        const offset = window.scrollY * 0.5 * speed;
        const centered =
          el.classList.contains('hero-glow') ||
          el.classList.contains('hero-silhouette') ||
          el.classList.contains('hero-horizon');

        el.style.transform = centered
          ? `translateX(-50%) translateY(${offset}px)`
          : `translateY(${offset}px)`;
      });

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      NAV_LINKS.forEach(({ href }) => {
        const id = href.slice(1);
        const section = document.getElementById(id);
        const navLink = document.querySelector(`.nav-menu a[href="${href}"]`);
        if (!section || !navLink) return;
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        navLink.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let rafId;
    let onMouseMove;
    let onMouseLeave;

    if (cursorGlow && !prefersReducedMotion && !isTouchDevice) {
      let mx = 0;
      let my = 0;
      let cx = 0;
      let cy = 0;

      onMouseMove = (e) => {
        mx = e.clientX;
        my = e.clientY;
        document.body.classList.add('mouse-active');

        const hero = document.querySelector('.hero-content');
        if (hero && window.scrollY < window.innerHeight) {
          const rect = hero.getBoundingClientRect();
          const px = (e.clientX - rect.left - rect.width / 2) / rect.width;
          const py = (e.clientY - rect.top - rect.height / 2) / rect.height;
          hero.style.transform = `translate(${px * 12}px, ${py * 8}px)`;
        }
      };

      onMouseLeave = () => {
        document.body.classList.remove('mouse-active');
        const hero = document.querySelector('.hero-content');
        if (hero) hero.style.transform = '';
      };

      const tickGlow = () => {
        cx += (mx - cx) * 0.08;
        cy += (my - cy) * 0.08;
        cursorGlow.style.left = `${cx}px`;
        cursorGlow.style.top = `${cy}px`;
        rafId = requestAnimationFrame(tickGlow);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseleave', onMouseLeave);
      tickGlow();
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (onMouseMove) document.removeEventListener('mousemove', onMouseMove);
      if (onMouseLeave) document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, isTouchDevice, isNarrow]);

  useEffect(() => {
    const handleResize = () => {
      if (isTouchDevice || isNarrow) {
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          el.style.transform = '';
        });
        const hero = document.querySelector('.hero-content');
        if (hero) hero.style.transform = '';
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [isTouchDevice, isNarrow]);

  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        onCloseMobileNav?.();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [onCloseMobileNav]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) onCloseMobileNav?.();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [onCloseMobileNav]);
}
