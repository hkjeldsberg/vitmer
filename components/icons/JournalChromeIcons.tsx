/**
 * Journalkrom — binderskiver, binderklemmer, forstørrelsesglass og
 * håndtegnede blekk-overlegg (design/DESIGN_PLAN.md §3, fase 2).
 *
 * Estetikk: 2px #2B231D-blækksstrøk, dempede varme farger,
 * håndtegnet organiske former. Alle ikoner er dekorative
 * (aria-hidden) og arver størrelse via className.
 */

type IconProps = { className?: string };

const INK = '#2B231D';

/**
 * Sort metallisk binderskive som griper tak i øverste kant av
 * «Overrask meg!»-merket (øverst til høyre i journalfansiden).
 */
export function BinderClipSVG({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Trådsløyfer */}
      <path
        d="M18.5 20 C16.5 15.5 14 10 12.5 7 C11.8 5.6 13.3 4.8 14.1 6.1 C16 9.3 19 14.5 21 18.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M29.5 20 C31.5 15.5 34 10 35.5 7 C36.2 5.6 34.7 4.8 33.9 6.1 C32 9.3 29 14.5 27 18.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Klemmekropp */}
      <path
        d="M12 20 H36 L31.5 41.5 Q31 44 28.5 44 H19.5 Q17 44 16.5 41.5 Z"
        fill={INK}
      />
      {/* Matt metallskinn */}
      <path
        d="M17.5 25.5 L19.5 39"
        fill="none"
        stroke="#5C534A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Metallisk kontorklem som overlapper venstre kant av notatbok-filteret.
 */
export function PaperclipSVG({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 34 V12 a4 4 0 0 1 8 0 v26 a7 7 0 0 1-14 0 V13"
        fill="none"
        stroke="#7A8087"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Lys kant på tråden */}
      <path
        d="M8.9 32 V13"
        fill="none"
        stroke="#AEB4BA"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Forstørrelsesglass med sirkulær linse og trehåndtak —
 * til søkekapselet.
 */
export function MagnifyingGlassSVG({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Håndtak: first strøk = blækkontur, deretter treinnfylling */}
      <path
        d="M27 26 L39 38"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M27 26 L39 38"
        fill="none"
        stroke="#B68D5D"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Linse */}
      <circle
        cx="19"
        cy="18"
        r="11"
        fill="#DCE7EA"
        fillOpacity="0.9"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Glassrefleks */}
      <path
        d="M12.8 14.5 a7.5 7.5 0 0 1 4.7-3.9"
        fill="none"
        stroke="#FAF7F0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Håndtegnet rødt/brunt blekksirkel som legges over aktive filterval
 * (tapestriper, tidsslinjestopper). Utenom closing — sløyfen overlapper
 * seg selv som en ekte håndtegnet sirkel.
 */
export function HandDrawnCircleSVG({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 72"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <path
        d="M62 7 C86 5 111 15 112.5 34 C114 53 93 65.5 61 66 C31 66.5 8.5 55 8 37 C7.5 20 29 9.5 55 7.5 C68 6.5 82 8 91 11.5"
        fill="none"
        stroke="#9E4731"
        strokeWidth="3.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * Kraftig håndtegnet hake (mossgrønt blekk) — markerer
 * valgte items i kjellerhyllen og materialister.
 */
export function HandDrawnCheckSVG({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M9 25 C13 28.5 16.5 33 19 38 C25 27 32 16 41 8"
        fill="none"
        stroke="#4A6B48"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}