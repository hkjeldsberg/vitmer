/**
 * Kategorimerker og kortillustrasjoner (design/DESIGN_PLAN.md §3, fase 2).
 *
 * - Stempler (40×40): ren strektegning for 2×2-merkebrikker i notatbok-filteret.
 * - Illusjoner (80×80): større håndtegnede motiv øverst på eksponatkort.
 *
 * Estetikk: 2px #2B231D-blækksstrøk, dempede varme fyll, organiske former.
 *
 * Kategorimapping: Kjemi → reagensglass, Biologi → botaniske blade,
 * Fysikk → balansevekt, Vær & Natur → regnsky.
 */

import type { ReactElement } from 'react';
import type { Category } from '@/lib/types';

type IconProps = { className?: string };

const INK = '#2B231D';

const strokeProps = {
  stroke: INK,
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/* ==================================================================
   Stempler — 40×40 strektegning
   ================================================================== */

/** Kjemi — Erlenmeyer-flaske. */
export function KjemiStampSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      {/* Væskezone nederst */}
      <path
        d="M12.2 27.5 h15.6 l1.2 2 a3.5 3.5 0 0 1-3.2 5 H14.2 a3.5 3.5 0 0 1-3.2-5 Z"
        fill="#4A6B48"
        fillOpacity="0.3"
      />
      {/* Flaske */}
      <path
        d="M17.5 6.5 v7.5 L10 29.5 a3.5 3.5 0 0 0 3.2 5 h13.6 a3.5 3.5 0 0 0 3.2-5 L22.5 14 V6.5"
        fill="none"
        {...strokeProps}
      />
      {/* Munn */}
      <path d="M15.5 6.5 h9" fill="none" {...strokeProps} />
      {/* Bobler */}
      <circle cx="18" cy="30.5" r="1.1" fill="#4A6B48" />
      <circle cx="22.5" cy="29" r="0.9" fill="#4A6B48" />
    </svg>
  );
}

/** Biologi — blad med åre. */
export function BiologiStampSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path
        d="M9 31 C9 17 19 7 33 7 C33 21 23 31 9 31 Z"
        fill="#4A6B48"
        fillOpacity="0.15"
        {...strokeProps}
      />
      {/* Hovedåre */}
      <path d="M11 29 C17 23 25 15 31 9" fill="none" {...strokeProps} strokeWidth={1.5} />
      {/* Sideårer */}
      <path d="M16 24 C19 23.5 22 22.5 24.5 21" fill="none" {...strokeProps} strokeWidth={1.2} />
      <path d="M13 27.5 C14 26 15 25 16.5 24.2" fill="none" {...strokeProps} strokeWidth={1.2} />
    </svg>
  );
}

/** Fysikk — hestesko-magnet med polspisser. */
export function FysikkStampSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path
        d="M12 34 V19 a8 8 0 0 1 16 0 v15 h-5.5 V19 a2.5 2.5 0 0 0-5 0 v15 Z"
        fill="#5C6770"
        fillOpacity="0.15"
        {...strokeProps}
      />
      {/* Polspisser i terracotta */}
      <path d="M12 29.5 h5.5" fill="none" stroke="#9E4731" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M22.5 29.5 h5.5" fill="none" stroke="#9E4731" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Vær & Natur — sky med regn. */
export function VaerStampSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path
        d="M12.5 25 C9.2 25 7 22.8 7 20 C7 17.4 9 15.3 11.6 15 C12.4 11.2 15.8 8.5 19.8 8.5 C23.8 8.5 27.2 11.2 28 15 C30.6 15.3 32.6 17.4 32.6 20 C32.6 22.8 30.4 25 27.1 25 Z"
        fill="#FAF7F0"
        {...strokeProps}
      />
      {/* Regn */}
      <path
        d="M14 29 l-1.5 3.5 M20 29 l-1.5 3.5 M26 29 l-1.5 3.5"
        fill="none"
        stroke="#5C6770"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ==================================================================
   Kortillustrasjoner — 80×80
   ================================================================== */

/** Kjemi — grønt reagensglass med bobler og gnister. */
export function KjemiIllustrationSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      {/* Glasskropp */}
      <path d="M32 12 v32 a8 8 0 0 0 16 0 V12" fill="#FAF7F0" />
      {/* Væske med bølget overflate */}
      <path
        d="M32 30 q4 3.5 8 0 q4 -3.5 8 0 v14 a8 8 0 0 1-16 0 Z"
        fill="#4A6B48"
      />
      {/* Bobler i væsken */}
      <circle cx="37" cy="38" r="1.8" fill="#FAF7F0" />
      <circle cx="43" cy="42" r="1.4" fill="#FAF7F0" />
      <circle cx="40" cy="34.5" r="1.2" fill="#FAF7F0" />
      {/* Kontur over fyll */}
      <path d="M32 12 v32 a8 8 0 0 0 16 0 V12" fill="none" {...strokeProps} />
      {/* Munn */}
      <path d="M29.5 12 h21" fill="none" {...strokeProps} />
      {/* Gnister i oker */}
      <path d="M58 16 v6 M55 19 h6" fill="none" stroke="#D9B86C" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 24 v5 M19.5 26.5 h5" fill="none" stroke="#D9B86C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Biologi — botaniske blade på stilk med knopp. */
