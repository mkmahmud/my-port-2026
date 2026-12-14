'use client';

import { useEffect } from 'react';

/**
 * One pointer listener for the whole page:
 * `.lit` cards get a light that follows the pointer (--mx, --my),
 * `data-tilt` cards lean toward it (--rx, --ry),
 * and `data-depth-root` areas shift their `data-depth` layers (--px, --py).
 */
export function PointerEffects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tilted: HTMLElement | null = null;
    let scene: HTMLElement | null = null;

    const level = (el: HTMLElement | null, names: string[]) => names.forEach((name) => el?.style.removeProperty(name));
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;

      const lit = event.target.closest<HTMLElement>('.lit');
      if (lit) {
        const box = lit.getBoundingClientRect();
        lit.style.setProperty('--mx', `${event.clientX - box.left}px`);
        lit.style.setProperty('--my', `${event.clientY - box.top}px`);
      }

      const tilt = event.target.closest<HTMLElement>('[data-tilt]');
      if (tilted !== tilt) level(tilted, ['--rx', '--ry']);
      tilted = tilt;
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        tilt.style.setProperty('--rx', `${(0.5 - (event.clientY - box.top) / box.height) * 9}deg`);
        tilt.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * 11}deg`);
      }

      const root = event.target.closest<HTMLElement>('[data-depth-root]');
      if (scene !== root) level(scene, ['--px', '--py']);
      scene = root;
      if (root) {
        root.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        root.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      }
    };
    const leave = () => {
      level(tilted, ['--rx', '--ry']);
      level(scene, ['--px', '--py']);
      tilted = null;
      scene = null;
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return null;
}
