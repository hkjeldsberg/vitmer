import type { ReactElement, ReactNode } from 'react';
import {
  INK,
  INK_W,
  GroundShadow,
  IsometricBowl,
} from '../kit/Vessels';
import { CelShadedSun } from '../kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
} from '../kit/Motion';

/**
 * Cel-batch 5: forsøk 57–72.Sanser, lys, vær og litt elektrisitet —
 * i kit-språket (viewBox 0 0 220 150, blenk #362B23).
 */

const detail = { stroke: INK, strokeWidth: 1, opacity: 0.7, fill: 'none' } as const;

function CelFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 220 150" className="cel-scene h-full w-full" role="presentation" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

/** 57. Hvilken farge blir varrest? — sort og hvitt papir i sola. */
export function CelSortHvitVarme() {
  return (
    <CelFrame>
      <GroundShadow rx={78} cx={110} cy={136} />
      <g transform="translate(110, 32)">
        <CelShadedSun r={13} />
      </g>
      {/* Solutegn */}
      <g stroke="#e9c46a" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <path className="cel-anim cel-tint" d="M 84 48 l -8 12" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 110 52 l 0 14" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 136 48 l 8 12" />
      </g>
      {/* Hvit ark — avkjølt */}
      <g transform="translate(64, 92) rotate(-4)">
        <rect x="-26" y="-18" width="52" height="36" rx="2" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
        <path d="M -18 -10 h 24 M -18 -2 h 28" {...detail} opacity="0.4" />
      </g>
      {/* Sort ark — varmt (bølge-linjer opp) */}
      <g transform="translate(156, 92) rotate(4)">
        <rect x="-26" y="-18" width="52" height="36" rx="2" fill="#3b3b3b" stroke={INK} strokeWidth={INK_W} />
        <path d="M -16 -6 A 6 6 0 0 1 -4 -6 A 6 6 0 0 0 8 -6" stroke="#e8923a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M -10 -16 A 6 6 0 0 1 2 -16" stroke="#e8923a" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
      </g>
      {/* Varme-bølger over sort */}
      <g stroke="#c2552f" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7">
        <path className="cel-anim cel-tint" d="M 146 68 q 3 -5 0 -9" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 166 68 q 3 -5 0 -9" />
      </g>
    </CelFrame>
  );
}

/** 58. Regnbue i tåken — spray mot sola gir regnbue. */
export function CelRegnbueITaken() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={70} cy={136} />
      <g transform="translate(190, 34)">
        <CelShadedSun r={12} />
      </g>
      {/* Sprayflaske */}
      <g transform="translate(56, 104)">
        <rect x="-12" y="-20" width="24" height="38" rx="4" fill="#9ec7d8" stroke={INK} strokeWidth={INK_W} />
        <rect x="-5" y="-30" width="10" height="10" fill="#c9ced4" stroke={INK} strokeWidth="1.6" />
        <path d="M -5 -30 q -8 -4 -12 -2 l 2 5" fill="#c2552f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 6 -14 q 4 0 4 6 v 12 q 0 5 -4 5" stroke="#fff" strokeWidth="2" opacity="0.55" fill="none" />
      </g>
      {/* Spray-solfte */}
      <g stroke="#bcd9e6" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <path d="M 44 74 q -14 -8 -26 -6" fill="none" />
        <path className="cel-anim cel-tint" d="M 46 78 q -16 -2 -30 4" fill="none" />
        <path d="M 48 82 q -14 4 -24 12" fill="none" />
      </g>
      {/* Regnbue i tåken */}
      <g fill="none" strokeLinecap="round" opacity="0.9">
        <path d="M 96 130 A 52 52 0 0 1 200 130" stroke="#c2552f" strokeWidth="5" />
        <path d="M 102 130 A 46 46 0 0 1 194 130" stroke="#e9c46a" strokeWidth="5" />
        <path d="M 108 130 A 40 40 0 0 1 188 130" stroke="#7fb069" strokeWidth="5" />
        <path d="M 114 130 A 34 34 0 0 1 182 130" stroke="#3b6ea5" strokeWidth="5" />
      </g>
      {/* Tåke-dråper */}
      <g fill="#eaf3f6" opacity="0.8">
        <circle className="cel-anim cel-tint" cx="90" cy="86" r="2" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="130" cy="70" r="1.8" />
        <circle className="cel-anim cel-tint cel-tint--3" cx="170" cy="80" r="2" />
      </g>
    </CelFrame>
  );
}

