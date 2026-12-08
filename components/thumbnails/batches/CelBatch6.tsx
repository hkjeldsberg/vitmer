import type { ReactElement, ReactNode } from 'react';
import {
  INK,
  INK_W,
  GroundShadow,
  IsometricBeaker,
  IsometricBowl,
  IsometricGlass,
  IsometricJar,
} from '../kit/Vessels';
import { CelShadedCloud, CelShadedSparkle, CelShadedSun } from '../kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
  EffervescentBubbles,
  SparkleTwinkle,
} from '../kit/Motion';

/**
 * Cel-batch 6: forsøk 73–88. Vær, vannkjemi og instrumenter —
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

/** 73. Elektrolyse — vann i sine deler, bobler ved elektrodene. */
export function CelElektrolyse() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={136} />
      {/* Beger med saltvann */}
      <g transform="translate(110, 66)">
        <IsometricBeaker rimRx={30} h={66} liquid={{ color: '#bcd9e6', level: 0.75 }} />
      </g>
      {/* To elektroder fra batteriet */}
      <g stroke={INK} strokeWidth="3" strokeLinecap="round">
        <path d="M 96 40 L 96 118" />
        <path d="M 124 40 L 124 118" />
      </g>
      {/* Batteri oppe */}
      <g transform="translate(110, 34)">
        <rect x="-24" y="-10" width="48" height="14" rx="3" fill="#4a6b52" stroke={INK} strokeWidth="1.8" />
        <path d="M -12 -10 v -4 h 8 v 4 M 6 -10 v -4 h 8 v 4" fill="#c9ced4" stroke={INK} strokeWidth="1.4" />
        <path d="M -20 -4 h 6 M -17 -7 v 6" stroke="#fffdf8" strokeWidth="1.4" />
      </g>
      {/* Bobler av hydrogen og oksygen */}
      <g clipPath="url(#elektrolyse-clip)">
        <clipPath id="elektrolyse-clip">
          <path d="M 82 88 L 82 128 L 138 128 L 138 88 Z" />
        </clipPath>
        <EffervescentBubbles bottom={124} />
        <g fill="#eaf3f6" stroke={INK} strokeWidth="1">
          <circle className="cel-anim cel-rise" cx="96" cy="116" r="2.6" />
          <circle className="cel-anim cel-rise cel-rise--2" cx="99" cy="108" r="2" />
          <circle className="cel-anim cel-rise cel-rise--3" cx="94" cy="100" r="1.6" />
          <circle className="cel-anim cel-rise cel-rise--2" cx="124" cy="118" r="2.2" />
          <circle className="cel-anim cel-rise cel-rise--3" cx="121" cy="106" r="1.8" />
        </g>
      </g>
      {/* H2 og O2-merkinger */}
      <text x="88" y="60" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.8">H₂</text>
      <text x="126" y="60" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.8">O₂</text>
    </CelFrame>
  );
}

/** 74. Trådbrua — vann som klatrer oppover. */
export function CelTradBrua() {
  return (
    <CelFrame>
      <GroundShadow rx={80} cx={110} cy={136} />
      {/* Glass 1: rødt vann */}
      <g transform="translate(52, 76)">
        <IsometricGlass rimRx={22} rimRy={7.5} h={56} liquid={{ color: '#c2552f', level: 0.6 }} />
      </g>
      {/* Glass 2: tomt, skal farges */}
      <g transform="translate(168, 76)">
        <IsometricGlass rimRx={22} rimRy={7.5} h={56} liquid={{ color: '#d98c8c', level: 0.45 }} />
      </g>
      {/* Tråden imellom, bøyd nedover */}
      <path d="M 60 84 q 50 22 96 0" stroke="#e9c46a" strokeWidth="4" fill="none" />
      <path d="M 60 84 q 50 22 96 0" stroke={INK} strokeWidth="1.2" fill="none" opacity="0.4" />
      {/* Kapillær-drag oppover langs tråden */}
      <CapillaryFlow>
        <circle cx="82" cy="94" r="2.2" fill="#c2552f" />
      </CapillaryFlow>
      <CapillaryFlow slow>
        <circle cx="110" cy="99" r="2.2" fill="#c2552f" />
      </CapillaryFlow>
      <CapillaryFlow>
        <circle cx="138" cy="94" r="2.2" fill="#c2552f" />
      </CapillaryFlow>
      {/* Piler som viser vei oppover */}
      <g stroke="#c9ced4" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M 110 66 v -14 M 105 57 l 5 -7 l 5 7" />
      </g>
    </CelFrame>
  );
}

