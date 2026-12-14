/** Drawn cover art for an article, picked by its position in the list. */
export function BlogCover({ index }: { index: number }) {
  const line = { fill: 'none', stroke: '#ff6a55', strokeWidth: 1.6 };
  return (
    <svg className="bl-art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`bl-glow-${index}`} cx="65%" cy="40%" r="70%">
          <stop offset="0" stopColor="#5a1520" />
          <stop offset="1" stopColor="#120a0e" />
        </radialGradient>
        <pattern id={`bl-grid-${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(255,236,232,.05)" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#bl-glow-${index})`} />
      <rect width="320" height="200" fill={`url(#bl-grid-${index})`} />
      {index === 0 && (
        <g>
          {[0, 1, 2, 3, 4].map((n) => <rect key={n} x={50 + n * 46} y={92} width="38" height="28" rx="4" {...line} fill={n === 2 ? '#ff5a5f' : 'rgba(255,106,85,.08)'} />)}
          {[0, 1, 2].map((n) => <rect key={n} x={96 + n * 46} y={58} width="38" height="28" rx="4" {...line} opacity=".55" />)}
          <path d="M30 150 C120 180 220 176 296 140" {...line} />
          <path d="M276 132 l20 8 -16 14" {...line} />
        </g>
      )}
      {index === 1 && (
        <g>
          <path d="M112 72 H160 V128 H208" {...line} opacity=".7" />
          <rect x="48" y="48" width="64" height="48" rx="6" {...line} />
          <rect x="136" y="104" width="64" height="48" rx="6" fill="#ff5a5f" />
          <rect x="208" y="48" width="64" height="104" rx="6" {...line} />
          <path d="M48 64 H112 M208 70 H272 M208 92 H272 M208 114 H272" {...line} opacity=".5" />
        </g>
      )}
      {index === 2 && (
        <g>
          <path d="M70 110 L150 60 L250 78 M70 110 L164 148 L250 78 M150 60 L164 148" {...line} opacity=".65" />
          {[[70, 110, 14], [150, 60, 10], [164, 148, 12], [250, 78, 18]].map(([cx, cy, r], n) => (
            <circle key={n} cx={cx} cy={cy} r={r} fill={n === 3 ? '#ff5a5f' : '#140b0f'} stroke="#ff6a55" strokeWidth="1.6" />
          ))}
        </g>
      )}
      {index === 3 && (
        <g>
          {[0, 1, 2].map((n) => <rect key={n} x={80 + n * 10} y={48 + n * 34} width={160 - n * 20} height="26" rx="5" {...line} fill={n === 2 ? '#ff5a5f' : 'rgba(255,106,85,.08)'} />)}
          <path d="M160 74 V82 M160 108 V116" {...line} />
          <circle cx="160" cy="166" r="6" fill="#ff6a55" />
        </g>
      )}
    </svg>
  );
}