/** 59. Hull-i-kameraet — solens bilde på veggen bak. */
export function CelHullIKameraet() {
  return (
    <CelFrame>
      {/* Rom: demket boks */}
      <path d="M 20 30 L 200 30 L 200 134 L 20 134 Z" fill="#6b4423" opacity="0.15" />
      {/* Kort med hull (venstre vegg) */}
      <path d="M 24 52 L 56 62 L 56 118 L 24 128 Z" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <circle cx="44" cy="90" r="3" fill="#2c3a4d" stroke={INK} strokeWidth="1.2" />
      {/* Skjerm (høyre vegg) med sol-bilde */}
      <path d="M 196 48 L 160 60 L 160 120 L 196 132 Z" fill="#f3ecd9" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <g transform="translate(178, 88)">
        <circle r="9" fill="#e9c46a" stroke={INK} strokeWidth="1.4" />
        <path d="M 0 -13 v -4 M 0 13 v 4 M -13 0 h -4 M 13 0 h 4" stroke="#e9c46a" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Lysstråler gjennom hullet — korsformt */}
      <g stroke="#e9c46a" strokeWidth="2.6" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 56 88 L 170 82" fill="none" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 56 92 L 170 94" fill="none" />
      </g>
      {/* Sola ute til venstre */}
      <g transform="translate(14, 26)">
        <circle r="8" fill="#e9c46a" stroke={INK} strokeWidth="1.4" />
        <path d="M 0 -12 v -3 M 8 -8 l 3 -3 M -8 -8 l -3 -3" stroke="#e9c46a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Barn som kigger */}
      <circle cx="66" cy="126" r="5" fill="#e8b98a" stroke={INK} strokeWidth="1.4" />
    </CelFrame>
  );
}

/** 60. Varme og kulde — to boller, stoffet lurer. */
export function CelVarmeOgKulde() {
  return (
    <CelFrame>
      <GroundShadow rx={72} cx={110} cy={134} />
      {/* Varm bolle */}
      <g transform="translate(64, 100)">
        <IsometricBowl rimRx={32} rimRy={10} h={24} liquid={{ color: '#c2552f', level: 0.7 }} />
        <g stroke="#e8923a" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8">
          <path className="cel-anim cel-tint" d="M -8 -16 q 3 -6 0 -11" />
          <path className="cel-anim cel-tint cel-tint--2" d="M 8 -16 q 3 -6 0 -11" />
        </g>
      </g>
      {/* Kald bolle */}
      <g transform="translate(156, 100)">
        <IsometricBowl rimRx={32} rimRy={10} h={24} liquid={{ color: '#3b6ea5', level: 0.7 }} />
        <g stroke="#a0bcd8" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8">
          <path className="cel-anim cel-tint cel-tint--3" d="M -8 -16 q -3 -6 0 -10" />
          <path className="cel-anim cel-tint" d="M 8 -16 q -3 -6 0 -10" />
        </g>
      </g>
      {/* Hendene i midten */}
      <g transform="translate(110, 108)">
        <path d="M -10 12 q -8 -10 -4 -20 q 2 -5 6 -2 l 4 6 l 4 -14 q 1 -4 4 -1 l 2 14 l 4 -10 q 2 -4 4 0 l 0 16 q -2 12 -12 16 Z" fill="#e8b98a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      {/* "?" over hendene */}
      <text className="cel-anim cel-tint" x="110" y="62" textAnchor="middle" fontSize="20" fill="#c2552f" fontFamily="inherit">?</text>
    </CelFrame>
  );
}