/** 75. Vann som sprekker flasken — isen utvider seg. */
export function CelSprekkFlaske() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={136} />
      {/* Plastflaske */}
      <g transform="translate(110, 44)">
        <rect x="-8" y="-12" width="16" height="10" rx="2" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" />
        <path d="M -10 -2 q -14 8 -14 26 l 0 56 q 0 8 8 8 l 32 0 q 8 0 8 -8 l 0 -56 q 0 -18 -14 -26" fill="#eaf3f6" opacity="0.75" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        {/* Vann-nivå + is som sveller */}
        <path d="M -22 34 l 44 0 l 0 48 q 0 8 -8 8 l -28 0 q -8 0 -8 -8 Z" fill="#9ec7d8" stroke={INK} strokeWidth="1.4" />
        {/* Svelning: flasken buler */}
        <path d="M -24 54 q -6 14 0 30 M 24 54 q 6 14 0 30" stroke="#3b6ea5" strokeWidth="2" fill="none" opacity="0.6" />
      </g>
      {/* Sprekker i plasten */}
      <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" className="cel-anim cel-tint">
        <path d="M 84 96 l 8 6 l -6 6 M 92 102 l 8 -2" fill="none" />
        <path d="M 136 84 l -7 5 l 5 5" fill="none" />
      </g>
      {/* Frost-korn */}
      <g transform="translate(52, 44)">
        <SparkleTwinkle>
          <CelShadedSparkle r={5} fill="#bcd9e6" />
        </SparkleTwinkle>
      </g>
      <g transform="translate(168, 36)">
        <SparkleTwinkle variant={2}>
          <CelShadedSparkle r={4} fill="#a0bcd8" />
        </SparkleTwinkle>
      </g>
      {/* Termometer nede: minus */}
      <g transform="translate(178, 112)">
        <rect x="-4" y="-16" width="8" height="26" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        <circle cy="12" r="5" fill="#3b6ea5" stroke={INK} strokeWidth="1.4" />
        <rect x="-1.4" y="0" width="2.8" height="12" fill="#3b6ea5" />
      </g>
    </CelFrame>
  );
}

/** 76. Hvilken kopper holder varmen best? — fire innpakninger. */
export function CelTermoseTest() {
  return (
    <CelFrame>
      <GroundShadow rx={84} cx={110} cy={136} />
      {[
        { x: 40, wrap: '#c9ced4', steam: true },
        { x: 86, wrap: '#e9c46a', steam: true },
        { x: 132, wrap: '#7fb069', steam: false },
        { x: 178, wrap: '#7c6bb0', steam: false },
      ].map((k, i) => (
        <g key={i} transform={`translate(${k.x}, 96)`}>
          {/* Kopp */}
          <path d="M -15 -20 L -12 20 A 12 4 0 0 0 12 20 L 15 -20" fill={k.wrap} stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
          <ellipse rx="15" ry="5" fill="#f3ecd9" stroke={INK} strokeWidth={INK_W} />
          <path d="M -10 -10 L -9 12" stroke="#fff" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
          {/* Damp eller ei */}
          {k.steam ? (
            <g stroke="#c9ced4" strokeWidth="2" fill="none" strokeLinecap="round">
              <path className="cel-anim cel-tint" d="M -5 -26 q 3 -6 0 -11" />
              <path className="cel-anim cel-tint cel-tint--2" d="M 6 -26 q 3 -6 0 -11" />
            </g>
          ) : (
            <text y="-28" textAnchor="middle" fontSize="12" fill="#c2552f" fontFamily="inherit">✕</text>
          )}
        </g>
      ))}
      {/* Termometer-mål i midten */}
      <g transform="translate(110, 32)">
        <rect x="-4" y="-14" width="8" height="24" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        <circle cy="12" r="5" fill="#c2552f" stroke={INK} strokeWidth="1.4" />
      </g>
    </CelFrame>
  );
}

