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
import { CelShadedCloud, CelShadedSparkle, CelShadedSun } from '../kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
  SparkleTwinkle,
  SwirlVortex,
} from '../kit/Motion';

/**
 * Cel-batch 4: forsøk 41–54. Vær, natur, lyd og enkle maskiner —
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

/** 41. Vannsyklus i en pose — dråper, sky og elv i miniatyr. */
export function CelVannsyklusPose() {
  return (
    <CelFrame>
      <GroundShadow rx={50} cx={110} cy={136} />
      <g transform="translate(40, 34)">
        <CelShadedSun r={12} />
      </g>
      {/* Posen */}
      <path d="M 74 30 L 168 30 L 160 128 L 82 128 Z" fill="#eaf3f6" opacity="0.85" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 74 30 L 66 24 M 168 30 L 176 24" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Vann nede */}
      <path d="M 80 104 q 30 -6 40 0 q 20 6 42 -2 l -2 26 L 82 128 Z" fill="#3b6ea5" opacity="0.8" stroke={INK} strokeWidth="1.4" />
      {/* Damp oppover */}
      <g stroke="#bcd9e6" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path className="cel-anim cel-tint" d="M 96 96 q 4 -10 0 -18" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 120 98 q -4 -10 0 -18" />
      </g>
      {/* Mini-sky + regndråper */}
      <g transform="translate(124, 52)">
        <CelShadedCloud scale={0.62} />
      </g>
      <g fill="#3b6ea5">
        <circle className="cel-anim cel-drip" cx="116" cy="66" r="2.2" />
        <circle className="cel-anim cel-drip cel-drip--2" cx="126" cy="68" r="2.2" />
        <circle className="cel-anim cel-drip cel-drip--3" cx="135" cy="66" r="2" />
      </g>
      {/* Liten elv som renner nedover posen */}
      <CapillaryFlow slow>
        <path d="M 118 74 q -8 16 -2 30" stroke="#3b6ea5" strokeWidth="2.4" fill="none" opacity="0.7" />
      </CapillaryFlow>
    </CelFrame>
  );
}

/** 42. Dugg på glasset — duggdråper på utsiden av et kaldt glass. */
export function CelDuggPaGlasset() {
  return (
    <CelFrame>
      <GroundShadow rx={42} cx={110} cy={138} />
      <g transform="translate(110, 66)">
        <IsometricGlass rimRx={24} rimRy={8} h={70} liquid={{ color: '#bcd9e6', level: 0.8 }} />
      </g>
      {/* Duggdråper på glassets utside */}
      <g fill="#9ec7d8" stroke="#fff" strokeWidth="0.8">
        <circle className="cel-anim cel-tint" cx="96" cy="84" r="2.6" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="122" cy="96" r="2" />
        <circle className="cel-anim cel-tint cel-tint--3" cx="104" cy="112" r="2.4" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="128" cy="76" r="1.8" />
        <circle className="cel-anim cel-tint" cx="92" cy="100" r="1.6" />
      </g>
      {/* Varm luft-bølger rundt */}
      <g stroke="#e9c46a" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7">
        <path className="cel-anim cel-tint" d="M 60 70 q 4 -8 0 -14" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 160 84 q 4 -8 0 -14" />
      </g>
      {/* Sol som forklarer varmen */}
      <g transform="translate(184, 32)">
        <CelShadedSun r={10} />
      </g>
    </CelFrame>
  );
}

/** 43. Regnvannsmåler — beger som fanger regn, med målstreker. */
export function CelRegnvannsmaler() {
  return (
    <CelFrame>
      <GroundShadow rx={46} cx={110} cy={138} />
      {/* Regnskyer */}
      <g transform="translate(84, 30)">
        <CelShadedCloud scale={0.8} fill="#c9ced4" />
      </g>
      <g transform="translate(150, 24)">
        <CelShadedCloud scale={0.6} fill="#c9ced4" />
      </g>
      <g stroke="#3b6ea5" strokeWidth="2.6" strokeLinecap="round">
        <path className="cel-anim cel-drip" d="M 78 44 l 0 8" />
        <path className="cel-anim cel-drip cel-drip--2" d="M 92 46 l 0 8" />
        <path className="cel-anim cel-drip cel-drip--3" d="M 146 38 l 0 8" />
        <path className="cel-anim cel-drip cel-drip--2" d="M 158 40 l 0 8" />
      </g>
      {/* Begeret */}
      <g transform="translate(110, 70)">
        <IsometricBeaker rimRx={26} h={62} liquid={{ color: '#9ec7d8', level: 0.55 }} />
      </g>
      {/* Målstreker med ukedager-kryss */}
      <g stroke={INK} strokeWidth="1.4" opacity="0.6">
        <path d="M 128 92 h -8 M 128 106 h -8 M 128 120 h -8" />
      </g>
    </CelFrame>
  );
}

