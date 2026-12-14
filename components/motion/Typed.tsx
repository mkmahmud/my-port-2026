import type { CSSProperties } from 'react';

/** Types its text out when the nearest revealed parent comes into view. */
export function Typed({ text }: { text: string }) {
  return (
    <span className="typed" style={{ '--chars': text.length } as CSSProperties}>
      <span>{text}</span>
    </span>
  );
}
