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
import { CelShadedSparkle } from '../kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
  ElasticInflate,
  EffervescentBubbles,
  PendulumSwing,
  SparkleTwinkle,
} from '../kit/Motion';

/**
 * Cel-batch 3: forsøk 27–40. Ballonger, luft, maskiner og simple
 *mekanismer — alt i kit-språket (viewBox 0 0 220 150, blenk #362B23).
 */

const detail = { stroke: INK, strokeWidth: 1, opacity: 0.7, fill: 'none' } as const;

function CelFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 220 150" className="cel-scene h-full w-full" role="presentation" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

/** 27. Gigantiske bobleballonger — kjempeboble med regnbue-glans. */
export function CelGigantBobler() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={136} />
      <g transform="translate(110, 108)">
        <IsometricBowl rimRx={42} rimRy={13} h={28} liquid={{ color: '#bcd9e6', level: 0.6 }} />
      </g>
      {/* Kjempeboble som sviver */}
      <g transform="translate(126, 62)">
        <BuoyantBob>
          <circle r="30" fill="#eaf3f6" opacity="0.75" stroke={INK} strokeWidth="1.8" />
          <path d="M -20 -18 A 27 27 0 0 1 4 -28" stroke="#fff" strokeWidth="4" opacity="0.8" fill="none" strokeLinecap="round" />
          <path d="M -26 8 A 28 28 0 0 0 -10 24" stroke="#c9a3d0" strokeWidth="3" opacity="0.6" fill="none" strokeLinecap="round" />
          <path d="M 18 18 A 26 26 0 0 0 27 2" stroke="#a0bcd8" strokeWidth="3" opacity="0.6" fill="none" strokeLinecap="round" />
        </BuoyantBob>
      </g>
      {/* Små bobler i lufta */}
      <g fill="#eaf3f6" stroke={INK} strokeWidth="1.2" opacity="0.85">
        <circle className="cel-anim cel-rise cel-rise--2" cx="70" cy="96" r="7" />
        <circle className="cel-anim cel-rise cel-rise--3" cx="176" cy="102" r="5" />
        <circle className="cel-anim cel-rise cel-rise--4" cx="52" cy="112" r="4" />
      </g>
      {/* Boblepipen */}
      <g transform="translate(172, 34) rotate(30)">
        <line x1="0" y1="0" x2="0" y2="26" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="0" cy="-4" r="7" fill="none" stroke="#c2552f" strokeWidth="2.4" />
      </g>
    </CelFrame>
  );
}

/** 28. Sukrystaller på snor — krystaller som vokser på tråden. */
export function CelSukrystallerPaSnor() {
  return (
    <CelFrame>
      <GroundShadow rx={48} cx={106} cy={136} />
      <g transform="translate(104, 72)">
        <IsometricJar rimRx={25} h={60} liquid={{ color: '#f0e2c8', level: 0.65 }} />
      </g>
      {/* Blyant på tvers og snor ned i vannet */}
      <g transform="translate(104, 66) rotate(4)">
        <rect x="-30" y="-2.4" width="60" height="4.8" rx="1.5" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
        <path d="M 30 -2.4 L 37 0 L 30 2.4 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      </g>
      <path d="M 106 68 q 1 22 0 42" stroke="#8a5a2b" strokeWidth="1.6" fill="none" />
      {/* Krystaller på snoren — facetterte klaser */}
      <g stroke={INK} strokeWidth="1.2" strokeLinejoin="round" fill="#fffdf8">
        <path className="cel-anim cel-tint" d="M 100 84 l 5 -3 l 4 4 l -3 5 l -5 -1 Z" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 108 98 l 5 -2 l 3 4 l -4 4 l -5 -2 Z" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 99 110 l 5 -3 l 4 3 l -2 5 l -6 -1 Z" />
      </g>
      <g transform="translate(122, 84)">
        <SparkleTwinkle>
          <CelShadedSparkle r={3.5} />
        </SparkleTwinkle>
      </g>
      <g transform="translate(88, 100)">
        <SparkleTwinkle variant={2}>
          <CelShadedSparkle r={3} fill="#f0e2c8" />
        </SparkleTwinkle>
      </g>
    </CelFrame>
  );
}