/** 44. Hvor langt er lynet? — lyn opptegnelse med telling. */
export function CelLynOgTorden() {
  return (
    <CelFrame>
      {/* Regnskyer */}
      <g transform="translate(70, 28)">
        <CelShadedCloud scale={0.9} fill="#9aa0a6" />
      </g>
      <g transform="translate(150, 24)">
        <CelShadedCloud scale={0.7} fill="#c9ced4" />
      </g>
      {/* Lynet */}
      <path className="cel-anim cel-tint" d="M 84 40 L 70 76 L 82 74 L 66 108 L 96 68 L 84 70 L 96 40 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Regn */}
      <g stroke="#3b6ea5" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path className="cel-anim cel-drip" d="M 130 44 l -3 8" />
        <path className="cel-anim cel-drip cel-drip--2" d="M 148 46 l -3 8" />
        <path className="cel-anim cel-drip cel-drip--3" d="M 164 44 l -3 8" />
      </g>
      {/* Bakke med barn som tellder */}
      <path d="M 20 132 q 45 -18 90 -6 q 45 12 90 -2 l 0 14 L 20 138 Z" fill="#5f8266" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Tellende figur */}
      <g transform="translate(150, 112)">
        <circle cx="0" cy="-10" r="5" fill="#e8b98a" stroke={INK} strokeWidth="1.6" />
        <path d="M 0 -5 L 0 8 M 0 -2 L -8 -8 M 0 -2 L 8 -10" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 0 8 L -6 18 M 0 8 L 6 18" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>
    </CelFrame>
  );
}

/** 45. Manens faser — måne i fremadskridende faser. */
export function CelManensFaser() {
  const phases = [
    { x: 40, fill: '#3b4a5a' },
    { x: 78, fill: '#8a95a5' },
    { x: 116, fill: '#c9ced4' },
    { x: 154, fill: '#f3ecd9' },
    { x: 192, fill: '#fffdf8' },
  ];
  return (
    <CelFrame>
      {/* Natt-himmel-felt */}
      <rect x="14" y="24" width="192" height="84" rx="12" fill="#2c3a4d" stroke={INK} strokeWidth={INK_W} />
      {phases.map((p, i) => (
        <g key={i} transform={`translate(${p.x}, 66)`}>
          <circle r="15" fill={p.fill} stroke={INK} strokeWidth="1.6" />
          {/* Skyggebue som former fasen */}
          {i > 0 && i < 4 && (
            <path
              d={`M 0 -15 A 15 15 0 0 ${i < 2 ? 1 : 0} 0 15 A ${6 + i * 3} 15 0 0 ${i < 2 ? 0 : 1} 0 -15 Z`}
              fill="#2c3a4d"
              opacity="0.9"
            />
          )}
          {i === 4 && <path d="M -8 -6 q 5 -3 10 0" stroke="#fff" strokeWidth="2" opacity="0.8" fill="none" strokeLinecap="round" />}
        </g>
      ))}
      {/* Stjerner */}
      <g fill="#fffdf8" opacity="0.8">
        <circle cx="60" cy="38" r="1.4" />
        <circle cx="136" cy="34" r="1.2" />
        <circle cx="176" cy="42" r="1.4" />
        <circle cx="98" cy="98" r="1.2" />
      </g>
      {/* Observatør nede */}
      <path d="M 30 138 q 30 -12 60 -4 q 40 10 100 -4 l 0 10 L 30 144 Z" fill="#3b4a5a" opacity="0.4" />
      <g transform="translate(110, 126)">
        <circle cx="0" cy="-8" r="4.4" fill="#e8b98a" stroke={INK} strokeWidth="1.4" />
        <path d="M 0 -4 L 0 6 M 0 -2 L 7 -12" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Kikkert-måne piler som følger fasene */}
      <CapillaryFlow slow>
        <path d="M 56 90 q 56 14 120 0" stroke="#e9c46a" strokeWidth="1.8" fill="none" opacity="0.6" />
      </CapillaryFlow>
    </CelFrame>
  );
}