/** 77. Salt fra vann — krystaller igjen når vannet fordamper. */
export function CelSaltFraVann() {
  return (
    <CelFrame>
      <GroundShadow rx={46} cx={110} cy={136} />
      <g transform="translate(110, 30)">
        <CelShadedSun r={12} />
      </g>
      {/* Glass med saltvann, nærmest tomt */}
      <g transform="translate(110, 70)">
        <IsometricGlass rimRx={24} rimRy={8} h={62} liquid={{ color: '#cfe3ea', level: 0.3 }} />
      </g>
      {/* Saltkrystaller på kanten og bunnen */}
      <g stroke={INK} strokeWidth="1" fill="#fffdf8">
        <path className="cel-anim cel-tint" d="M 96 126 l 4 -3 l 4 3 l -2 4 l -5 0 Z" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 112 128 l 4 -2 l 3 3 l -3 3 l -4 -1 Z" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 126 126 l 3 -3 l 4 2 l -1 4 l -5 1 Z" />
        <path d="M 88 82 l 3 -2 l 3 2 l -1 3 l -4 0 Z" opacity="0.8" />
        <path d="M 130 80 l 3 -2 l 3 2 l -1 3 l -4 0 Z" opacity="0.8" />
      </g>
      {/* Damp oppover — vannet fordamper */}
      <g stroke="#bcd9e6" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path className="cel-anim cel-tint" d="M 98 64 q 4 -8 0 -14" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 116 66 q 4 -8 0 -14" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 130 64 q 4 -8 0 -14" />
      </g>
    </CelFrame>
  );
}

/** 78. Elektromagnet — tråd rundt søm + batteri. */
export function CelElektromagnet() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={134} />
      {/* Søm med tråd */}
      <g transform="translate(110, 92) rotate(-8)">
        {/* Tråd-viklinger */}
        <g fill="none" stroke="#c2552f" strokeWidth="2">
          <path d="M -30 -8 q 3 8 0 16 M -24 -8 q 3 8 0 16 M -18 -8 q 3 8 0 16 M -12 -8 q 3 8 0 16 M -6 -8 q 3 8 0 16 M 0 -8 q 3 8 0 16 M 6 -8 q 3 8 0 16 M 12 -8 q 3 8 0 16" />
        </g>
        {/* Søm */}
        <path d="M -34 0 L 24 0" stroke="#c9ced4" strokeWidth="5" strokeLinecap="round" />
        <path d="M 24 0 L 34 0" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M -34 -2 L 22 -2" stroke="#fff" strokeWidth="1.4" opacity="0.6" />
      </g>
      {/* Tråd til batteri */}
      <path d="M 82 84 q -16 -22 4 -32" stroke="#c2552f" strokeWidth="2" fill="none" />
      <path d="M 140 100 q 20 4 18 -18" stroke="#3b6ea5" strokeWidth="2" fill="none" />
      {/* Batteri */}
      <g transform="translate(102, 44)">
        <rect x="-16" y="-8" width="32" height="16" rx="3" fill="#4a6b52" stroke={INK} strokeWidth="1.8" />
        <path d="M 16 -4 h 5 v 8 h -5" fill="#c9ced4" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Paperclips som løftes av magneten */}
      <g stroke={INK} strokeWidth="1.6" fill="none" className="cel-anim cel-tint">
        <path d="M 76 116 q -3 8 2 11 q 5 3 6 -3" />
        <path d="M 88 120 q -3 8 2 11 q 5 3 6 -3" />
        <path d="M 100 118 q -2 8 3 10" />
      </g>
    </CelFrame>
  );
}

