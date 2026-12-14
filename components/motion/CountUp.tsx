'use client';

import { useEffect, useRef } from 'react';

type Props = { value: number; prefix?: string; suffix?: string; className?: string };

const format = (value: number) => Math.round(value).toLocaleString('en-US');

/** Counts to its value the first time it is seen. The real number is in the HTML from the start. */
export function CountUp({ value, prefix = '', suffix = '', className }: Props) {
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = node.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const write = (current: number) => { el.textContent = `${prefix}${format(current)}${suffix}`; };
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1600));
        write(value * (1 - (1 - t) ** 4));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); write(value); };
  }, [value, prefix, suffix]);

  return <span ref={node} className={className}>{`${prefix}${format(value)}${suffix}`}</span>;
}