/** 46. Lav og mose — stein og bart tre dekket av lav/mose. */
export function CelLavOgMose() {
  return (
    <CelFrame>
      <GroundShadow rx={66} cx={110} cy={132} />
      {/* Stein */}
      <path d="M 40 128 q -6 -34 26 -44 q 30 -10 52 4 q 26 16 20 40 Z" fill="#9aa0a6" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 118 88 q 26 16 20 40 l -22 0 q 4 -22 -6 -38 Z" fill="#7d838a" opacity="0.7" />
      {/* Lav-rosetter på steinen */}
      <g fill="#a8c0a0" stroke={INK} strokeWidth="1.2">
        <circle cx="70" cy="102" r="8" />
        <circle cx="88" cy="114" r="6" />
        <circle cx="62" cy="120" r="5" />
      </g>
      <g fill="none" stroke="#5f8266" strokeWidth="1.2">
        <circle cx="70" cy="102" r="4" />
        <circle cx="88" cy="114" r="3" />
      </g>
      {/* Mose på tregren */}
      <path d="M 130 128 q 30 -18 66 -12" stroke="#8a5a2b" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path className="cel-anim cel-tint" d="M 148 118 q 6 -8 14 -6 q -4 8 -14 6" fill="#7fb069" stroke={INK} strokeWidth="1.2" />
      <path d="M 166 114 q 6 -8 14 -6 q -4 8 -14 6" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
      {/* Forstørrelsesglass */}
      <g transform="translate(58, 56) rotate(-20)">
        <circle r="16" fill="#eaf3f6" opacity="0.6" stroke={INK} strokeWidth="2.4" />
        <path d="M 11 11 L 24 24" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M -8 -8 A 12 12 0 0 1 -1 -13" stroke="#fff" strokeWidth="2" opacity="0.7" fill="none" strokeLinecap="round" />
      </g>
    </CelFrame>
  );
}

/** 47. Soppage — sopp på vedstamme i skogen. */
export function CelSoppage() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={132} />
      {/* Vedstamme */}
      <path d="M 30 112 q 60 -16 160 -6 l 0 22 q -100 -8 -160 4 Z" fill="#8a5a2b" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <ellipse cx="190" cy="117" rx="7" ry="12" fill="#a9763f" stroke={INK} strokeWidth="1.6" />
      <path d="M 46 112 q 4 8 0 18 M 78 108 q 4 10 0 22" {...detail} opacity="0.4" />
      {/* Sopper: hatt + fot + skiver */}
      <g transform="translate(80, 104)">
        <path d="M -4 0 L -3 -12 q 3 -3 6 0 L 4 0 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" />
        <path d="M -16 -12 q 16 -16 32 0 q -16 6 -32 0" fill="#c2552f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="-6" cy="-15" r="2" fill="#fffdf8" />
        <circle cx="6" cy="-17" r="1.6" fill="#fffdf8" />
      </g>
      <g transform="translate(126, 106)">
        <path d="M -3 0 L -2.4 -10 q 2.4 -2.4 4.8 0 L 3 0 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" />
        <path d="M -12 -10 q 12 -12 24 0 q -12 5 -24 0" fill="#e9c46a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <g transform="translate(158, 108)">
        <path d="M -3 0 L -2 -8 q 2 -2 4 0 L 3 0 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.2" />
        <path d="M -9 -8 q 9 -9 18 0 q -9 4 -18 0" fill="#7c6bb0" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      </g>
      {/* Blader og staver */}
      <path d="M 56 128 q 8 -6 16 0 q -8 5 -16 0" fill="#b9791f" stroke={INK} strokeWidth="1.2" opacity="0.9" />
      <path d="M 176 126 q 8 -5 15 1 q -8 4 -15 -1" fill="#5f8266" stroke={INK} strokeWidth="1.2" opacity="0.9" />
    </CelFrame>
  );
}

