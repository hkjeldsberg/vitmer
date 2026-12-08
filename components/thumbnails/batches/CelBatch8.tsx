import type { ReactElement, ReactNode } from 'react';
import {
  INK,
  INK_W,
  GroundShadow,
  IsometricBeaker,
  IsometricBowl,
  IsometricGlass,
  IsometricJar,
  IsometricPlate,
} from '../kit/Vessels';
import { CelShadedDropper, CelShadedSparkle } from '../kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
  EffervescentBubbles,
  SparkleTwinkle,
} from '../kit/Motion';

/**
 * Cel-batch 8: forsøk 101–110. Kjøkkenvitenskap og måling —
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

/** 101. Hvorfor blir eplet brunt? — sitron stanser fargeendringen. */
export function CelEpleBrun() {
  return (
    <CelFrame>
      <GroundShadow rx={66} cx={110} cy={132} />
      {/* Fat */}
      <g transform="translate(110, 118)">
        <IsometricPlate rimRx={72} rimRy={22} />
      </g>
      {/* Brunt eplehalvdel */}
      <g transform="translate(78, 98) rotate(-6)">
        <path d="M 0 -22 q 18 0 18 18 q 0 16 -18 16 q -18 0 -18 -16 q 0 -18 18 -18" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} />
        <path d="M 0 -22 L 0 -30" stroke="#6b4423" strokeWidth="2.4" strokeLinecap="round" />
        <g fill="#a9763f" opacity="0.8">
          <circle cx="-7" cy="-8" r="2.4" />
          <circle cx="6" cy="-2" r="2.8" />
          <circle cx="-2" cy="6" r="2" />
        </g>
        <text y="26" textAnchor="middle" fontSize="9" fill="#c2552f" fontFamily="inherit">brun</text>
      </g>
      {/* Friskt eplehalvdel med sitron */}
      <g transform="translate(144, 98) rotate(6)">
        <path d="M 0 -22 q 18 0 18 18 q 0 16 -18 16 q -18 0 -18 -16 q 0 -18 18 -18" fill="#f6e9c8" stroke={INK} strokeWidth={INK_W} />
        <path d="M 0 -22 L 0 -30" stroke="#6b4423" strokeWidth="2.4" strokeLinecap="round" />
        <circle r="4" fill="none" stroke="#d9b45f" strokeWidth="1.4" />
        <text y="26" textAnchor="middle" fontSize="9" fill="#5f8266" fontFamily="inherit">frisk</text>
      </g>
      {/* Sitrondråper over det friske */}
      <g transform="translate(144, 52)">
        <CelShadedDropper />
        <circle className="cel-anim cel-drip" cy="18" r="2.4" fill="#e9c46a" stroke={INK} strokeWidth="0.8" />
      </g>
      {/* Sitron halvt i siden */}
      <g transform="translate(192, 116)">
        <ellipse rx="12" ry="8" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
        <path d="M -8 0 h 16 M 0 -6 v 12" stroke="#d9b45f" strokeWidth="1.4" />
      </g>
    </CelFrame>
  );
}

/** 102. Potet i ovn — hvor mye vann er en potet? */
export function CelPotetIOvn() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={136} />
      {/* Ovnen */}
      <rect x="34" y="52" width="100" height="76" rx="6" fill="#c9ced4" stroke={INK} strokeWidth={INK_W} />
      <rect x="44" y="72" width="80" height="46" rx="4" fill="#2c3a4d" opacity="0.75" />
      <path d="M 44 106 q 20 -8 40 0 q 20 8 40 0" stroke="#e8923a" strokeWidth="3" fill="none" />
      <path d="M 44 62 h 80" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* Potet i ovnen */}
      <g transform="translate(84, 96)">
        <path d="M -14 -4 q -3 -11 8 -13 q 13 -3 18 4 q 4 8 -2 13 q -9 6 -18 2 q -6 -3 -6 -6 Z" fill="#c89b6a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {/* Damp ut av ovnen */}
      <g stroke="#c9ced4" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path className="cel-anim cel-tint" d="M 60 44 q 3 -6 0 -11" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 84 42 q 3 -6 0 -11" />
      </g>
      {/* Vekt som krymper: to skiver */}
      <g transform="translate(168, 66)">
        <rect x="-16" y="-8" width="32" height="16" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <text y="4" textAnchor="middle" fontSize="8" fill={INK} fontFamily="inherit">400 g</text>
      </g>
      <path d="M 168 78 v 10 M 164 84 l 4 5 l 4 -5" stroke="#c2552f" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g transform="translate(168, 106)">
        <rect x="-16" y="-8" width="32" height="16" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <text y="4" textAnchor="middle" fontSize="8" fill="#c2552f" fontFamily="inherit">280 g</text>
      </g>
    </CelFrame>
  );
}