/** 79. Saltdeig — formbart minne. */
export function CelSaltdeig() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={134} />
      {/* Bolle med deig */}
      <g transform="translate(80, 100)">
        <IsometricBowl rimRx={34} rimRy={11} h={24} />
        <ellipse cy="-2" rx="20" ry="8" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" />
        <path d="M -12 -4 q 12 -8 24 0" stroke="#e8d9bd" strokeWidth="2" fill="none" />
      </g>
      {/* Deig-kule som formes */}
      <g transform="translate(150, 112)">
        <BuoyantBob variant={3}>
          <path d="M -14 4 q -4 -14 10 -18 q 16 -4 20 8 q 3 10 -8 14 q -16 4 -22 -4" fill="#f3ecd9" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M -6 -4 q 8 -5 16 1" stroke="#e8d9bd" strokeWidth="2" fill="none" />
        </BuoyantBob>
      </g>
      {/* Saltboks som drypper */}
      <g transform="translate(150, 52) rotate(18)">
        <rect x="-11" y="-13" width="22" height="20" rx="3" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" />
        <circle cy="-14" r="4" fill="#c9ced4" stroke={INK} strokeWidth="1.2" />
        <path d="M -2 -15 h 4" stroke={INK} strokeWidth="1" />
      </g>
      <g fill="#fffdf8" stroke={INK} strokeWidth="0.8">
        <circle className="cel-anim cel-drip" cx="152" cy="76" r="1.6" />
        <circle className="cel-anim cel-drip cel-drip--2" cx="158" cy="84" r="1.6" />
        <circle className="cel-anim cel-drip cel-drip--3" cx="148" cy="92" r="1.4" />
      </g>
      {/* Mel-sekk */}
      <g transform="translate(44, 118)">
        <path d="M -12 12 q -4 -20 6 -26 q 12 -4 16 6 q 2 12 -2 20 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -4 -10 h 8" stroke="#c2552f" strokeWidth="2" />
      </g>
    </CelFrame>
  );
}

/** 80. Stivelse påvist med jod — dråpe som skifter farge. */
export function CelStivelseOgJod() {
  return (
    <CelFrame>
      <GroundShadow rx={74} cx={110} cy={134} />
      {/* Brødskive */}
      <g transform="translate(52, 104)">
        <path d="M -18 14 L -18 -8 q 0 -10 10 -10 l 16 0 q 10 0 10 10 l 0 22 Z" fill="#e5c07b" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <circle className="cel-anim cel-tint" cx="0" cy="2" r="5" fill="#3b4a5a" opacity="0.8" />
      </g>
      {/* Potet */}
      <g transform="translate(110, 110)">
        <path d="M -16 -4 q -3 -12 9 -15 q 14 -3 20 5 q 5 8 -2 15 q -10 7 -20 2 q -6 -3 -7 -7 Z" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="0" cy="0" r="5" fill="#3b4a5a" opacity="0.8" />
      </g>
      {/* Papir — ingen fargeendring */}
      <g transform="translate(168, 106) rotate(6)">
        <rect x="-18" y="-16" width="36" height="34" rx="2" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
        <path d="M -12 -8 h 24 M -12 0 h 24 M -12 8 h 16" {...detail} opacity="0.4" />
        <text y="26" textAnchor="middle" fontSize="10" fill="#c9ced4" fontFamily="inherit">—</text>
      </g>
      {/* Dropper over hver */}
      {[52, 110, 168].map((x, i) => (
        <g key={i} transform={`translate(${x}, ${58 + (i % 2) * 4})`}>
          <path className="cel-anim cel-drip" d="M 0 -12 q 5 7 0 11 q -5 -4 0 -11" fill="#b9791f" stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
      {/* Jod-flaske i hjørnet */}
      <g transform="translate(26, 44)">
        <rect x="-7" y="-10" width="14" height="20" rx="3" fill="#b9791f" stroke={INK} strokeWidth="1.6" />
        <rect x="-3" y="-16" width="6" height="6" fill="#c9ced4" stroke={INK} strokeWidth="1.2" />
        <text y="4" textAnchor="middle" fontSize="7" fill="#fffdf8" fontFamily="inherit">I₂</text>
      </g>
    </CelFrame>
  );
}

/** 81. Barometer i glass — ballong over glasset. */
export function CelBarometerIGlass() {
  return (
    <CelFrame>
      <GroundShadow rx={48} cx={110} cy={136} />
      {/* Glass som speil */}
      <g transform="translate(110, 62)">
        <IsometricGlass rimRx={26} rimRy={8.5} h={70} />
      </g>
      {/* Ballongmembran over toppen */}
      <g transform="translate(110, 60)">
        <path className="cel-anim cel-inflate" style={{ transformOrigin: 'center bottom', transformBox: 'fill-box' }} d="M -26 0 q 26 -22 52 0" fill="#e8a0a0" opacity="0.75" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Tråd-spenne rundt kanten */}
      <ellipse cx="110" cy="62" rx="26" ry="8.5" fill="none" stroke={INK} strokeWidth="1.6" />
      {/* Pille som peker — viser opp/ned */}
      <g transform="translate(146, 56)">
        <path d="M 0 0 L 22 -4" stroke="#8a5a2b" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 22 -4 l 2 8" stroke="#8a5a2b" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Vær-sol og -sky som kontekst */}
      <g transform="translate(44, 36)">
        <CelShadedSun r={10} />
      </g>
      <g transform="translate(178, 34)">
        <CelShadedCloud scale={0.55} />
      </g>
    </CelFrame>
  );
}

/** 82. Termometer på flaske — væsken stiger i røret. */
export function CelTermometerPaFlaske() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={136} />
      {/* Flaske med farget vann */}
      <path d="M 102 34 L 118 34 L 118 56 q 16 8 16 30 l 0 36 q 0 8 -8 8 l -32 0 q -8 0 -8 -8 l 0 -36 q 0 -22 16 -30 Z" fill="#eaf3f6" opacity="0.7" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 96 78 L 124 78 L 124 122 q 0 8 -8 8 l -12 0 q -8 0 -8 -8 Z" fill="#c2552f" opacity="0.75" stroke={INK} strokeWidth="1.4" />
      {/* Sugerør inni */}
      <rect x="106" y="16" width="8" height="66" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
      {/* Væsken som stiger i røret */}
      <rect className="cel-anim cel-fill" x="108" y="30" width="4" height="50" fill="#c2552f" style={{ transformOrigin: 'bottom', transformBox: 'fill-box' }} />
      {/* Sol nede som varmer */}
      <g transform="translate(46, 118)">
        <CelShadedSun r={11} />
      </g>
      <g stroke="#e9c46a" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 64 110 q 6 -6 6 -12" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 74 116 q 6 -6 6 -12" />
      </g>
      {/* Målstreker på røret */}
      <path d="M 114 30 h 5 M 114 42 h 5 M 114 54 h 5" stroke={INK} strokeWidth="1.2" opacity="0.6" />
    </CelFrame>
  );
}