/** 29. Iskrem i pose — posen ristes inne i is og salt. */
export function CelIscremePosse() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={134} />
      {/* Spenn med is og salt */}
      <path d="M 66 76 L 154 76 L 146 130 L 74 130 Z" fill="#bcd9e6" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 146 76 L 154 76 L 146 130 L 140 130 Z" fill="#9ec7d8" opacity="0.7" />
      {/* Isbiter */}
      <g fill="#eaf3f6" stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
        <path d="M 76 88 l 12 -6 l 8 8 l -6 10 l -12 -2 Z" />
        <path d="M 128 92 l 14 -4 l 4 10 l -8 8 l -10 -4 Z" />
        <path d="M 100 112 l 12 -4 l 6 8 l -8 8 l -10 -4 Z" />
      </g>
      {/* Indyrise posen som ristes */}
      <g transform="translate(110, 96)">
        <g className="cel-anim cel-shake">
          <path d="M -14 -18 q 14 -6 28 0 l -3 30 q -11 6 -22 0 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M -14 -18 l -6 -6 M 14 -18 l 6 -6" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          {/* Creme inni */}
          <path d="M -9 2 q 9 -6 18 0 l -1.5 8 q -8 4 -15 0 Z" fill="#f6e9c8" stroke={INK} strokeWidth="1.2" opacity="0.9" />
        </g>
      </g>
      {/* Riste-linjer */}
      <g stroke="#3b6ea5" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path d="M 82 70 q -4 -4 -4 -10" fill="none" />
        <path d="M 138 70 q 4 -4 4 -10" fill="none" />
      </g>
      <g transform="translate(176, 52)">
        <SparkleTwinkle variant={3}>
          <CelShadedSparkle r={4} fill="#bcd9e6" />
        </SparkleTwinkle>
      </g>
    </CelFrame>
  );
}

/** 30. Ballongrakett på snor — rakett-fart langs tråden. */
export function CelBallongrakett() {
  return (
    <CelFrame>
      {/* Snor mellom stolper */}
      <path d="M 20 96 L 200 96" stroke="#8a5a2b" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 22 96 L 22 128 M 198 96 L 198 128" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <GroundShadow rx={30} cx={64} cy={130} />
      {/* Rakett: ballong på sugrør */}
      <g transform="translate(58, 88)">
        <g className="cel-anim cel-launch">
          {/* Fartslinjer */}
          <path d="M -28 -2 h -10 M -26 4 h -8" stroke="#c9ced4" strokeWidth="2" strokeLinecap="round" />
          <rect x="-22" y="-3" width="30" height="6" rx="3" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
          <ellipse cx="16" rx="13" ry="9" fill="#c2552f" stroke={INK} strokeWidth="1.8" />
          <path d="M 28 -4 l 7 4 l -7 4 Z" fill="#9a3f20" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M 10 -5 A 10 7 0 0 1 18 -7.5" stroke="#fff" strokeWidth="2" opacity="0.55" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* Pust i ballongen */}
      <g transform="translate(160, 52)">
        <path d="M 0 0 q 8 -4 14 0 q 6 4 12 0" stroke="#c9ced4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    </CelFrame>
  );
}

/** 31. Papirfly-konkurranse — tre fly med baner i luften. */
export function CelPapirfly() {
  return (
    <CelFrame>
      <GroundShadow rx={40} cx={54} cy={130} />
      {/* Startline nede til venstre */}
      <path d="M 30 126 q 24 -4 48 0" stroke={INK} strokeWidth="1.4" opacity="0.3" fill="none" />
      {/* baner som tegner seg */}
      <g fill="none" stroke="#c9ced4" strokeWidth="1.8" strokeLinecap="round">
        <path className="cel-anim cel-draw" d="M 44 110 q 40 -52 96 -58 q 34 -4 56 10" />
        <path className="cel-anim cel-draw cel-draw--2" d="M 44 114 q 46 -30 96 -30 q 36 0 58 16" />
        <path className="cel-anim cel-draw cel-draw--3" d="M 44 118 q 30 -14 66 -8" />
      </g>
      {/* Tre papirfly */}
      {[
        { x: 168, y: 56, s: 1, v: 1 },
        { x: 158, y: 92, s: 0.85, v: 2 },
        { x: 104, y: 104, s: 0.7, v: 3 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
          <BuoyantBob variant={p.v as 1 | 2 | 3}>
            <path d="M -16 2 L 16 -4 L 2 4 L 6 12 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M 16 -4 L 2 4 L 6 12" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.6" />
          </BuoyantBob>
        </g>
      ))}
    </CelFrame>
  );
}