/** 103. Vannets vekt — 1 liter = 1 kilo? */
export function CelVannvekt() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={136} />
      {/* Vekt */}
      <path d="M 60 128 L 160 128 L 152 116 L 68 116 Z" fill="#4a6b52" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <rect x="102" y="104" width="16" height="14" rx="3" fill="#c9ced4" stroke={INK} strokeWidth="1.6" />
      {/* Målebeger med 1 liter */}
      <g transform="translate(110, 48)">
        <path d="M -26 0 L -22 56 q 22 6 44 0 L 26 0" fill="#eaf3f6" opacity="0.7" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M -24 12 L -22 56 q 22 6 44 0 L 24 12" fill="#9ec7d8" stroke={INK} strokeWidth="1.2" opacity="0.9" />
        <path d="M 26 6 q 12 2 10 12 q -2 8 -11 6" fill="none" stroke={INK} strokeWidth="2.4" />
        <path d="M -18 18 h 8 M -18 30 h 8 M -18 42 h 8" {...detail} />
      </g>
      {/* 1 l = 1 kg */}
      <g transform="translate(110, 24)">
        <rect x="-42" y="-12" width="84" height="20" rx="6" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <text y="3" textAnchor="middle" fontSize="12" fill={INK} fontFamily="inherit" fontWeight="bold">1 l = 1 kg</text>
      </g>
      {/* Vektskive-markør */}
      <g transform="translate(168, 122)">
        <circle r="4" fill="#e9c46a" stroke={INK} strokeWidth="1.2" />
      </g>
    </CelFrame>
  );
}

/** 104. Måling med kopp — hvor mye er en teskje? */
export function CelMalingMedKopp() {
  return (
    <CelFrame>
      <GroundShadow rx={64} cx={110} cy={136} />
      {/* Kopp med målestreker */}
      <g transform="translate(76, 74)">
        <path d="M -26 0 L -20 60 q 20 6 40 0 L 26 0" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M 26 8 q 14 0 12 12 q -2 10 -13 8" fill="none" stroke={INK} strokeWidth="2.4" />
        <path d="M -20 16 h 10 M -19 30 h 10 M -18 44 h 10" stroke="#3b6ea5" strokeWidth="1.8" />
        <text x="-6" y="14" fontSize="7" fill="#3b6ea5" fontFamily="inherit">2 dl</text>
      </g>
      {/* Måleskjeer i rekke */}
      {[
        { x: 148, r: 6, s: 1 },
        { x: 166, r: 14, s: 0.85 },
        { x: 182, r: 22, s: 0.7 },
      ].map((s, i) => (
        <g key={i} transform={`translate(${s.x}, ${96 + i * 4}) rotate(${s.r}) scale(${s.s})`}>
          <ellipse rx="9" ry="6" fill="#c9ced4" stroke={INK} strokeWidth="1.6" />
          <path d="M 8 -2 L 30 -6" stroke="#c9ced4" strokeWidth="4" strokeLinecap="round" />
          <ellipse rx="6" ry="3.6" fill="#9ec7d8" opacity="0.7" />
        </g>
      ))}
      {/* Tekst: teskje/SS */}
      <text x="150" y="70" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">tsk / ss</text>
      {/* Vekt av teskje: 5 g */}
      <g transform="translate(150, 128)">
        <rect x="-20" y="-9" width="40" height="16" rx="5" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        <text y="3" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit">5 g</text>
      </g>
    </CelFrame>
  );
}

