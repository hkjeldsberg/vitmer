import type { SeasonKey } from '@/lib/seasonal';

/**
 * SeasonalDressing — små drakter for særs dager (FEATURES_V2 §2.3).
 *
 * 17. mai: flaggbelusning over oppslaget. Sankthans: pressede blomster
 * i hjørnene. Jul: snøfnugg som driver nedover. All ren SVG/CSS, ingen
 * state — bestemt ut fra lib/seasonal.ts. Pur pynt: aria-hidden og
 * pointer-events-none; animasjonene respekterer prefers-reduced-motion
 * via globals.css.
 */
export function SeasonalDressing({ season }: { season: SeasonKey }) {
  if (season === '17_mai') {
    return (
      <div className="seasonal-dressing seasonal-dressing--bunting" aria-hidden="true">
        <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0 8 Q 300 58 600 30 T 1200 20" fill="none" stroke="#8c6239" strokeWidth="3" />
          {[
            { x: 60, y: 22, c: '#ba2b2b' },
            { x: 180, y: 34, c: '#f6f1e7' },
            { x: 300, y: 42, c: '#2b4a7a' },
            { x: 420, y: 44, c: '#ba2b2b' },
            { x: 540, y: 40, c: '#f6f1e7' },
            { x: 660, y: 32, c: '#2b4a7a' },
            { x: 780, y: 26, c: '#ba2b2b' },
            { x: 900, y: 24, c: '#f6f1e7' },
            { x: 1020, y: 22, c: '#2b4a7a' },
            { x: 1140, y: 21, c: '#ba2b2b' },
          ].map((f, i) => (
            <polygon
              key={i}
              points={`${f.x - 26},${f.y} ${f.x + 26},${f.y} ${f.x},${f.y + 44}`}
              fill={f.c}
              stroke="#8c6239"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>
    );
  }

  if (season === 'jul') {
    return (
      <div className="seasonal-dressing seasonal-dressing--snow" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${6 + i * 12}%`,
              animationDelay: `${(i % 4) * 1.6}s`,
              animationDuration: `${7 + (i % 3) * 2}s`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    );
  }

  // sankthans — pressede blomster i to hjørner
  return (
    <div className="seasonal-dressing seasonal-dressing--flowers" aria-hidden="true">
      <svg viewBox="0 0 80 80" className="seasonal-flower seasonal-flower--tl">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="40"
            cy="22"
            rx="9"
            ry="16"
            transform={`rotate(${deg} 40 40)`}
            fill="#d9b86c"
            stroke="#8c6239"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="40" cy="40" r="8" fill="#b9791f" />
      </svg>
      <svg viewBox="0 0 80 80" className="seasonal-flower seasonal-flower--br">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="40"
            cy="22"
            rx="9"
            ry="16"
            transform={`rotate(${deg} 40 40)`}
            fill="#c2552f"
            stroke="#8c6239"
            strokeWidth="1.5"
            opacity="0.85"
          />
        ))}
        <circle cx="40" cy="40" r="8" fill="#7a6428" />
      </svg>
    </div>
  );
}