/** 32. Fallskjerm — pose og leketøy som lander sakte. */
export function CelFallskjerm() {
  return (
    <CelFrame>
      <GroundShadow rx={40} cx={110} cy={136} />
      <g transform="translate(110, 34)">
        <g className="cel-anim cel-descend">
          {/* Posene som fallskjerm */}
          <ElasticInflate>
            <path d="M -30 16 q 0 -26 30 -26 q 30 0 30 26 q -15 8 -30 8 q -15 0 -30 -8 Z" fill="#e9c46a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
            <path d="M -18 20 q 2 -22 6 -28 M 18 20 q -2 -22 -6 -28" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.5" />
            <path d="M 0 22 q 0 -30 0 -32" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.5" />
          </ElasticInflate>
          {/* Linesamn */}
          <path d="M -24 22 L -6 48 M 24 22 L 6 48 M 0 24 L 0 48" stroke={INK} strokeWidth="1.2" fill="none" />
          {/* Leketøyet */}
          <g transform="translate(0, 56)">
            <circle r="9" fill="#3b6ea5" stroke={INK} strokeWidth="1.8" />
            <path d="M -5 -4 A 7 7 0 0 1 0 -7" stroke="#fff" strokeWidth="2" opacity="0.6" fill="none" strokeLinecap="round" />
          </g>
        </g>
      </g>
      {/* Luft-motstand nedover */}
      <g stroke="#bcd9e6" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 92 96 q 4 6 0 12" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 110 100 q 4 6 0 12" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 128 96 q 4 6 0 12" />
      </g>
    </CelFrame>
  );
}

/** 33. Spaghettitornet — tårn av spaghettimi og marshmallows. */
export function CelSpaghettitorn() {
  return (
    <CelFrame>
      <GroundShadow rx={50} cx={110} cy={134} />
      {/* Tårnet som vipper svakt */}
      <g transform="translate(110, 132)">
        <g className="cel-anim cel-wobble">
          {/* Stender av spaghetti */}
          <g stroke="#e9c46a" strokeWidth="3.4" strokeLinecap="round">
            <path d="M -22 0 L -14 -84" />
            <path d="M 22 0 L 14 -84" />
            <path d="M -8 0 L -5 -88" />
            <path d="M 8 0 L 5 -88" />
          </g>
          {/* Marshmallows i leddene */}
          <g fill="#fffdf8" stroke={INK} strokeWidth="1.6">
            <rect x="-20" y="-92" width="12" height="10" rx="4" />
            <rect x="8" y="-92" width="12" height="10" rx="4" />
            <rect x="-9" y="-98" width="12" height="10" rx="4" />
            <rect x="-3" y="-106" width="10" height="9" rx="4" fill="#e8a0a0" />
          </g>
          {/* Tverrbånd */}
          <path d="M -18 -30 h 36 M -15 -60 h 30" stroke="#d9b45f" strokeWidth="2.4" />
        </g>
      </g>
      {/* Fallne stenger */}
      <path d="M 160 130 q 10 -6 18 -2" stroke="#e9c46a" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <rect x="42" y="122" width="11" height="9" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
    </CelFrame>
  );
}

