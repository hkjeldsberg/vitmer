/**
 * Kjøkkenhyllen — håndtegnede illustrationer av faste prisniper
 * (design/DESIGN_PLAN.md §3, fase 2). Alle 48×48, 2px #2B231D-blækksstrøk,
 * dempede varme farger fra paletten.
 */

import type { ReactElement } from 'react';
import type { PantryStaple } from '@/lib/types';

type IconProps = { className?: string };

const INK = '#2B231D';

/** Felles strøkegenskaper for håndtegnede kjøkkenikon. */
const strokeProps = {
  stroke: INK,
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** Natron — oransje/cremeske eske med boblemerke. */
export function NatronSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* Lok */}
      <path d="M14 11 L17.5 5.5 H30.5 L34 11 Z" fill="#9E4731" {...strokeProps} />
      {/* Eske */}
      <rect x="14" y="11" width="20" height="31" rx="1.5" fill="#FAF7F0" {...strokeProps} />
      {/* Etikettdel i terracotta */}
      <rect x="14" y="21" width="20" height="9" fill="#9E4731" {...strokeProps} />
      {/* Bobler */}
      <circle cx="19" cy="25.5" r="1.5" fill="#FAF7F0" />
      <circle cx="24" cy="24.5" r="2" fill="#FAF7F0" />
      <circle cx="29" cy="25.5" r="1.5" fill="#FAF7F0" />
      {/* Skvett under etikett */}
      <path d="M18.5 35.5 H29.5" fill="none" {...strokeProps} strokeWidth={1.5} />
    </svg>
  );
}

/** Eddik 7% — glassflaske med hals, kork og blekt væske. */
export function EddikSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* Kork */}
      <rect x="20" y="4" width="8" height="5" rx="1" fill="#8C6239" {...strokeProps} />
      {/* Flaskekontur (fylles først, strøk legges på til slutt) */}
      <path
        d="M21 9 h6 v4 q7 2 7 8 v17 a5 5 0 0 1-5 5 h-10 a5 5 0 0 1-5-5 V21 q0-6 7-8 Z"
        fill="#EFE9DC"
      />
      {/* Væske */}
      <path d="M15.5 27 v10.5 a4 4 0 0 0 4 4 h9 a4 4 0 0 0 4-4 V27 Z" fill="#E7D6A0" />
      {/* Etikettdel */}
      <rect x="17" y="23.5" width="14" height="10" rx="1" fill="#FAF7F0" {...strokeProps} />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        fill={INK}
      >
        7%
      </text>
      {/* Flaskekontur over fyll */}
      <path
        d="M21 9 h6 v4 q7 2 7 8 v17 a5 5 0 0 1-5 5 h-10 a5 5 0 0 1-5-5 V21 q0-6 7-8 Z"
        fill="none"
        {...strokeProps}
      />
    </svg>
  );
}

/** Maizena — gul pose med tagget topp og maismotiv. */
export function MaizenaSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* Pose */}
      <rect x="12" y="13" width="24" height="29" rx="2" fill="#D9B86C" {...strokeProps} />
      {/* Tagget topplukning */}
      <path
        d="M12 17 l3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4"
        fill="none"
        {...strokeProps}
        strokeWidth={1.5}
      />
      {/* Maiskolbe */}
      <ellipse cx="24" cy="30.5" rx="5.5" ry="8" fill="#FAF7F0" {...strokeProps} />
      <circle cx="22.5" cy="27.5" r="0.9" fill="#B68D5D" />
      <circle cx="25.5" cy="27.5" r="0.9" fill="#B68D5D" />
      <circle cx="24" cy="30.5" r="0.9" fill="#B68D5D" />
      <circle cx="22.5" cy="33.5" r="0.9" fill="#B68D5D" />
      <circle cx="25.5" cy="33.5" r="0.9" fill="#B68D5D" />
    </svg>
  );
}

/** Zalo — grønn oppvaskmiddelflaske med hvelvet lok og dråpeetikett. */
export function ZaloSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* Lok */}
      <rect x="20" y="5" width="8" height="6" rx="1.5" fill={INK} {...strokeProps} />
      {/* Flaske */}
      <path
        d="M17 20 q0-5 5-6 h4 q5 1 5 6 v18 a4 4 0 0 1-4 4 h-6 a4 4 0 0 1-4-4 Z"
        fill="#4A6B48"
        {...strokeProps}
      />
      {/* Etikettdel */}
      <rect x="19" y="24" width="10" height="11" rx="1.5" fill="#FAF7F0" {...strokeProps} />
      {/* Dråpe */}
      <path
        d="M24 26.5 c1.8 2.6 2.8 4.2 2.8 5.6 a2.8 2.8 0 0 1-5.6 0 c0-1.4 1-3 2.8-5.6 Z"
        fill="#4A6B48"
        stroke={INK}
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Konditorfarge — to små dråkeflasker (rød og oker) med kuler. */
export function KonditorfargeSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* Flaske A — rød */}
      <ellipse cx="14.5" cy="14.5" rx="4" ry="5" fill="#E6D5A7" {...strokeProps} />
      <rect x="12.5" y="19.5" width="4" height="4.5" fill="#9E4731" {...strokeProps} />
      <rect x="9" y="24" width="11" height="17" rx="2" fill="#9E4731" {...strokeProps} />
      <path d="M11.5 30.5 h6" fill="none" stroke="#FAF7F0" strokeWidth="1.5" strokeLinecap="round" />
      {/* Flaske B — oker */}
      <ellipse cx="32.5" cy="17.5" rx="4" ry="5" fill="#E6D5A7" {...strokeProps} />
      <rect x="30.5" y="22.5" width="4" height="4.5" fill="#D9B86C" {...strokeProps} />
      <rect x="27" y="27" width="11" height="14" rx="2" fill="#D9B86C" {...strokeProps} />
      <path d="M29.5 33 h6" fill="none" stroke="#FAF7F0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Helmelk — meierikartong med frontrygg og melkedråpe. */
export function HelmelkSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* Frontrygg */}
      <path d="M15 18 L24 8 L33 18 Z" fill="#FAF7F0" {...strokeProps} />
      <path d="M24 8 V18" fill="none" {...strokeProps} strokeWidth={1.5} />
      {/* Kropp */}
      <rect x="15" y="18" width="18" height="24" fill="#FAF7F0" {...strokeProps} />
      {/* Bånd */}
      <rect x="15" y="26" width="18" height="8" fill="#5C6770" {...strokeProps} />
      {/* Dråpe */}
      <path
        d="M24 27.5 c1.5 2.2 2.3 3.5 2.3 4.7 a2.3 2.3 0 0 1-4.6 0 c0-1.2 0.8-2.5 2.3-4.7 Z"
        fill="#FAF7F0"
      />
    </svg>
  );
}

/** Alle forrådsikoner samlet for enkel oppslag i hyllfilteret.
 *  Nøklene matcher PANTRY_STAPLE i lib/types.ts eksakt. */
export const PANTRY_ICONS: Record<PantryStaple, (props: IconProps) => ReactElement> = {
  natron: NatronSVG,
  eddik: EddikSVG,
  maizena: MaizenaSVG,
  zalo: ZaloSVG,
  konditorfarge: KonditorfargeSVG,
  melk: HelmelkSVG,
};