/** 61. Smak og nese — eple og potet med tildekt nese. */
export function CelSmakOgNese() {
  return (
    <CelFrame>
      <GroundShadow rx={72} cx={110} cy={134} />
      {/* Eple */}
      <g transform="translate(70, 104)">
        <path d="M 0 -18 q 14 -6 20 6 q 6 14 -4 22 q -8 7 -16 0 q -10 -8 -4 -22 q 2 -5 4 -6" fill="#c2552f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M 0 -18 q -1 -7 4 -10" stroke="#6b4423" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M 6 -26 q 6 -2 9 2 q -5 3 -9 -2" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
        <path d="M -8 -6 A 10 10 0 0 1 -4 -13" stroke="#fff" strokeWidth="2.4" opacity="0.5" fill="none" strokeLinecap="round" />
      </g>
      {/* Potet */}
      <g transform="translate(150, 108)">
        <path d="M -18 -6 q -4 -14 10 -18 q 16 -4 24 6 q 6 10 -2 18 q -12 8 -24 2 q -7 -3 -8 -8 Z" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <circle cx="-6" cy="-8" r="1.4" fill="#8a5a2b" />
        <circle cx="8" cy="2" r="1.4" fill="#8a5a2b" />
        <circle cx="2" cy="-14" r="1.2" fill="#8a5a2b" />
      </g>
      {/* Luktet nese */}
      <g transform="translate(110, 48)">
        {/* Klemtnese */}
        <path d="M -6 6 q -8 6 -14 0 M 6 6 q 8 6 14 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M 0 4 v 8 q 0 4 -4 4" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* X over nesen = lukket */}
      <path d="M 102 52 l 16 12 M 118 52 l -16 12" stroke="#c2552f" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
    </CelFrame>
  );
}

/** 62. Fingeravtrykk — teip og kritt som avslører mønsteret. */
export function CelFingeravtrykk() {
  return (
    <CelFrame>
      <GroundShadow rx={52} cx={110} cy={134} />
      {/* Kortet med avtrykk */}
      <rect x="58" y="44" width="104" height="84" rx="6" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
      {/* Finger i toppen som trykker */}
      <g transform="translate(110, 34)">
        <path d="M -9 18 q -3 -22 9 -22 q 12 0 9 22 Z" fill="#e8b98a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M -5 6 q 5 -3 10 0" {...detail} />
      </g>
      {/* Slynge-mønster på kortet */}
      <g fill="none" stroke="#3b6ea5" strokeWidth="1.6" strokeLinecap="round">
        <path d="M 96 96 q 14 -18 28 0" />
        <path d="M 92 102 q 18 -24 36 0" />
        <path d="M 88 108 q 22 -30 44 0" />
        <path d="M 84 114 q 26 -34 52 0" />
        <path d="M 100 90 q 10 -12 20 0" />
        <path d="M 104 84 q 6 -7 12 0" />
      </g>
      {/* Kritt-boks */}
      <g transform="translate(188, 118) rotate(24)">
        <rect x="-4" y="-10" width="8" height="18" rx="2" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
      </g>
      <g fill="#c9ced4" opacity="0.8">
        <circle cx="42" cy="126" r="1.6" />
        <circle cx="50" cy="130" r="1.2" />
        <circle cx="36" cy="132" r="1.2" />
      </g>
    </CelFrame>
  );
}

/** 63. Puls og bevegelse — hjertet i arbeid etter trapp. */
export function CelPulsOgBevegelse() {
  return (
    <CelFrame>
      <GroundShadow rx={54} cx={110} cy={136} />
      {/* Trappetrinn */}
      <path d="M 40 134 L 40 118 L 76 118 L 76 102 L 112 102 L 112 86 L 148 86 L 148 70 L 184 70 L 184 134 Z" fill="#e8d9bd" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Barn som går opp */}
      <g transform="translate(100, 62)">
        <BuoyantBob variant={3}>
          <circle cx="0" cy="-12" r="6" fill="#e8b98a" stroke={INK} strokeWidth="1.6" />
          <path d="M 0 -6 L 2 8 M 0 -2 L -8 -10 M 0 -2 L 9 -6" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 2 8 L -5 20 M 2 8 L 9 18" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </BuoyantBob>
      </g>
      {/* Hjerte som banker */}
      <g transform="translate(48, 52)">
        <g className="cel-anim cel-pulse" style={{ transformOrigin: 'center', transformBox: 'fill-box' }}>
          <path d="M 0 12 q -16 -10 -12 -22 q 3 -9 12 -3 q 9 -6 12 3 q 4 12 -12 22 Z" fill="#c2552f" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M -8 -12 q 3 -4 7 -2" stroke="#fff" strokeWidth="2" opacity="0.6" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* Puls-linje */}
      <CapillaryFlow>
        <path d="M 14 78 h 14 l 5 -10 l 7 18 l 5 -8 h 13" stroke="#c2552f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </CapillaryFlow>
    </CelFrame>
  );
}