export function BiologiIllustrationSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      {/* Stilk */}
      <path d="M40 70 C40 54 40 38 40 20" fill="none" {...strokeProps} />
      {/* Venstre blad */}
      <path
        d="M40 46 C27 46 17 38 15 25 C28 25 38 33 40 46 Z"
        fill="#4A6B48"
        {...strokeProps}
      />
      <path
        d="M37 43 C30 39 23 33 18 27"
        fill="none"
        stroke="#FAF7F0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Høyre blad */}
      <path
        d="M40 34 C53 34 63 26 65 13 C52 13 42 21 40 34 Z"
        fill="#5F7F52"
        {...strokeProps}
      />
      <path
        d="M43 31 C50 27 57 21 62 16"
        fill="none"
        stroke="#FAF7F0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Knopp */}
      <circle cx="40" cy="16" r="3.5" fill="#9E4731" {...strokeProps} />
    </svg>
  );
}

/** Fysikk — balansevekt med treskåler. */
export function FysikkIllustrationSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      {/* Søyler og fot */}
      <path d="M40 56 V22" fill="none" {...strokeProps} />
      <path d="M30 62 H50 L47 56 H33 Z" fill="#8C6239" {...strokeProps} />
      {/* Vektstang */}
      <path d="M16 24 H64" fill="none" {...strokeProps} strokeWidth={2.5} />
      {/* Pivot */}
      <circle cx="40" cy="22" r="3" fill="#D9B86C" {...strokeProps} />
      {/* Venstre skål */}
      <path d="M17 24 L11 38 M17 24 L23 38" fill="none" {...strokeProps} strokeWidth={1.5} />
      <path d="M8 38 a9 6 0 0 0 18 0 Z" fill="#B68D5D" {...strokeProps} />
      {/* Høyre skål */}
      <path d="M63 24 L57 38 M63 24 L69 38" fill="none" {...strokeProps} strokeWidth={1.5} />
      <path d="M54 38 a9 6 0 0 0 18 0 Z" fill="#B68D5D" {...strokeProps} />
      {/* Lodd i skålene */}
      <circle cx="17" cy="34" r="3" fill="#5C6770" {...strokeProps} strokeWidth={1.5} />
      <circle cx="63" cy="34" r="3" fill="#9E4731" {...strokeProps} strokeWidth={1.5} />
    </svg>
  );
}

/** Vær & Natur — regnsky med tre dråper. */
export function VaerIllustrationSVG({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      {/* Sky */}
      <path
        d="M24 52 C16.5 52 11 46.8 11 40 C11 33.8 15.6 28.7 21.7 27.9 C23.4 19.3 31 13 40 13 C49 13 56.6 19.3 58.3 27.9 C64.4 28.7 69 33.8 69 40 C69 46.8 63.5 52 56 52 Z"
        fill="#FAF7F0"
        {...strokeProps}
      />
      {/* Regndråper */}
      <path
        d="M28 58 c2.6 4 4 6.3 4 8.4 a4 4 0 0 1-8 0 c0-2.1 1.4-4.4 4-8.4 Z"
        fill="#5C6770"
        {...strokeProps}
        strokeWidth={1.5}
      />
      <path
        d="M40 60 c2.6 4 4 6.3 4 8.4 a4 4 0 0 1-8 0 c0-2.1 1.4-4.4 4-8.4 Z"
        fill="#5C6770"
        {...strokeProps}
        strokeWidth={1.5}
      />
      <path
        d="M52 58 c2.6 4 4 6.3 4 8.4 a4 4 0 0 1-8 0 c0-2.1 1.4-4.4 4-8.4 Z"
        fill="#5C6770"
        {...strokeProps}
        strokeWidth={1.5}
      />
    </svg>
  );
}

/* ==================================================================
   Oppslagskart — matcher kategori-nøklene i lib/types.ts
   ================================================================== */

type IconComponent = (props: IconProps) => ReactElement;

/** 40×40-stempler per kategori. */
export const CATEGORY_STAMPS: Record<Category, IconComponent> = {
  kjemi: KjemiStampSVG,
  biologi: BiologiStampSVG,
  fysikk: FysikkStampSVG,
  vaer_og_natur: VaerStampSVG,
};

/** 80×80-illustrasjoner per kategori (korttopper). */
export const CATEGORY_ILLUSTRATIONS: Record<Category, IconComponent> = {
  kjemi: KjemiIllustrationSVG,
  biologi: BiologiIllustrationSVG,
  fysikk: FysikkIllustrationSVG,
  vaer_og_natur: VaerIllustrationSVG,
};