/** 34. Papirbroen som kan bære — ark mellom bøker + lodd. */
export function CelPapirBro() {
  return (
    <CelFrame>
      <GroundShadow rx={72} cx={110} cy={134} />
      {/* Bøker som brofestet */}
      <g>
        <rect x="30" y="96" width="34" height="14" rx="2" fill="#c2552f" stroke={INK} strokeWidth="1.8" />
        <rect x="32" y="110" width="34" height="14" rx="2" fill="#3b6ea5" stroke={INK} strokeWidth="1.8" />
        <rect x="156" y="96" width="34" height="14" rx="2" fill="#4a6b52" stroke={INK} strokeWidth="1.8" />
        <rect x="154" y="110" width="34" height="14" rx="2" fill="#b9791f" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Papirbroen */}
      <path d="M 47 96 q 63 -34 126 0" fill="none" stroke="#fffdf8" strokeWidth="5" />
      <path d="M 47 96 q 63 -34 126 0" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.5" />
      {/* Lodd som stables på broen */}
      <g stroke={INK} strokeWidth="1.4">
        <circle className="cel-anim cel-drip" cx="110" cy="70" r="5" fill="#9aa0a6" />
        <circle cx="104" cy="80" r="5" fill="#c9ced4" />
        <circle cx="116" cy="80" r="5" fill="#c9ced4" />
        <circle cx="110" cy="90" r="0" fill="none" />
      </g>
      {/* Mål-beger ved siden */}
      <g transform="translate(196, 116)">
        <rect x="-8" y="-16" width="16" height="30" rx="2" fill="#e8d9bd" stroke={INK} strokeWidth="1.6" />
        <path d="M -8 -6 h 6 M -8 2 h 6" {...detail} />
      </g>
    </CelFrame>
  );
}

/** 35. Telefon av kopper og snor — snoren summer. */
export function CelKoppTelefon() {
  return (
    <CelFrame>
      <GroundShadow rx={84} cx={110} cy={132} />
      {/* Kop 1 */}
      <g transform="translate(52, 96)">
        <path d="M -16 -18 L -13 18 A 13 4.5 0 0 0 13 18 L 16 -18" fill="#c2552f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <ellipse rx="16" ry="5.5" fill="#e8a0a0" stroke={INK} strokeWidth={INK_W} />
        <path d="M -11 -10 L -10 10" stroke="#fff" strokeWidth="2.4" opacity="0.5" strokeLinecap="round" />
      </g>
      {/* Kop 2 */}
      <g transform="translate(168, 96)">
        <path d="M -16 -18 L -13 18 A 13 4.5 0 0 0 13 18 L 16 -18" fill="#3b6ea5" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <ellipse rx="16" ry="5.5" fill="#a0bcd8" stroke={INK} strokeWidth={INK_W} />
        <path d="M -11 -10 L -10 10" stroke="#fff" strokeWidth="2.4" opacity="0.5" strokeLinecap="round" />
      </g>
      {/* Spent snor som vibrerer */}
      <g className="cel-anim cel-vibrate">
        <path d="M 52 84 Q 110 78 168 84" stroke="#8a5a2b" strokeWidth="2" fill="none" />
      </g>
      {/* Lydbølger */}
      <g stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.5">
        <path className="cel-anim cel-tint" d="M 70 66 q 6 -6 12 0" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 138 66 q 6 -6 12 0" />
      </g>
    </CelFrame>
  );
}

/** 36. Kompass av nål og blad — nålen swingor seg mot nord. */
export function CelKompassIVann() {
  return (
    <CelFrame>
      {/* Vannflate */}
      <ellipse cx="110" cy="104" rx="86" ry="26" fill="#9ec7d8" stroke={INK} strokeWidth={INK_W} />
      <ellipse cx="110" cy="104" rx="70" ry="19" fill="none" stroke="#eaf3f6" strokeWidth="2" opacity="0.6" />
      {/* Bladet som floter */}
      <g transform="translate(110, 100)">
        <BuoyantBob variant={3}>
          <path d="M -34 0 q 10 -14 34 -12 q 24 -2 34 12 q -10 10 -34 10 q -24 0 -34 -10 Z" fill="#5f8266" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M -28 0 h 56" stroke="#4a6b52" strokeWidth="1.6" />
          {/* Magnetisert nål som peker seg inn */}
          <g className="cel-anim cel-swing" style={{ transformOrigin: '0px 0px', animationDuration: '6s' }}>
            <path d="M -16 2 L 16 -2" stroke="#7d838a" strokeWidth="3" strokeLinecap="round" />
            <path d="M 16 -2 L 22 -3.4 L 15 1.4 Z" fill={INK} />
            <circle cx="-16" cy="2" r="2" fill="#c2552f" stroke={INK} strokeWidth="1" />
          </g>
        </BuoyantBob>
      </g>
      {/* Nord-pil */}
      <g transform="translate(196, 40)">
        <path d="M 0 12 L 0 -8 M -5 -2 L 0 -8 L 5 -2" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="0" y="24" textAnchor="middle" fontSize="10" fill={INK} fontFamily="inherit">N</text>
      </g>
      {/* Magnetskrue nede til venstre */}
      <g transform="translate(38, 118)">
        <rect x="-9" y="-5" width="18" height="10" rx="3" fill="#c2552f" stroke={INK} strokeWidth="1.6" />
        <path d="M -4 -5 v 10 M 1 -5 v 10" stroke="#fffdf8" strokeWidth="1.6" />
      </g>
    </CelFrame>
  );
}