/** 64. Reaksjonstest med linjal — fang den som faller! */
export function CelRefleksiLinjal() {
  return (
    <CelFrame>
      {/* Hånd i toppen som slipper */}
      <g transform="translate(110, 30)">
        <path d="M -14 -8 q 0 10 14 10 q 14 0 14 -10 l -4 0 q -10 6 -20 0 Z" fill="#e8b98a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M -8 2 v 6 M -2 4 v 6 M 4 4 v 6" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      {/* Linjalen som faller */}
      <g transform="translate(110, 62)">
        <g className="cel-anim cel-descend">
          <rect x="-5" y="-22" width="10" height="52" rx="2" fill="#e9c46a" stroke={INK} strokeWidth="1.8" />
          <path d="M -5 -14 h 4 M -5 -6 h 5 M -5 2 h 4 M -5 10 h 5 M -5 18 h 4" stroke={INK} strokeWidth="1" opacity="0.6" />
        </g>
      </g>
      {/* Hender klar til å gripe nede */}
      <g transform="translate(110, 128)">
        <path d="M -20 4 q -4 -10 4 -12 l 8 2 q 8 -2 8 4" fill="#e8b98a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 20 4 q 4 -10 -4 -12 l -8 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Farts-piler */}
      <g stroke="#c9ced4" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M 96 66 v 10 M 96 76 l -3 -4 M 96 76 l 3 -4" />
        <path d="M 124 58 v 12 M 124 70 l -3 -4 M 124 70 l 3 -4" />
      </g>
    </CelFrame>
  );
}

/** 65. Synsillusjoner — hjernen lager bilder. */
export function CelSynsillusjoner() {
  return (
    <CelFrame>
      <GroundShadow rx={60} cx={110} cy={136} />
      {/* Kort med spiral */}
      <rect x="52" y="36" width="116" height="92" rx="6" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
      {/* Spiral som roterer svakt */}
      <g transform="translate(110, 82)">
        <g className="cel-anim cel-spin" style={{ animationDuration: '9s' }}>
          <path
            d="M 0 0 q 6 -2 6 4 q 0 8 -9 8 q -12 0 -12 -13 q 0 -16 16 -16 q 20 0 20 20 q 0 23 -24 23"
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </g>
      {/* Prior-og-hjul illusjon nede */}
      <g transform="translate(80, 118)">
        <circle r="7" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M -7 0 h 14 M 0 -7 v 14" stroke={INK} strokeWidth="1.6" />
      </g>
      <g transform="translate(140, 118)">
        <circle r="7" fill="none" stroke={INK} strokeWidth="2" />
        <circle r="2" fill={INK} />
      </g>
      {/* Øyne som stirrer */}
      <g transform="translate(196, 128)">
        <ellipse cx="-8" rx="7" ry="9" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="8" rx="7" ry="9" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <circle cx="-8" cy="0" r="2.4" fill={INK} />
        <circle cx="8" cy="0" r="2.4" fill={INK} />
      </g>
    </CelFrame>
  );
}

/** 66. Lukt-identitet — blindet øyne, gjett lukten. */
export function CelLuktIdentitet() {
  return (
    <CelFrame>
      <GroundShadow rx={74} cx={110} cy={136} />
      {/* Fire lukte-prover i rekke */}
      {[
        { x: 48, c: '#c2552f', label: 'eple' },
        { x: 90, c: '#6b4423', label: 'kaffe' },
        { x: 132, c: '#e9c46a', label: 'sitron' },
        { x: 174, c: '#8a5a2b', label: 'sjo' },
      ].map((it, i) => (        <g key={i} transform={`translate(${it.x}, 108)`}>
          <ellipse cy="14" rx="14" ry="5" fill={it.c} stroke={INK} strokeWidth="1.6" />
          {/* Lukt-spiral oppover */}
          <path className={`cel-anim cel-tint ${i % 2 ? 'cel-tint--2' : ''}`} d="M 0 6 q -5 -8 0 -14 q 5 -6 0 -12" stroke="#c9ced4" strokeWidth="2" fill="none" strokeLinecap="round" />
          <text y="32" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">{it.label}</text>
        </g>
      ))}
      {/* Blindfold over alt */}
      <g transform="translate(110, 44)">
        <rect x="-52" y="-8" width="104" height="16" rx="8" fill="#3b6ea5" stroke={INK} strokeWidth="1.8" />
        <path d="M -52 0 h -12 M 52 0 h 12" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M -30 -8 q 30 6 60 0" stroke="#fff" strokeWidth="1.6" opacity="0.5" fill="none" />
      </g>
      {/* Nose i midjen */}
      <g transform="translate(110, 68)">
        <path d="M 0 0 v 8 q 0 4 -4 4" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </CelFrame>
  );
}