/** 105. Karamellisering — sukker som forandres. */
export function CelKaramellisering() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={136} />
      {/* gryte */}
      <g transform="translate(110, 92)">
        <path d="M -40 0 L -34 38 q 34 8 68 0 L 40 0" fill="#c9ced4" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <ellipse rx="40" ry="12" fill="#7d838a" stroke={INK} strokeWidth={INK_W} />
        {/* Karamell inni */}
        <ellipse rx="34" ry="9" fill="#b9791f" stroke={INK} strokeWidth="1.2" />
        <path d="M -20 -2 q 10 -4 20 0 q 10 4 20 0" stroke="#e9c46a" strokeWidth="2.4" fill="none" opacity="0.8" />
        <path d="M 34 6 q 14 -2 12 8 q -2 8 -14 6" fill="none" stroke={INK} strokeWidth="3" />
      </g>
      {/* Trespøk */}
      <g transform="translate(140, 48) rotate(24)">
        <rect x="-2.4" y="-20" width="4.8" height="30" rx="2" fill="#c89b6a" stroke={INK} strokeWidth="1.4" />
        <ellipse cy="14" rx="6" ry="5" fill="#e5c07b" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Bobler i karamellen */}
      <g fill="#e9c46a" stroke={INK} strokeWidth="0.6">
        <circle className="cel-anim cel-rise" cx="98" cy="90" r="2" />
        <circle className="cel-anim cel-rise cel-rise--2" cx="118" cy="92" r="1.8" />
      </g>
      {/* Fargeskala: hvitt → gull → brun */}
      {[
        { x: 40, c: '#fffdf8' },
        { x: 58, c: '#e9c46a' },
        { x: 76, c: '#b9791f' },
      ].map((s, i) => (
        <rect key={i} x={s.x - 7} y="30" width="14" height="24" rx="3" fill={s.c} stroke={INK} strokeWidth="1.4" />
      ))}
      <path d="M 44 60 q 20 8 40 0" stroke="#c9ced4" strokeWidth="2" fill="none" />
    </CelFrame>
  );
}

/** 106. Sopeboble-lab — hvilken oppskrift gir størst? */
export function CelSopebobleLab() {
  return (
    <CelFrame>
      <GroundShadow rx={74} cx={110} cy={136} />
      {/* Tre beger med ulike blandinger */}
      {[
        { x: 44, lvl: 0.5, c: '#9ec7d8' },
        { x: 90, lvl: 0.6, c: '#bcd9e6' },
        { x: 136, lvl: 0.45, c: '#a0bcd8' },
      ].map((g, i) => (
        <g key={i} transform={`translate(${g.x}, 92)`}>
          <IsometricBeaker rimRx={18} h={42} liquid={{ color: g.c, level: g.lvl }} />
        </g>
      ))}
      {/* Såpebobler i ulik størrelse */}
      <g>
        <circle className="cel-anim cel-tint" cx="90" cy="52" r="14" fill="#eaf3f6" opacity="0.7" stroke={INK} strokeWidth="1.4" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="140" cy="42" r="9" fill="#eaf3f6" opacity="0.7" stroke={INK} strokeWidth="1.4" />
        <circle className="cel-anim cel-tint cel-tint--3" cx="172" cy="60" r="6" fill="#eaf3f6" opacity="0.7" stroke={INK} strokeWidth="1.4" />
        <path d="M 82 44 A 10 10 0 0 1 88 40" stroke="#fff" strokeWidth="2.4" opacity="0.9" fill="none" strokeLinecap="round" />
        <path d="M 134 37 A 6 6 0 0 1 138 35" stroke="#fff" strokeWidth="2" opacity="0.9" fill="none" strokeLinecap="round" />
      </g>
      {/* Boblepipen */}
      <g transform="translate(186, 104) rotate(-24)">
        <circle r="10" fill="none" stroke="#c2552f" strokeWidth="2.6" />
        <path d="M 0 10 v 18" stroke="#c2552f" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      {/* Stearkest-big bubble: krone */}
      <g transform="translate(90, 30)">
        <SparkleTwinkle>
          <CelShadedSparkle r={4} fill="#e9c46a" />
        </SparkleTwinkle>
      </g>
    </CelFrame>
  );
}

