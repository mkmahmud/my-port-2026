'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';

/** Pulls its child toward the pointer. The padded area around it is the pull zone. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const inner = useRef<HTMLDivElement>(null);

  const pull = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !inner.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (box.left + box.width / 2)) * strength;
    const y = (event.clientY - (box.top + box.height / 2)) * strength;
    inner.current.style.translate = `${x}px ${y}px`;
  };
  const release = () => { if (inner.current) inner.current.style.translate = ''; };

  return (
    <div className="magnetic" onPointerMove={pull} onPointerLeave={release}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