/** 67. Blindflekk — der synet ikke finnes. */
export function CelBlindflekk() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={134} />
      {/* Ark */}
      <rect x="48" y="40" width="124" height="80" rx="4" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
      {/* Figur 1: kors */}
      <path d="M 76 66 h 12 v 12 h 12 v 12 h -12 v 12 h -12 v -12 h -12 v -12 h 12 Z" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Figur 2: prikk */}
      <circle cx="142" cy="88" r="8" fill="#c2552f" stroke={INK} strokeWidth="1.6" />
      {/* Øye-symbol med pil mot riktig punkt */}
      <g transform="translate(110, 24)">
        <ellipse rx="12" ry="8" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <circle r="3.4" fill={INK} />
      </g>
      <path d="M 104 34 q -22 20 -30 44" stroke="#c9ced4" strokeWidth="2" fill="none" strokeDasharray="4 4" />
      {/* ? der blindflekk-en kan tenkes */}
      <text x="142" y="70" textAnchor="middle" fontSize="14" fill="#c9ced4" fontFamily="inherit" className="cel-anim cel-tint">?</text>
    </CelFrame>
  );
}

/** 68. Mørketilpasning — øynene i natten. */
export function CelMorketiltonning() {
  return (
    <CelFrame>
      {/* Mørkt rom */}
      <path d="M 24 26 L 196 26 L 196 134 L 24 134 Z" fill="#2c3a4d" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Dør med lysspalte til venstre */}
      <path d="M 24 26 L 52 26 L 52 134 L 24 134 Z" fill="#e9c46a" opacity="0.85" />
      <path d="M 52 26 L 62 34 L 62 126 L 52 134" fill="#e9c46a" opacity="0.35" />
      {/* Måne nede til høyre */}
      <g transform="translate(168, 48)">
        <path d="M 6 -12 A 14 14 0 1 0 6 12 A 11 11 0 1 1 6 -12 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.6" />
      </g>
      {/* Stjerner som kommer frem */}
      <g fill="#fffdf8">
        <circle className="cel-anim cel-twinkle" cx="90" cy="52" r="1.8" />
        <circle className="cel-anim cel-twinkle cel-twinkle--2" cx="120" cy="76" r="1.4" />
        <circle className="cel-anim cel-twinkle cel-twinkle--3" cx="102" cy="104" r="1.6" />
        <circle className="cel-anim cel-twinkle cel-twinkle--2" cx="142" cy="56" r="1.2" />
      </g>
      {/* Øye som tilpasser seg */}
      <g transform="translate(76, 108)">
        <ellipse rx="13" ry="9" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <circle r="4" fill={INK} />
        <circle className="cel-anim cel-inflate" r="2" fill="#fffdf8" style={{ transformOrigin: 'center', transformBox: 'fill-box' }} />
      </g>
    </CelFrame>
  );
}