/** 37. Magnetjakt — hestesko-magnet som løfter papirclips. */
export function CelMagnetJakt() {
  return (
    <CelFrame>
      <GroundShadow rx={60} cx={110} cy={132} />
      {/* Magnet i hestesko */}
      <g transform="translate(110, 62)">
        <path d="M -20 26 L -20 4 A 20 20 0 0 1 20 4 L 20 26" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M -20 26 L -20 4 A 20 20 0 0 1 20 4 L 20 26" fill="none" stroke="#c2552f" strokeWidth="9.5" strokeLinecap="round" />
        {/* Pol-spisser */}
        <path d="M -20 20 v 8 M 20 20 v 8" stroke="#c9ced4" strokeWidth="9.5" strokeLinecap="butt" />
        <path d="M -13 -6 A 14 14 0 0 1 -2 -13" stroke="#fff" strokeWidth="2.4" opacity="0.55" fill="none" strokeLinecap="round" />
      </g>
      {/* Magnetfelt som vandrer */}
      <CapillaryFlow slow>
        <path d="M 84 92 q 26 18 52 0" stroke="#c9ced4" strokeWidth="2" fill="none" />
      </CapillaryFlow>
      {/* Clips som sitter fast + én som ikke kleber */}
      <g stroke={INK} strokeWidth="1.6" fill="none">
        <path d="M 88 96 q -2 8 2 12 q 4 4 6 -2" />
        <path d="M 96 100 q -2 8 2 12 q 4 4 6 -2" />
        <path d="M 128 98 q 2 8 -2 12 q -4 4 -6 -2" />
      </g>
      {/* Mynt som ikke kleber */}
      <g transform="translate(166, 116)">
        <ellipse rx="10" ry="4" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
        <path d="M -4 -0.5 h 8" {...detail} />
      </g>
      {/* X over mynten */}
      <path d="M 160 104 l 12 8 M 172 104 l -12 8" stroke="#c2552f" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </CelFrame>
  );
}

/** 38. Vindmolle av papir — molla snurrer i vinden. */
export function CelVindmolle() {
  return (
    <CelFrame>
      <GroundShadow rx={36} cx={110} cy={134} />
      {/* Pælen */}
      <path d="M 110 60 L 110 132" stroke="#8a5a2b" strokeWidth="3.4" strokeLinecap="round" />
      {/* Molla som snurrer */}
      <g transform="translate(110, 58)">
        <g className="cel-anim cel-spin">
          {[0, 90, 180, 270].map((a, i) => (
            <path
              key={i}
              d="M 0 0 L 4 -22 Q 14 -18 16 -8 Z"
              transform={`rotate(${a})`}
              fill={['#c2552f', '#e9c46a', '#3b6ea5', '#4a6b52'][i]}
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          ))}
          <circle r="3" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        </g>
      </g>
      {/* Vindstreker */}
      <CapillaryFlow>
        <path d="M 24 44 q 30 6 56 -2" stroke="#bcd9e6" strokeWidth="2.6" fill="none" />
      </CapillaryFlow>
      <CapillaryFlow slow>
        <path d="M 150 30 q 26 4 46 -4" stroke="#bcd9e6" strokeWidth="2.2" fill="none" />
      </CapillaryFlow>
      <CapillaryFlow>
        <path d="M 30 96 q 20 -4 38 0" stroke="#bcd9e6" strokeWidth="2.2" fill="none" />
      </CapillaryFlow>
    </CelFrame>
  );
}