/** 107. Kasein-plast — plast av melk. */
export function CelKaseinPlast() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={136} />
      {/* Glass med melk */}
      <g transform="translate(70, 74)">
        <IsometricGlass rimRx={24} rimRy={8} h={58} liquid={{ color: '#fffdf8', level: 0.7 }} />
      </g>
      {/* Eddik som helles i */}
      <g transform="translate(140, 40) rotate(28)">
        <path d="M -10 -14 q 10 -5 20 0 l -2 24 q -8 4 -16 0 Z" fill="#e8d9bd" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -10 -14 l -3 -8 l 6 -2" fill="#c2552f" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      </g>
      <path className="cel-anim cel-drip" d="M 122 62 q 2 6 0 12" stroke="#e8d9bd" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Skillete i melken */}
      <g fill="#fffdf8" stroke={INK} strokeWidth="1" opacity="0.9">
        <circle className="cel-anim cel-tint" cx="62" cy="100" r="3" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="76" cy="108" r="2.6" />
        <circle className="cel-anim cel-tint cel-tint--3" cx="68" cy="118" r="2.2" />
      </g>
      {/* Kasein-klump som former seg */}
      <g transform="translate(166, 112)">
        <BuoyantBob variant={2}>
          <path d="M -12 4 q -4 -12 8 -15 q 14 -3 17 7 q 2 9 -8 12 q -13 4 -17 -4" fill="#f3ecd9" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M -4 -4 q 6 -3 11 1" stroke="#e8d9bd" strokeWidth="2" fill="none" />
        </BuoyantBob>
      </g>
      {/* Pil mot klumpen */}
      <path d="M 104 118 q 24 4 42 -2 M 146 116 l -7 -3 M 146 116 l -5 5" stroke="#c9ced4" strokeWidth="2" fill="none" strokeLinecap="round" />
    </CelFrame>
  );
}

/** 108. Tennene og eddiken — syre mot emalje. */
export function CelTannOgEddik() {
  return (
    <CelFrame>
      <GroundShadow rx={70} cx={110} cy={136} />
      {/* Glass 1: egg i eddik */}
      <g transform="translate(66, 78)">
        <IsometricGlass rimRx={24} rimRy={8} h={54} liquid={{ color: '#e8e4d8', level: 0.7 }} />
        {/* Egget nedsenket */}
        <ellipse cy="30" rx="12" ry="15" fill="#fffdf8" stroke={INK} strokeWidth="1.8" />
        <path d="M -6 20 q 6 -3 12 0" stroke="#e8d9bd" strokeWidth="1.6" fill="none" />
        {/* Bobler av brusing */}
        <g fill="#fffdf8" stroke={INK} strokeWidth="0.7">
          <circle className="cel-anim cel-rise" cx="-10" cy="44" r="1.8" />
          <circle className="cel-anim cel-rise cel-rise--2" cx="10" cy="48" r="1.6" />
          <circle className="cel-anim cel-rise cel-rise--3" cx="2" cy="46" r="1.4" />
        </g>
      </g>
      {/* Glass 2: egg i cola */}
      <g transform="translate(154, 78)">
        <IsometricGlass rimRx={24} rimRy={8} h={54} liquid={{ color: '#6b4423', level: 0.7 }} />
        <ellipse cy="30" rx="12" ry="15" fill="#c89b6a" stroke={INK} strokeWidth="1.8" />
        <path d="M -6 22 q 6 -3 12 0" stroke="#a9763f" strokeWidth="1.6" fill="none" />
        <g fill="#e8d9bd" stroke={INK} strokeWidth="0.7">
          <circle className="cel-anim cel-rise" cx="-10" cy="46" r="1.6" />
          <circle className="cel-anim cel-rise cel-rise--2" cx="8" cy="44" r="1.4" />
        </g>
      </g>
      {/* VS i midten */}
      <text x="110" y="70" textAnchor="middle" fontSize="13" fill="#c2552f" fontFamily="inherit" fontWeight="bold">VS</text>
      {/* Etiketter */}
      <text x="66" y="130" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">eddik</text>
      <text x="154" y="130" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">cola</text>
    </CelFrame>
  );
}