/** 83. Vindfane — hvilken vei blåser vinden? */
export function CelVindfane() {
  return (
    <CelFrame>
      <GroundShadow rx={34} cx={110} cy={136} />
      {/* Pælen */}
      <path d="M 110 52 L 110 134" stroke="#8a5a2b" strokeWidth="4" strokeLinecap="round" />
      {/* Fanen som snur */}
      <g transform="translate(110, 50)">
        <g className="cel-anim cel-swing" style={{ animationDuration: '4.5s' }}>
          <path d="M 0 -6 L 34 0 L 0 6 L 8 0 Z" fill="#c2552f" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M 0 -6 L -14 0 L 0 6" fill="#e9c46a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle r="2.6" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        </g>
      </g>
      {/* Vindstreker */}
      <CapillaryFlow>
        <path d="M 26 40 q 28 6 52 0" stroke="#bcd9e6" strokeWidth="2.6" fill="none" />
      </CapillaryFlow>
      <CapillaryFlow slow>
        <path d="M 40 74 q 24 -6 46 0" stroke="#bcd9e6" strokeWidth="2.2" fill="none" />
      </CapillaryFlow>
      <CapillaryFlow>
        <path d="M 156 96 q 20 4 38 0" stroke="#bcd9e6" strokeWidth="2.2" fill="none" />
      </CapillaryFlow>
      {/* N/S-pinner nede */}
      <path d="M 40 134 v -10 M 180 134 v -10" stroke={INK} strokeWidth="1.6" opacity="0.5" strokeLinecap="round" />
      <text x="40" y="120" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">N</text>
      <text x="180" y="120" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">S</text>
    </CelFrame>
  );
}

/** 84. Rim og frost — når vannet fryser på stedet. */
export function CelRimOgFrost() {
  return (
    <CelFrame>
      {/* Vindrute */}
      <rect x="34" y="24" width="152" height="96" rx="4" fill="#2c3a4d" stroke={INK} strokeWidth={INK_W} />
      <path d="M 110 24 L 110 120 M 34 72 L 186 72" stroke={INK} strokeWidth="3" />
      {/* Rim-crystallers på ruta */}
      <g stroke="#eaf3f6" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path className="cel-anim cel-tint" d="M 52 40 l 10 6 M 62 40 l -10 6 M 57 38 v 10" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 150 92 l 10 6 M 160 92 l -10 6 M 155 90 v 10" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 138 44 l 8 5 M 146 44 l -8 5" />
        <path className="cel-anim cel-tint" d="M 66 96 l 8 5 M 74 96 l -8 5" />
      </g>
      {/* Måne */}
      <g transform="translate(164, 44)">
        <path d="M 5 -10 A 12 12 0 1 0 5 10 A 9 9 0 1 1 5 -10 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Frost-grass nede */}
      <path d="M 30 132 q 40 -8 80 0 q 40 8 80 0 l 0 8 L 30 140 Z" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <g stroke="#bcd9e6" strokeWidth="1.6" strokeLinecap="round">
        <path d="M 60 130 v -8 M 70 132 v -10 M 150 130 v -9 M 162 132 v -8" />
      </g>
    </CelFrame>
  );
}