/** 48. Fuglekikk — fuglefrø i kuppe og besøkende fugl. */
export function CelFuglekikk() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={134} />
      {/* Frøkuppe på pinne */}
      <path d="M 104 132 L 108 96" stroke="#8a5a2b" strokeWidth="3" strokeLinecap="round" />
      <path d="M 78 92 q 30 -18 60 0 q -8 14 -30 14 q -22 0 -30 -14 Z" fill="#e8d9bd" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Frø i kuppa */}
      <g fill="#6b4423" stroke={INK} strokeWidth="0.8">
        <circle cx="94" cy="92" r="2.4" />
        <circle cx="104" cy="96" r="2.4" />
        <circle cx="114" cy="92" r="2.4" />
        <circle cx="124" cy="95" r="2.2" />
        <circle cx="100" cy="88" r="2" />
      </g>
      {/* Fugl på kanten */}
      <g transform="translate(152, 74)">
        <BuoyantBob variant={2}>
          <path d="M -10 4 q 2 -10 12 -10 q 12 0 14 8 q 8 1 9 5 q -3 4 -9 3 q -5 6 -14 6 q -11 0 -12 -12 Z" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 21 3 L 30 5 L 21 8 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="14" cy="-1" r="1.6" fill={INK} />
          <path d="M -2 0 q 8 -4 14 0 q -6 5 -14 0" fill="#2c517a" stroke={INK} strokeWidth="1.2" />
        </BuoyantBob>
      </g>
      {/* Frø i nebbet */}
      <circle cx="184" cy="80" r="2.2" fill="#6b4423" stroke={INK} strokeWidth="0.8" />
      {/* Sol */}
      <g transform="translate(38, 36)">
        <CelShadedSun r={11} />
      </g>
    </CelFrame>
  );
}