/** 69. Tyngdesans — snurring og deretter rett ståing. */
export function CelTyngdesans() {
  return (
    <CelFrame>
      <GroundShadow rx={36} cx={110} cy={136} />
      {/* Barn som snurrer */}
      <g transform="translate(110, 84)">
        <g className="cel-anim cel-wobble" style={{ animationDuration: '1.6s' }}>
          <circle cx="0" cy="-38" r="8" fill="#e8b98a" stroke={INK} strokeWidth="1.8" />
          <path d="M 0 -30 L 0 0" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M 0 -24 L -16 -12 M 0 -24 L 16 -12" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 0 0 L -10 26 M 0 0 L 10 26" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          {/* T-posen som snurrer */}
          <path d="M -26 -14 q 26 -12 52 0" stroke="#c2552f" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* Surrende spiraler rundt hodet */}
      <g stroke="#7c6bb0" strokeWidth="2" fill="none" strokeLinecap="round">
        <path className="cel-anim cel-tint" d="M 84 40 q -6 -6 0 -11 q 7 -5 12 1" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 136 40 q 6 -6 0 -11 q -7 -5 -12 1" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 110 26 q -6 -6 0 -11" />
      </g>
      {/* Svimmel-spiral */}
      <g transform="translate(110, 34)">
        <g className="cel-anim cel-spin" style={{ animationDuration: '5s' }}>
          <path d="M 0 0 q 8 2 6 9 q -3 8 -11 4 q -9 -5 -3 -14 q 7 -9 17 -3" fill="none" stroke="#e9c46a" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
    </CelFrame>
  );
}

/** 70. Hudfornemmelser — fingrene kjenner teksturer. */
export function CelHudFornemmelser() {
  return (
    <CelFrame>
      <GroundShadow rx={70} cx={110} cy={136} />
      {/* Tre teksture-brikker */}
      <g transform="translate(52, 96)">
        <rect x="-22" y="-22" width="44" height="44" rx="4" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} />
        <path d="M -22 -12 h 44 M -22 0 h 44 M -22 12 h 44" stroke="#a9763f" strokeWidth="3" />
      </g>
      <g transform="translate(110, 96)">
        <rect x="-22" y="-22" width="44" height="44" rx="4" fill="#e8d9bd" stroke={INK} strokeWidth={INK_W} />
        <g fill="#c9ced4" stroke={INK} strokeWidth="0.8">
          <circle cx="-12" cy="-12" r="2.4" />
          <circle cx="0" cy="-12" r="2.4" />
          <circle cx="12" cy="-12" r="2.4" />
          <circle cx="-12" cy="0" r="2.4" />
          <circle cx="0" cy="0" r="2.4" />
          <circle cx="12" cy="0" r="2.4" />
          <circle cx="-12" cy="12" r="2.4" />
          <circle cx="0" cy="12" r="2.4" />
          <circle cx="12" cy="12" r="2.4" />
        </g>
      </g>
      <g transform="translate(168, 96)">
        <rect x="-22" y="-22" width="44" height="44" rx="4" fill="#7fb069" stroke={INK} strokeWidth={INK_W} />
        <path d="M -22 -14 q 11 6 22 0 q 11 -6 22 0 M -22 0 q 11 6 22 0 q 11 -6 22 0 M -22 14 q 11 6 22 0 q 11 -6 22 0" fill="none" stroke="#5f8266" strokeWidth="3" />
      </g>
      {/* Hånd som kjenner */}
      <g transform="translate(110, 36)">
        <path d="M -8 14 q -6 -16 2 -22 q 3 -3 5 1 l 3 8 M -1 -4 q -1 -8 4 -9 q 4 0 4 5 l 1 6 M 7 0 q 1 -6 5 -5 q 3 1 2 6 l 1 14 q 0 10 -10 12 q -10 2 -14 -8 Z" fill="#e8b98a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      {/* Lukkede øyne nederst */}
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M 76 130 q 5 4 10 0" />
        <path d="M 134 130 q 5 4 10 0" />
      </g>
    </CelFrame>
  );
}