/** 85. Snøkrystaller — naturens mikrokunst. */
export function CelSnokristaller() {
  const arm = (
    <g stroke="#fffdf8" strokeWidth="2" strokeLinecap="round">
      <path d="M 0 0 V -22 M -5 -16 L 0 -21 L 5 -16 M -8 -9 L 0 -15 L 8 -9" />
    </g>
  );
  return (
    <CelFrame>
      {/* Mørkt papir */}
      <rect x="34" y="20" width="152" height="110" rx="6" fill="#2c3a4d" stroke={INK} strokeWidth={INK_W} />
      {/* Stjernefnugg med 6 armer */}
      <g transform="translate(110, 75)">
        <g className="cel-anim cel-spin" style={{ animationDuration: '14s' }}>
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <g key={i} transform={`rotate(${a})`}>{arm}</g>
          ))}
          <circle r="3.4" fill="#fffdf8" stroke={INK} strokeWidth="1" />
        </g>
      </g>
      {/* Lupen som forstørrer */}
      <g transform="translate(166, 106) rotate(-16)">
        <circle r="14" fill="#eaf3f6" opacity="0.35" stroke={INK} strokeWidth="2.4" />
        <path d="M 10 10 L 22 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M -7 -7 A 10 10 0 0 1 -1 -11" stroke="#fff" strokeWidth="2" opacity="0.7" fill="none" strokeLinecap="round" />
      </g>
      {/* Små fnugg i bakgrunnen */}
      <g fill="#fffdf8" opacity="0.6">
        <circle className="cel-anim cel-twinkle" cx="58" cy="42" r="1.6" />
        <circle className="cel-anim cel-twinkle cel-twinkle--2" cx="76" cy="108" r="1.4" />
        <circle className="cel-anim cel-twinkle cel-twinkle--3" cx="150" cy="44" r="1.5" />
      </g>
    </CelFrame>
  );
}

/** 86. Dagslysmåling — lengre eller kortere dager? */
export function CelDagslysMaaling() {
  return (
    <CelFrame>
      {/* Himmelfelt: morgen til kveld */}
      <rect x="20" y="24" width="180" height="86" rx="10" fill="#bcd9e6" stroke={INK} strokeWidth={INK_W} />
      {/* Solbue som følger dagen */}
      <path d="M 34 104 A 76 62 0 0 1 186 104" fill="none" stroke="#fffdf8" strokeWidth="2" strokeDasharray="4 5" opacity="0.8" />
      {/* Sola som vandler langs buen */}
      <g transform="translate(110, 46)">
        <g className="cel-anim cel-swing" style={{ transformOrigin: '0px 58px', animationDuration: '8s' }}>
          <g transform="translate(0, -12)">
            <CelShadedSun r={11} />
          </g>
        </g>
      </g>
      {/* Bakke med pinne-solur */}
      <path d="M 20 122 q 90 -12 180 0 l 0 12 L 20 134 Z" fill="#5f8266" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M 110 122 L 110 96" stroke="#8a5a2b" strokeWidth="3" strokeLinecap="round" />
      {/* Skyggen som skifter */}
      <path className="cel-anim cel-tint" d="M 110 120 L 74 126 M 110 120 L 148 126" stroke={INK} strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
    </CelFrame>
  );
}