/** 49. Myreplassen — myredunge med myrer i jobb. */
export function CelMyreplassen() {
  return (
    <CelFrame>
      {/* Jordtversnitt */}
      <path d="M 20 60 q 90 -14 180 0 l 0 74 q -90 10 -180 0 Z" fill="#a9763f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 20 60 q 90 -14 180 0 l 0 10 q -90 -12 -180 0 Z" fill="#5f8266" stroke={INK} strokeWidth="1.6" />
      {/* Gangar i jorda */}
      <g fill="none" stroke="#6b4423" strokeWidth="5" strokeLinecap="round">
        <path d="M 110 66 q -4 24 -24 34 q -18 10 -20 26" />
        <path d="M 110 66 q 8 20 26 28 q 16 8 18 22" />
        <path d="M 86 100 q 24 8 50 4" />
      </g>
      {/* Redirektåpning */}
      <ellipse cx="110" cy="64" rx="10" ry="4" fill="#6b4423" stroke={INK} strokeWidth="1.4" />
      {/* Myrer */}
      {[
        [86, 100],
        [136, 94],
        [66, 126],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x}, ${y})`}>
          <circle r="2.6" fill={INK} />
          <circle cx="4.6" cy="-1" r="2" fill={INK} />
          <circle cx="-4.2" cy="0.6" r="1.8" fill={INK} />
          <path d="M -2 2 l -2 3 M 0 2.6 l 0 3 M 2 2 l 2 3" stroke={INK} strokeWidth="0.9" />
        </g>
      ))}
      {/* Grusstener */}
      <circle cx="46" cy="90" r="4" fill="#9aa0a6" stroke={INK} strokeWidth="1" />
      <circle cx="172" cy="116" r="3.4" fill="#9aa0a6" stroke={INK} strokeWidth="1" />
    </CelFrame>
  );
}

/** 50. Is mot snø — to boller, is og snø som smelter. */
export function CelIsOgSno() {
  return (
    <CelFrame>
      <GroundShadow rx={78} cx={110} cy={134} />
      {/* Isbit i skål */}
      <g transform="translate(64, 104)">
        <IsometricBowl rimRx={34} rimRy={11} h={22} />
        <g>
          <path d="M -12 -6 l 10 -5 l 9 6 l -3 9 l -12 1 Z" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M -8 -4 l 5 -2" stroke="#fff" strokeWidth="1.6" opacity="0.9" />
        </g>
        {/* Smeltevann */}
        <path className="cel-anim cel-tint" d="M -20 4 q 12 6 24 2 q 8 -3 14 0" stroke="#9ec7d8" strokeWidth="2.4" fill="none" />
      </g>
      {/* Snøbolle */}
      <g transform="translate(156, 104)">
        <IsometricBowl rimRx={34} rimRy={11} h={22} />
        <path d="M -14 0 q 2 -10 10 -12 q 10 -3 16 4 q 4 5 2 8 q -14 6 -28 0" fill="#fffdf8" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {/* Termometer/sol som forklarer */}
      <g transform="translate(110, 36)">
        <CelShadedSun r={12} />
      </g>
      <g stroke="#e9c46a" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 88 56 l -4 8" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 110 60 l 0 8" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 132 56 l 4 8" />
      </g>
      {/* Drypp fra isen */}
      <circle className="cel-anim cel-drip" cx="60" cy="102" r="2.2" fill="#9ec7d8" />
    </CelFrame>
  );
}

/** 51. Resonans: de syngende vinglassene — glass i ulike toner. */
export function CelResonansGlas() {
  return (
    <CelFrame>
      <GroundShadow rx={78} cx={110} cy={134} />
      {/* Fire vin-glass med ulikt vannnivå */}
      {[
        { x: 46, lvl: 0.15 },
        { x: 88, lvl: 0.4 },
        { x: 130, lvl: 0.65 },
        { x: 172, lvl: 0.85 },
      ].map((g, i) => (
        <g key={i} transform={`translate(${g.x}, 78)`}>
          {/* Fot og stilke */}
          <path d="M 0 52 L 0 30" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="0" cy="54" rx="12" ry="3.6" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" />
          {/* Skålen */}
          <path d="M -13 0 q -3 22 0 30 q 13 6 26 0 q 3 -8 0 -30" fill="#eaf3f6" opacity="0.5" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <ellipse cx="0" cy="0" rx="13" ry="4.5" fill="none" stroke={INK} strokeWidth="1.8" />
          {/* Vann */}
          <path d={`M -12 ${30 - 26 * g.lvl} q 12 ${4 + 4 * g.lvl} 24 0 l -1 ${30 - 30 + 26 * g.lvl - 2} q -11 5 -22 0 Z`} fill="#9ec7d8" opacity="0.85" transform={`translate(0, ${26 * g.lvl - 26 * g.lvl})`} />
          <ellipse cx="0" cy={30 - 26 * g.lvl} rx={12 - 2 * g.lvl} ry="3.6" fill="#9ec7d8" stroke="#fff" strokeWidth="1" opacity="0.9" />
        </g>
      ))}
      {/* Fingeren som gnir kanten — musikalske bokstaver */}
      <g transform="translate(172, 52)">
        <path d="M 0 0 q 2 -6 8 -4" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <g fill={INK} fontFamily="inherit" fontSize="13" opacity="0.8">
        <text className="cel-anim cel-tint" x="36" y="52">♪</text>
        <text className="cel-anim cel-tint cel-tint--2" x="104" y="44">♫</text>
        <text className="cel-anim cel-tint cel-tint--3" x="150" y="36">♪</text>
      </g>
    </CelFrame>
  );
}

/** 52. Ekko — når lyd spretter tilbake fra veggen. */
export function CelEkko() {
  return (
    <CelFrame>
      <GroundShadow rx={30} cx={44} cy={132} />
      {/* Skogkant/vegg til høyre */}
      <path d="M 170 20 L 200 20 L 200 138 L 170 138 Z" fill="#a9763f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 170 20 L 158 30 L 158 130 L 170 138" fill="#8a5a2b" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Tre påveggen */}
      <g stroke={INK} strokeWidth="1.2" opacity="0.5">
        <path d="M 176 40 h 18 M 176 70 h 18 M 176 100 h 18" />
      </g>
      {/* Barn som ropet */}
      <g transform="translate(52, 108)">
        <circle cx="0" cy="-14" r="6" fill="#e8b98a" stroke={INK} strokeWidth="1.6" />
        <circle cx="2" cy="-15" r="1.6" fill={INK} />
        <path d="M 0 -8 L 0 8 M 0 -4 L -9 -14 M 0 -4 L 9 -10" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M 0 8 L -7 20 M 0 8 L 7 20" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Lydbølger ut og tilbake */}
      <g fill="none" strokeWidth="2.4" strokeLinecap="round">
        <path className="cel-anim cel-tint" d="M 70 84 q 20 -14 40 0" stroke="#3b6ea5" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 84 96 q 20 -14 40 0" stroke="#3b6ea5" opacity="0.7" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 150 60 q -20 12 -40 0" stroke="#c2552f" />
      </g>
      {/* Ekko-tekst i lufta */}
      <text x="120" y="42" textAnchor="middle" fontSize="12" fill="#c2552f" fontFamily="inherit" opacity="0.85" className="cel-anim cel-tint cel-tint--3">ekko!</text>
    </CelFrame>
  );
}

/** 53. Trommen som «ser» lyden — ris som danner mønster. */
export function CelTrommeMedRis() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={136} />
      {/* Tromme */}
      <path d="M 62 84 L 62 122 A 48 14 0 0 0 158 122 L 158 84" fill="#c2552f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 70 92 q 40 14 80 0 M 66 108 q 44 16 88 0" stroke="#fffdf8" strokeWidth="2" fill="none" opacity="0.6" />
      {/* Trommehinne */}
      <ellipse cx="110" cy="84" rx="48" ry="14" fill="#f3ecd9" stroke={INK} strokeWidth={INK_W} />
      {/* Ris som danner Chladni-mønster */}
      <g fill="#e9c46a" stroke={INK} strokeWidth="0.5">
        <circle className="cel-anim cel-tint" cx="96" cy="82" r="1.3" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="124" cy="82" r="1.3" />
        <circle className="cel-anim cel-tint cel-tint--3" cx="110" cy="76" r="1.3" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="110" cy="90" r="1.3" />
        <circle cx="102" cy="86" r="1.3" />
        <circle cx="118" cy="86" r="1.3" />
        <circle cx="88" cy="86" r="1.2" />
        <circle cx="132" cy="86" r="1.2" />
      </g>
      {/* Treknipper i luften */}
      <g transform="translate(70, 48) rotate(-20)">
        <rect x="-2.4" y="-12" width="4.8" height="24" rx="2" fill="#e8d9bd" stroke={INK} strokeWidth="1.4" />
        <ellipse cy="-13" rx="5" ry="4" fill="#c89b6a" stroke={INK} strokeWidth="1.4" />
      </g>
      <g transform="translate(152, 44) rotate(24)">
        <rect x="-2.4" y="-12" width="4.8" height="24" rx="2" fill="#e8d9bd" stroke={INK} strokeWidth="1.4" />
        <ellipse cy="-13" rx="5" ry="4" fill="#c89b6a" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Lydbølger fra slaget */}
      <path className="cel-anim cel-tint" d="M 96 58 q 14 -8 28 0" stroke="#c9ced4" strokeWidth="2.2" fill="none" />
    </CelFrame>
  );
}

/** 54. Vann-xylofon — rekke glass med ulikt vann. */
export function CelVannXylofon() {
  return (
    <CelFrame>
      <GroundShadow rx={84} cx={110} cy={136} />
      {/* Brendebjelke */}
      <path d="M 24 118 L 196 118 L 190 128 L 30 128 Z" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Seks glass i regnbue */}
      {[
        { x: 44, c: '#c2552f', lvl: 0.85 },
        { x: 70, c: '#e8923a', lvl: 0.72 },
        { x: 96, c: '#e9c46a', lvl: 0.6 },
        { x: 122, c: '#7fb069', lvl: 0.48 },
        { x: 148, c: '#3b6ea5', lvl: 0.35 },
        { x: 174, c: '#7c6bb0', lvl: 0.22 },
      ].map((g, i) => (
        <g key={i} transform={`translate(${g.x}, 76)`}>
          <IsometricGlass rimRx={11} rimRy={4} h={40} taper={1.5} liquid={{ color: g.c, level: g.lvl }} />
        </g>
      ))}
      {/* Skjeer som banker */}
      <g transform="translate(34, 52) rotate(-16)">
        <rect x="-2" y="-10" width="4" height="20" rx="2" fill="#8a5a2b" stroke={INK} strokeWidth="1.2" />
        <ellipse cy="12" rx="6" ry="4.6" fill="#c89b6a" stroke={INK} strokeWidth="1.4" />
      </g>
      <g fill={INK} fontFamily="inherit" fontSize="12" opacity="0.75">
        <text className="cel-anim cel-tint" x="60" y="60">♪</text>
        <text className="cel-anim cel-tint cel-tint--2" x="140" y="52">♫</text>
      </g>
    </CelFrame>
  );
}

/** 55. Tippelek — lineal på blyant med vekter. */
export function CelTippelek() {
  return (
    <CelFrame>
      <GroundShadow rx={52} cx={110} cy={132} />
      {/* Blyant som pivot */}
      <path d="M 104 132 L 116 132 L 110 116 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Lineal som vipper */}
      <g transform="translate(110, 112)">
        <g className="cel-anim cel-wobble" style={{ animationDuration: '3.6s' }}>
          <rect x="-52" y="-4" width="104" height="8" rx="2" fill="#e8d9bd" stroke={INK} strokeWidth="1.8" />
          <path d="M -44 -4 v 3 M -36 -4 v 3 M -28 -4 v 3 M -20 -4 v 3 M -12 -4 v 3 M -4 -4 v 3 M 4 -4 v 3 M 12 -4 v 3 M 20 -4 v 3 M 28 -4 v 3 M 36 -4 v 3 M 44 -4 v 3" stroke={INK} strokeWidth="1" opacity="0.6" />
          {/* Venstre vekt: stein — høyre: myntstakk */}
          <g transform="translate(-34, -10)">
            <path d="M -8 6 q -2 -8 6 -10 q 10 -2 10 6 q 0 4 -8 4 Z" fill="#9aa0a6" stroke={INK} strokeWidth="1.4" />
          </g>
          <g transform="translate(34, -8)">
            <ellipse rx="8" ry="3" fill="#e9c46a" stroke={INK} strokeWidth="1.2" />
            <ellipse cy="-4" rx="8" ry="3" fill="#e9c46a" stroke={INK} strokeWidth="1.2" />
            <ellipse cy="-8" rx="8" ry="3" fill="#e9c46a" stroke={INK} strokeWidth="1.2" />
          </g>
        </g>
      </g>
    </CelFrame>
  );
}

/** 56. Heise-hjul — trakt, snor og tyngde som heiser. */
export function CelHeiseHjul() {
  return (
    <CelFrame>
      <GroundShadow rx={64} cx={110} cy={136} />
      {/* Stativ */}
      <path d="M 40 132 L 60 40 M 80 132 L 60 40" stroke="#8a5a2b" strokeWidth="4" strokeLinecap="round" />
      {/* Hjulet oppe */}
      <g transform="translate(60, 42)">
        <g className="cel-anim cel-spin" style={{ animationDuration: '4s' }}>
          <circle r="10" fill="#c9ced4" stroke={INK} strokeWidth="2" />
          <path d="M -10 0 h 20 M 0 -10 v 20 M -7 -7 L 7 7 M -7 7 L 7 -7" stroke={INK} strokeWidth="1.2" opacity="0.6" />
          <circle r="2.4" fill={INK} />
        </g>
      </g>
      {/* Snor over hjulet og ned til trakt */}
      <path d="M 50 42 A 10 10 0 0 1 70 42 L 150 42 q 8 0 8 8 l 0 26" stroke="#8a5a2b" strokeWidth="2" fill="none" />
      {/* Trakt som senker seg */}
      <g transform="translate(158, 84)">
        <g className="cel-anim cel-descend">
          <path d="M -18 0 L 18 0 L 4 18 L 4 30 L -4 30 L -4 18 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Vekt i trakten */}
          <circle cx="0" cy="-4" r="5" fill="#9aa0a6" stroke={INK} strokeWidth="1.4" />
        </g>
      </g>
      {/* Kraft-pil oppover */}
      <g stroke="#c2552f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path className="cel-anim cel-tint" d="M 186 70 l 0 -18 M 180 58 l 6 -8 l 6 8" />
      </g>
    </CelFrame>
  );
}

export const CEL_BATCH4: Record<string, () => ReactElement> = {
  'vannsyklus-i-posen': CelVannsyklusPose,
  'dugg-pa-glasset': CelDuggPaGlasset,
  'regnvannsmaler': CelRegnvannsmaler,
  'lyn-og-torden': CelLynOgTorden,
  'manens-faser': CelManensFaser,
  'lav-og-mose': CelLavOgMose,
  'soppage': CelSoppage,
  'fuglekikk': CelFuglekikk,
  'myreplassen': CelMyreplassen,
  'is-og-sno': CelIsOgSno,
  'resonans-glas': CelResonansGlas,
  'ekko': CelEkko,
  'tromme-med-ris': CelTrommeMedRis,
  'vann-xylofon': CelVannXylofon,
  'tippelek': CelTippelek,
  'heise-hjul': CelHeiseHjul,
};