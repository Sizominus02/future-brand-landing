import { useEffect } from 'react';
import { useIsTouchDevice } from './useMedia';
import { usePrefersReducedMotion } from './useMedia';

function animateStat(statEl, prefersReducedMotion) {
  const valueEl = statEl.querySelector('[data-animate]');
  if (!valueEl || prefersReducedMotion) return;

  const target = parseInt(valueEl.dataset.animate, 10);
  const suffix = valueEl.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - t) ** 3;
    const current = Math.floor(target * eased);
    valueEl.textContent = `${current}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export function useRevealObserver(prefersReducedMotion) {
  const isTouchDevice = useIsTouchDevice();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');

          if (entry.target.id === 'statsGrid') {
            entry.target.querySelectorAll('.stat').forEach((stat, i) => {
              setTimeout(() => {
                stat.classList.add('visible-animate');
                animateStat(stat, prefersReducedMotion);
              }, i * 120);
            });
          }

          if (entry.target.id === 'showcaseGrid') {
            entry.target
              .querySelectorAll('.product.reveal')
              .forEach((p) => p.classList.add('visible'));
          }
        });
      },
      {
        threshold: isTouchDevice ? 0.08 : 0.12,
        rootMargin: isTouchDevice ? '0px 0px -24px 0px' : '0px 0px -48px 0px',
      },
    );

    document
      .querySelectorAll('.reveal, .stagger, .reveal-scale, .stagger-products')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isTouchDevice, prefersReducedMotion]);
}