/** 39. Kula og rullebratten — kuler nedover på ulike underlag. */
export function CelKulePaRullebratt() {
  return (
    <CelFrame>
      <GroundShadow rx={70} cx={110} cy={138} />
      {/* Skråplan med to baner: glatt og ru */}
      <path d="M 30 52 L 190 118 L 190 132 L 30 66 Z" fill="#e8d9bd" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 34 58 L 186 120" stroke="#fffdf8" strokeWidth="8" strokeLinecap="round" />
      <path d="M 34 74 L 186 132" stroke="#a9763f" strokeWidth="8" strokeLinecap="round" strokeDasharray="3 4" />
      {/* Kuler som ruller */}
      <g transform="translate(40, 46)">
        <g className="cel-anim cel-roll">
          <circle r="7" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" />
          <path d="M -3 -3 q 3 -2 6 0" stroke="#fff" strokeWidth="1.6" opacity="0.7" fill="none" />
        </g>
      </g>
      <g transform="translate(40, 62)">
        <g className="cel-anim cel-roll cel-roll--slow">
          <circle r="7" fill="#c2552f" stroke={INK} strokeWidth="1.6" />
          <path d="M -3 -3 q 3 -2 6 0" stroke="#fff" strokeWidth="1.6" opacity="0.7" fill="none" />
        </g>
      </g>
      {/* Mål-streker nede */}
      <path d="M 178 122 v 12 M 186 124 v 10" stroke={INK} strokeWidth="1.6" opacity="0.6" strokeLinecap="round" />
    </CelFrame>
  );
}

/** 40. Tyngdepunkt-fugl — fugl som balanserer på nebbet. */
export function CelTyngdepunktFugl() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={132} />
      {/* Finger/desk som nebb-feste */}
      <path d="M 102 132 L 118 132 L 114 96 L 106 96 Z" fill="#e8b98a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Fugl som vipper rundt nebbet */}
      <g transform="translate(110, 92)">
        <g className="cel-anim cel-wobble" style={{ animationDuration: '4s' }}>
          {/* kropp */}
          <path d="M -30 -4 q 6 -12 24 -12 q 20 0 26 8 q 12 2 14 8 q -4 6 -14 4 q -8 8 -26 8 q -20 0 -24 -16 Z" fill="#c89b6a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* hale */}
          <path d="M -30 -4 L -44 -12 L -40 -2 Z" fill="#a9763f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          {/* nebb */}
          <path d="M 24 -6 L 36 -2 L 24 0 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          {/* øye og vinge */}
          <circle cx="18" cy="-8" r="1.8" fill={INK} />
          <path d="M -8 -6 q 10 -6 18 0 q -8 6 -18 0" fill="#a9763f" stroke={INK} strokeWidth="1.4" />
          <path d="M -20 -10 q 8 -4 16 -2" stroke="#fff" strokeWidth="2" opacity="0.4" fill="none" strokeLinecap="round" />
          {/* tyngdepunkt-markør */}
          <circle cx="2" cy="6" r="2.6" fill="#c2552f" stroke={INK} strokeWidth="1" />
        </g>
      </g>
    </CelFrame>
  );
}

export const CEL_BATCH3: Record<string, () => ReactElement> = {
  'gigant-bobleballonger': CelGigantBobler,
  'sukrystaller-pa-snor': CelSukrystallerPaSnor,
  'iscreme-i-posse': CelIscremePosse,
  'ballongrakett': CelBallongrakett,
  'papirfly-konkurranse': CelPapirfly,
  'fallskjerm': CelFallskjerm,
  'spaghettitorn': CelSpaghettitorn,
  'papirbro': CelPapirBro,
  'kopp-telefon': CelKoppTelefon,
  'kompass-i-vann': CelKompassIVann,
  'magnet-jakt': CelMagnetJakt,
  'vindmolle': CelVindmolle,
  'kule-pa-rullebratt': CelKulePaRullebratt,
  'tyngdepunkt-fugl': CelTyngdepunktFugl,
};