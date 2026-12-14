'use client';

import { useEffect } from 'react';

const REVEAL = '[data-reveal]:not([data-when="load"]), [data-cascade]:not([data-when="load"])';

/**
 * Runs every `data-reveal`, `data-cascade` and `data-loop` in the page from one place,
 * so sections only declare what they want and can stay server components.
 *
 * Content is server-rendered visible. Only blocks that start below the fold are hidden,
 * so nothing flashes and nothing depends on JavaScript to be readable.
 * State lives in `data-state` because React owns className on these elements.
 */
export function MotionEngine() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const play: IntersectionObserverCallback = (entries, observer) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, order) => {
        const el = entry.target as HTMLElement;
        el.style.setProperty('--order', String(Math.min(order, 6)));
        el.dataset.state = 'in';
        observer.unobserve(el);
      });
    };
    const reveals = new IntersectionObserver(play, { rootMargin: '0px 0px -10% 0px' });
    // The page ends before footer blocks can clear that margin, so they play at the edge.
    const footer = new IntersectionObserver(play);

    // Endless animations rest while they are off screen.
    const loops = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { (entry.target as HTMLElement).dataset.loop = entry.isIntersecting ? 'on' : 'off'; });
    }, { rootMargin: '80px' });

    const all = (root: Element, selector: string) =>
      [...(root.matches(selector) ? [root] : []), ...root.querySelectorAll(selector)] as HTMLElement[];

    const add = (root: Element, late: boolean) => {
      all(root, REVEAL).forEach((el) => {
        if (el.dataset.state) return;
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.dataset.state = 'wait';
          (el.closest('footer') ? footer : reveals).observe(el);
        } else if (late) {
          // Added while on screen, e.g. a filtered list: play at once.
          el.dataset.state = 'in';
        }
      });
      all(root, '[data-loop]').forEach((el) => loops.observe(el));
    };

    add(document.body, false);
    const added = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => { if (node instanceof Element) add(node, true); }));
    });
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      added.disconnect();
      reveals.disconnect();
      footer.disconnect();
      loops.disconnect();
      document.querySelectorAll<HTMLElement>('[data-state="wait"]').forEach((el) => { delete el.dataset.state; });
    };
  }, []);

  return null;
}