/** 109. Mengde og volum — 1 liter er 1 liter. */
export function CelMengdeOgVolum() {
  return (
    <CelFrame>
      <GroundShadow rx={76} cx={110} cy={136} />
      {/* Høyt glass */}
      <g transform="translate(64, 52)">
        <path d="M -16 0 L -13 80 q 13 4 26 0 L 16 0" fill="#eaf3f6" opacity="0.6" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M -14.5 14 L -13 80 q 13 4 26 0 L 14.5 14" fill="#9ec7d8" stroke={INK} strokeWidth="1" opacity="0.9" />
      </g>
      {/* Bred flaske */}
      <g transform="translate(150, 52)">
        <path d="M -10 0 L -10 12 q -20 8 -20 30 l 0 34 q 0 6 6 6 l 48 0 q 6 0 6 -6 l 0 -34 q 0 -22 -20 -30 L 10 0" fill="#eaf3f6" opacity="0.6" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M -28 30 L -28 76 q 0 6 6 6 l 44 0 q 6 0 6 -6 l 0 -46" fill="#9ec7d8" stroke={INK} strokeWidth="1" opacity="0.9" />
      </g>
      {/* Likhetstegn mellom */}
      <g stroke="#5f8266" strokeWidth="3" strokeLinecap="round">
        <path d="M 98 78 h 18 M 98 88 h 18" />
      </g>
      {/* 1 l-merker */}
      <text x="64" y="44" textAnchor="middle" fontSize="10" fill={INK} fontFamily="inherit">1 l</text>
      <text x="150" y="44" textAnchor="middle" fontSize="10" fill={INK} fontFamily="inherit">1 l</text>
      {/* Mål-streker */}
      <path d="M -16 30 h 8" transform="translate(64, 52)" stroke={INK} strokeWidth="1.4" opacity="0.6" />
      <path d="M 122 92 h 8" stroke={INK} strokeWidth="1.4" opacity="0.6" />
    </CelFrame>
  );
}

/** 110. Farge av bær — naturens palett. */
export function CelFargeAvBaer() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={136} />
      {/* Potte med bærvæske */}
      <g transform="translate(74, 70)">
        <IsometricJar rimRx={26} h={62} liquid={{ color: '#a03b6b', level: 0.65 }} />
      </g>
      {/* Bær ved siden */}
      {[
        { x: 148, y: 116, c: '#7c2d52' },
        { x: 162, y: 124, c: '#a03b6b' },
        { x: 174, y: 114, c: '#5a2140' },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y})`}>
          <circle r="5.4" fill={b.c} stroke={INK} strokeWidth="1.2" />
          <circle cx="-1.6" cy="-1.8" r="1.4" fill="#fff" opacity="0.7" />
        </g>
      ))}
      {/* Malekost */}
      <g transform="translate(160, 62) rotate(30)">
        <rect x="-2.4" y="-18" width="4.8" height="24" rx="2" fill="#8a5a2b" stroke={INK} strokeWidth="1.2" />
        <path d="M -4 6 q 4 10 8 0 l -2 -8 h -4 Z" fill="#a03b6b" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      </g>
      {/* Fargeflekker på papir */}
      <g transform="translate(46, 128) rotate(-6)">
        <rect x="-20" y="-12" width="44" height="24" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        <circle className="cel-anim cel-tint" cx="-8" cy="0" r="5" fill="#a03b6b" opacity="0.8" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="4" cy="-2" r="4" fill="#7c2d52" opacity="0.7" />
        <circle cx="12" cy="3" r="3" fill="#c9a3d0" opacity="0.7" />
      </g>
    </CelFrame>
  );
}

export const CEL_BATCH8: Record<string, () => ReactElement> = {
  'eple-brun': CelEpleBrun,
  'potet-i-ovn': CelPotetIOvn,
  'vann-vekt': CelVannvekt,
  'maaling-med-kopp': CelMalingMedKopp,
  'karamellisering': CelKaramellisering,
  'sopeboble-lab': CelSopebobleLab,
  'kasein-plast': CelKaseinPlast,
  'tann-og-eddik': CelTannOgEddik,
  'maengde-og-volym': CelMengdeOgVolum,
  'farge-av-baer': CelFargeAvBaer,
};