'use client';

import { useEffect } from 'react';

// Blocks that rise into view. Sections with their own GSAP entrance are left out.
const TARGETS = [
  '.sv-head', '.pr-head', '.sk-head', '.tt-head', '.bl-head', '.ex-side > *', '.fx-side > *', '.ab-story > .tag', '.ab-story > h2',
  '.sv-card', '.pr-card', '.sk-card', '.ex-card', '.ex-learn > h3', '.ex-learn li', '.fx-item', '.bl-row', '.pj-cta',
  '.cx-inner > *', '.ft-grid > *',
].join(',');

/**
 * Reveals blocks once as they scroll in. Content is server-rendered visible and only
 * blocks still below the fold are hidden, so nothing flashes or depends on JavaScript.
 * State lives in a data attribute because React owns className on these elements.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, order) => {
        const el = entry.target as HTMLElement;
        el.style.setProperty('--reveal-order', String(Math.min(order, 6)));
        el.dataset.reveal = 'in';
        observer.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    waiting.forEach((el) => {
      el.dataset.reveal = 'wait';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((el) => { delete el.dataset.reveal; });
    };
  }, []);

  return null;
}