/** 87. Vannets temperatur gjennom døgnet — morgen/middag/kveld. */
export function CelVannTempITid() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={70} cy={136} />
      {/* Bolle med vann */}
      <g transform="translate(70, 100)">
        <IsometricBowl rimRx={36} rimRy={12} h={26} liquid={{ color: '#9ec7d8', level: 0.7 }} />
      </g>
      {/* Termometer i bollen */}
      <g transform="translate(70, 56)">
        <rect x="-4" y="-26" width="8" height="46" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        <circle cy="22" r="5" fill="#c2552f" stroke={INK} strokeWidth="1.4" />
        <rect className="cel-anim cel-fill" x="-1.6" y="-18" width="3.2" height="40" fill="#c2552f" style={{ transformOrigin: 'bottom', transformBox: 'fill-box' }} />
      </g>
      {/* Diagram: dags-temp-kurve */}
      <g transform="translate(150, 40)">
        <rect x="-2" y="-2" width="60" height="72" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
        <path d="M 4 56 q 12 -6 20 -26 q 8 -18 16 -14 q 8 4 14 34" fill="none" stroke="#c2552f" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 4 56 h 52 M 4 56 v -58" stroke={INK} strokeWidth="1.2" opacity="0.5" />
        {/* Morgen/middag/kveld-merker */}
        <circle cx="8" cy="52" r="2" fill="#e9c46a" stroke={INK} strokeWidth="0.8" />
        <circle cx="32" cy="26" r="2" fill="#e9c46a" stroke={INK} strokeWidth="0.8" />
        <circle cx="52" cy="52" r="2" fill="#7c6bb0" stroke={INK} strokeWidth="0.8" />
      </g>
      {/* Sol og måne som døgnet */}
      <g transform="translate(36, 34)">
        <CelShadedSun r={9} />
      </g>
      <g transform="translate(196, 32)">
        <path d="M 4 -9 A 11 11 0 1 0 4 9 A 8 8 0 1 1 4 -9 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" />
      </g>
    </CelFrame>
  );
}

/** 88. Sky i et glass — lag din egen sky. */
export function CelSkyIEtGlass() {
  return (
    <CelFrame>
      <GroundShadow rx={48} cx={110} cy={136} />
      {/* Varmt vann nede */}
      <g transform="translate(110, 70)">
        <IsometricGlass rimRx={27} rimRy={9} h={62} liquid={{ color: '#9ec7d8', level: 0.55 }} />
      </g>
      {/* Isbiter på toppen */}
      <g fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
        <path className="cel-anim cel-bob" d="M 92 66 l 10 -4 l 7 6 l -4 8 l -11 -2 Z" />
        <path className="cel-anim cel-bob cel-bob--2" d="M 118 62 l 11 -3 l 4 8 l -6 7 l -10 -4 Z" />
      </g>
      {/* Lokk på toppen */}
      <ellipse cx="110" cy="58" rx="30" ry="9" fill="#c9ced4" stroke={INK} strokeWidth="1.8" />
      <path d="M 80 58 q 30 10 60 0" stroke={INK} strokeWidth="1.2" fill="none" opacity="0.5" />
      {/* Skyen som dannes inni */}
      <g transform="translate(110, 92)">
        <g className="cel-anim cel-tint" style={{ animationDuration: '6s' }}>
          <ellipse rx="18" ry="7" fill="#fffdf8" opacity="0.9" />
          <ellipse cx="-8" cy="3" rx="10" ry="5" fill="#f3ecd9" opacity="0.8" />
        </g>
      </g>
      {/* Damp fra det varme */}
      <g stroke="#bcd9e6" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7">
        <path className="cel-anim cel-tint" d="M 96 52 q 3 -5 0 -9" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 124 52 q 3 -5 0 -9" />
      </g>
    </CelFrame>
  );
}

export const CEL_BATCH6: Record<string, () => ReactElement> = {
  'elektrolyse': CelElektrolyse,
  'trad-bru': CelTradBrua,
  'sprekk-flaske': CelSprekkFlaske,
  'termose-test': CelTermoseTest,
  'salt-fra-vann': CelSaltFraVann,
  'elektromagnet': CelElektromagnet,
  'saltdeig': CelSaltdeig,
  'stivelse-og-jod': CelStivelseOgJod,
  'barometer-i-glass': CelBarometerIGlass,
  'termometer-pa-flaske': CelTermometerPaFlaske,
  'vindfane': CelVindfane,
  'rim-og-frost': CelRimOgFrost,
  'snokristaller': CelSnokristaller,
  'dagslys-maling': CelDagslysMaaling,
  'vann-temp-i-tid': CelVannTempITid,
  'sky-i-et-glass': CelSkyIEtGlass,
};