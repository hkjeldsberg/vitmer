/**
 * Gjenbrukbare hover-fysikk-primitiver (design/CEL_KIT.md §1.3).
 * Alle primitive renderer SVG-barn inn i en <g> merket .cel-anim, slik
 * at CSS-en i cel-kit.css kan sette animasjonen i ro til kortet hovers
 * eller fokuseres. Kun transform/opacity/stroke-dashoffset.
 *
 * Pass inn: barna tegnes rundt gjeldende origo; boble-/virvelprimitivene
 * må legges inni karets clipPath for å bli værende i væsken.
 */
import type { ReactNode } from 'react';

/** Løfterinnpakker: vertikal float med ±3° tilt (cel-bob). */
export function BuoyantBob({ children, variant = 1 }: { children: ReactNode; variant?: 1 | 2 | 3 }) {
  return <g className={`cel-anim cel-bob${variant === 1 ? '' : ` cel-bob--${variant}`}`}>{children}</g>;
}

/**
 * EffervescentBubbles — 5–10 forsinkede bobler som stiger i væsken.
 * Plasser inne i karets clipPath; `bottom` er væskeoverflaten boblene
 * starter fra og `cx` midten av karet.
 */
export function EffervescentBubbles({
  color = '#fff',
  count = 7,
  cx = 0,
  bottom,
  r = 3,
  slow = false,
}: {
  color?: string;
  count?: number;
  cx?: number;
  bottom: number;
  r?: number;
  slow?: boolean;
}) {
  const xs = [-0.7, 0.55, -0.25, 0.8, 0.1, -0.55, 0.4, -0.05, 0.65, -0.4];
  const sizes = [1, 0.7, 1.15, 0.8, 1, 0.65, 0.9, 1.1, 0.75, 0.95];
  const items = Array.from({ length: Math.min(count, 10) }, (_, i) => {
    const x = cx + xs[i] * 14;
    const y = bottom - (i % 3) * 6;
    const rr = r * sizes[i];
    const cls =
      slow
        ? i % 2 === 0
          ? 'cel-rise--slow'
          : 'cel-rise--slow2'
        : ['', 'cel-rise--2', 'cel-rise--3', 'cel-rise--4', 'cel-rise--5'][i % 5];
    return (
      <circle key={i} className={`cel-anim cel-rise ${cls}`} cx={x} cy={y} r={rr} fill={color} opacity="0.9" />
    );
  });
  return <g>{items}</g>;
}

/** SwirlVortex — roterende/expanderende marblerte banevei (cel-vortex). */
export function SwirlVortex({ children }: { children: ReactNode }) {
  return <g className="cel-anim cel-vortex">{children}</g>;
}

/**
 * CapillaryFlow — animert dash-vandring langs en sti (papir, snor, rør).
 * Wrap et <path> med this: barna får .cel-flow (dasharray + offset).
 */
export function CapillaryFlow({ children, slow = false }: { children: ReactNode; slow?: boolean }) {
  return (
    <g className={slow ? 'cel-anim cel-flow cel-flow--slow' : 'cel-anim cel-flow'} strokeLinecap="round">
      {children}
    </g>
  );
}

/** ElasticInflate — balloon/foam som puster seg stor (cel-inflate). */
export function ElasticInflate({ children }: { children: ReactNode }) {
  return <g className="cel-anim cel-inflate">{children}</g>;
}

/**
 * EruptingFoam — skumdoppe som spruter opp fra et punkt og faller ned.
 * `items`: [dx, r, forsinkelseklasse].
 */
export function EruptingFoam({
  color = '#c2552f',
  items = [[0, 5], [-8, 3.5], [8, 3.5], [-3, 2.5], [4, 2.5]] as Array<[number, number]>,
  cx = 0,
  cy = 0,
}: {
  color?: string;
  items?: Array<[number, number]>;
  cx?: number;
  cy?: number;
}) {
  const cls = ['cel-erupt', 'cel-erupt--2', 'cel-erupt--3'];
  return (
    <g>
      {items.map(([dx, r], i) => (
        <circle
          key={i}
          className={`cel-anim ${cls[i % 3]}`}
          cx={cx + dx}
          cy={cy}
          r={r}
          fill={color}
          stroke="#fffdf8"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

/**
 * PendulumSwing — sving rundt et fiksert punkt.
 * `px`/`py` er pivot i scene-koordinater (viewbox px, transform-box: view-box).
 */
export function PendulumSwing({ children, px, py }: { children: ReactNode; px: number; py: number }) {
  return (
    <g className="cel-anim cel-swing" style={{ transformOrigin: `${px}px ${py}px` }}>
      {children}
    </g>
  );
}

/** SparkleTwinkle — gnist/fasett som blinker (cel-twinkle). */
export function SparkleTwinkle({ children, variant = 1 }: { children: ReactNode; variant?: 1 | 2 | 3 }) {
  return <g className={`cel-anim cel-twinkle${variant === 1 ? '' : ` cel-twinkle--${variant}`}`}>{children}</g>;
}