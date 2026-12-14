'use client';

import { useEffect, useState } from 'react';

let visited = false;

/**
 * An ember curtain that lifts off each new page. It never plays on the first load,
 * ignores the pointer, and sits beside the content so it cannot disturb pinned scenes.
 */
export function PageCurtain() {
  const [arriving] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  if (!arriving) return null;
  return <div className="curtain" aria-hidden="true"><i /><i /><span>M</span></div>;
}