/** 71. Jern i cornflakes — magneten finner jernpartikler. */
export function CelJernICornflakes() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={134} />
      {/* Pose av cornflakes */}
      <path d="M 60 44 L 160 44 L 154 130 L 66 130 Z" fill="#e9c46a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 60 44 q 50 -10 100 0" fill="#f3ecd9" stroke={INK} strokeWidth="1.6" />
      <text x="110" y="70" textAnchor="middle" fontSize="11" fill="#8a5a2b" fontFamily="inherit" fontWeight="bold">CORN</text>
      {/* Cornflake-biter */}
      <g fill="#f3ecd9" stroke={INK} strokeWidth="1">
        <circle cx="84" cy="94" r="6" />
        <circle cx="104" cy="106" r="7" />
        <circle cx="128" cy="92" r="6" />
        <circle cx="140" cy="112" r="5" />
      </g>
      {/* Magnet utenpå posen */}
      <g transform="translate(110, 40)">
        <g className="cel-anim cel-pulse" style={{ animationDuration: '1.8s' }}>
          <path d="M -16 8 L -16 -4 A 16 16 0 0 1 16 -4 L 16 8" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <path d="M -16 8 L -16 -4 A 16 16 0 0 1 16 -4 L 16 8" fill="none" stroke="#c2552f" strokeWidth="7" strokeLinecap="round" />
          <path d="M -16 4 v 5 M 16 4 v 5" stroke="#c9ced4" strokeWidth="7" />
        </g>
      </g>
      {/* Jernpartikler som krabler mot magneten */}
      <g fill={INK}>
        <circle className="cel-anim cel-tint" cx="98" cy="118" r="1.4" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="112" cy="122" r="1.4" />
        <circle className="cel-anim cel-tint cel-tint--3" cx="126" cy="116" r="1.4" />
        <circle className="cel-anim cel-tint" cx="104" cy="112" r="1.2" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="120" cy="126" r="1.2" />
      </g>
    </CelFrame>
  );
}

/** 72. Sitronbatteri — elektrisitet av frukt. */
export function CelSitronBatteri() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={136} />
      {/* Sitron */}
      <g transform="translate(84, 104)">
        <ellipse rx="28" ry="18" fill="#e9c46a" stroke={INK} strokeWidth={INK_W} />
        <path d="M -20 -8 q 8 -6 16 -4" stroke="#fff" strokeWidth="3" opacity="0.5" fill="none" strokeLinecap="round" />
        <path d="M 26 -2 q 6 -2 8 -6" stroke="#6b4423" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        {/* Kobber og sink i toppen */}
        <rect x="-8" y="-26" width="5" height="14" rx="1" fill="#e8923a" stroke={INK} strokeWidth="1.4" />
        <rect x="4" y="-26" width="5" height="14" rx="1" fill="#c9ced4" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Tråder til LED */}
      <path d="M 84 78 q -10 -26 18 -32 q 30 -6 44 8" stroke="#c2552f" strokeWidth="2" fill="none" />
      <path d="M 93 78 q 12 -18 34 -20 q 16 -2 25 6" stroke="#3b6ea5" strokeWidth="2" fill="none" />
      {/* LED som lyser */}
      <g transform="translate(158, 52)">
        <path d="M -8 8 q -2 -12 8 -14 q 10 -2 12 8 q 2 10 -8 12 q -10 2 -12 -6" fill="#c2552f" stroke={INK} strokeWidth="1.8" className="cel-anim cel-tint" />
        <path d="M -6 10 l -2 8 M 8 8 l 4 8" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M -12 -6 l -6 -4 M 14 -8 l 4 -6 M 2 -14 l 0 -6" stroke="#e9c46a" strokeWidth="2.2" strokeLinecap="round" className="cel-anim cel-twinkle" />
      </g>
      {/* Pluss/minus */}
      <text x="70" y="70" fontSize="12" fill={INK} fontFamily="inherit">+</text>
      <text x="98" y="70" fontSize="12" fill={INK} fontFamily="inherit">−</text>
    </CelFrame>
  );
}

export const CEL_BATCH5: Record<string, () => ReactElement> = {
  'sort-og-hvit-varme': CelSortHvitVarme,
  'regnbue-i-taka': CelRegnbueITaken,
  'hull-i-kameraet': CelHullIKameraet,
  'varme-og-kulde-fornemmelse': CelVarmeOgKulde,
  'smak-og-nese': CelSmakOgNese,
  'fingeravtrykk': CelFingeravtrykk,
  'puls-og-bevegelse': CelPulsOgBevegelse,
  'refleksi-linjal': CelRefleksiLinjal,
  'synsilljusjon': CelSynsillusjoner,
  'lukt-identitet': CelLuktIdentitet,
  'blindflekk': CelBlindflekk,
  'morketiltonning': CelMorketiltonning,
  'tyngdesans': CelTyngdesans,
  'hud-fornemmelser': CelHudFornemmelser,
  'jern-i-cornflakes': CelJernICornflakes,
  'sitron-batteri': CelSitronBatteri,
};