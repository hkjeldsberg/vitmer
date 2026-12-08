import type { ReactElement, ReactNode } from 'react';
import './kit/cel-kit.css';
import { CEL_BATCH2 } from './batches/CelBatch2';
import { CEL_BATCH3 } from './batches/CelBatch3';
import { CEL_BATCH4 } from './batches/CelBatch4';
import { CEL_BATCH5 } from './batches/CelBatch5';
import { CEL_BATCH6 } from './batches/CelBatch6';
import { CEL_BATCH7 } from './batches/CelBatch7';
import { CEL_BATCH8 } from './batches/CelBatch8';
import {
  INK,
  INK_W,
  GroundShadow,
  IsometricBowl,
  IsometricFlask,
  IsometricGlass,
  IsometricJar,
  IsometricPlate,
  IsometricTub,
} from './kit/Vessels';
import { CelShadedCloud, CelShadedDropper, CelShadedHand, CelShadedSparkle, CelShadedSun } from './kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
  ElasticInflate,
  EffervescentBubbles,
  EruptingFoam,
  SparkleTwinkle,
  SwirlVortex,
} from './kit/Motion';

/**
 * Cel-shaede 2,5D-isometriske miniaturer (design/CEL_KIT.md, fase 2).
 * Batch 1: de 12 første forsøkene. Alle scenene deler kit-språket:
 * viewBox 0 0 220 150, varm blenk #362B23, cel-skyggebånd, hvite
 * spekstrimer og hover-fysikk fra kit/Motion. Animasjonene står i ro
 * til kortet hovers eller fokuseres (cel-kit.css).
 */

const detail = { stroke: INK, strokeWidth: 1, opacity: 0.7, fill: 'none' } as const;

/** Felles sceneramme: viewbox, ro og klassenavn for hover-styring. */
function CelFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 220 150" className="cel-scene h-full w-full" role="presentation" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Flyte eller synke? Vannverksted                                 */
/* ------------------------------------------------------------------ */

export function CelVannverksted() {
  return (
    <CelFrame>
      <GroundShadow rx={76} cx={110} cy={133} />
      <g transform="translate(110, 84)">
        <IsometricTub w={140} d={24} h={46} liquid={{ color: '#9ec7d8', level: 0.8 }} />
      </g>
      {/* Sunket nøkkel med bobler — klipset følger karinnsiden */}
      <clipPath id="cel-vannClip">
        <rect x="52" y="104" width="116" height="22" rx="9" />
      </clipPath>
      <g clipPath="url(#cel-vannClip)">
        <g transform="translate(136, 122) scale(0.32)">
          <EffervescentBubbles color="#eaf3f6" count={6} bottom={26} cx={0} r={7} slow />
        </g>
      </g>
      <g transform="translate(128, 117) rotate(24)">
        <circle r="4.4" fill="none" stroke="#7d838a" strokeWidth="2.6" />
        <path d="M 0 4 L 0 16 M 0 13 h 4 M 0 16 h 3" stroke="#7d838a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <circle cx="-1.2" cy="-1.2" r="1" fill="#fff" opacity="0.55" />
      </g>
      {/* Flytende: appelsin, kloss og blad */}
      <g transform="translate(84, 105)">
        <BuoyantBob variant={2}>
          <circle r="9" fill="#e8923a" stroke={INK} strokeWidth={INK_W} />
          <path d="M 0 -9 q 2.5 -4 6 -4.5" stroke="#4a6b52" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M -5.5 -4 A 7 7 0 0 1 -0.5 -7" stroke="#fff" strokeWidth="2" opacity="0.55" fill="none" strokeLinecap="round" />
          <path d="M 6 5 A 9 9 0 0 0 8.5 -2" stroke="#c2552f" strokeWidth="2.4" opacity="0.45" fill="none" />
        </BuoyantBob>
      </g>
      <g transform="translate(146, 104)">
        <BuoyantBob variant={3}>
          <rect x="-9" y="-5.5" width="18" height="11" rx="2.5" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} />
          <path d="M -6 -2 q 5 2 12 0 M -6 2 q 5 2 12 0" {...detail} />
          <path d="M -7 -3.5 h 3" stroke="#fff" strokeWidth="1.8" opacity="0.55" strokeLinecap="round" />
        </BuoyantBob>
      </g>
      <g transform="translate(62, 107)">
        <BuoyantBob>
          <path d="M -11 0 q 8 -9 22 0 q -8 6 -22 0" fill="#4a6b52" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M -8 0 h 16" {...detail} />
        </BuoyantBob>
      </g>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Magisk melk og fargeeksplosjon                                  */
/* ------------------------------------------------------------------ */

export function CelMagiskMelk() {
  return (
    <CelFrame>
      <GroundShadow rx={72} cx={110} cy={126} />
      <g transform="translate(110, 90)">
        <IsometricPlate rimRx={64} rimRy={26} liquid={{ color: '#fbf7ec' }} />
        {/* Pastell-virvel som roterer på overflaten */}
        <SwirlVortex>
          <g fill="none" strokeWidth="5" strokeLinecap="round" opacity="0.75">
            <path d="M 0 -14 A 14 5.5 0 0 1 12 4" stroke="#e8a0a0" />
            <path d="M 10 8 A 14 5.5 0 0 1 -10 8" stroke="#a0bcd8" />
            <path d="M -12 4 A 14 5.5 0 0 1 0 -14" stroke="#e9c46a" />
          </g>
          <circle cx="30" cy="-4" r="3" fill="#e8a0a0" opacity="0.7" />
          <circle cx="-26" cy="6" r="3" fill="#a0bcd8" opacity="0.7" />
          <circle cx="2" cy="12" r="3" fill="#e9c46a" opacity="0.7" />
        </SwirlVortex>
      </g>
      {/* Dipper som dyppes ned i melken */}
      <g transform="translate(150, 44) rotate(24)">
        <CelShadedDropper liquid="#3b6ea5" />
      </g>
      <circle className="cel-anim cel-drip" cx="141" cy="66" r="2.6" fill="#3b6ea5" />
      {/* Q-tipp hvilende mot kanten */}
      <g transform="translate(60, 74) rotate(-28)">
        <rect x="-2" y="-2" width="4" height="34" rx="2" fill="#e8d9bd" stroke={INK} strokeWidth="1.4" />
        <circle cx="0" cy="-6" r="6.5" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <circle cx="-1.5" cy="-7.5" r="1.6" fill="#fff" opacity="0.8" />
      </g>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Regnsky i et glass                                              */
/* ------------------------------------------------------------------ */

export function CelRegnsky() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={137} />
      <g transform="translate(110, 62)">
        <IsometricGlass rimRx={23} rimRy={8} h={70} liquid={{ color: '#bcd9e6', level: 0.5 }} />
      </g>
      {/* Skum-skyen som krone på glasset */}
      <g transform="translate(110, 56)">
        <CelShadedCloud scale={1.05} />
        {/* Blue dye soaker seg ned i skummen */}
        <g fill="#3b6ea5" opacity="0.5">
          <circle cx="-14" cy="6" r="4" />
          <circle cx="2" cy="9" r="5" />
          <circle cx="15" cy="5" r="3.5" />
        </g>
      </g>
      {/* Blå «regndrauger» som fosser ned i glasset */}
      <circle className="cel-anim cel-drip" cx="100" cy="72" r="2.8" fill="#3b6ea5" />
      <circle className="cel-anim cel-drip cel-drip--2" cx="111" cy="74" r="3.2" fill="#3b6ea5" />
      <circle className="cel-anim cel-drip cel-drip--3" cx="121" cy="72" r="2.5" fill="#3b6ea5" />
      {/* Smale fargeplumer i vannet */}
      <g stroke="#3b6ea5" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" fill="none">
        <path className="cel-anim cel-draw" d="M 102 96 q -2 12 1 22" />
        <path className="cel-anim cel-draw cel-draw--2" d="M 113 98 q 2 10 0 20" />
      </g>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Vann som går i regnbuebroer                                     */
/* ------------------------------------------------------------------ */

export function CelRegnbuebroer() {
  const bridges = [
    { d: 'M 47 88 C 60 58 96 58 108 88', color: '#c2552f' },
    { d: 'M 112 88 C 124 58 160 58 173 88', color: '#d98c5f' },
  ];
  return (
    <CelFrame>
      <GroundShadow rx={88} cx={110} cy={137} />
      {/* Papirbroene: kant + kappe + farge som vandrer */}
      {bridges.map((b, i) => (
        <g key={i}>
          <path d={b.d} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <path d={b.d} fill="none" stroke="#f0e9dc" strokeWidth="6" strokeLinecap="round" />
          <CapillaryFlow slow>
            <path d={b.d} fill="none" stroke={b.color} strokeWidth="3" opacity="0.85" />
          </CapillaryFlow>
        </g>
      ))}
      {/* Glass A: rødt vann som renner ut */}
      <g transform="translate(45, 90)">
        <IsometricGlass rimRx={17} rimRy={6} h={44} taper={2.5} liquid={{ color: '#c2552f', level: 0.55 }} />
      </g>
      {/* Glass B: tomt midtglass */}
      <g transform="translate(110, 90)">
        <IsometricGlass rimRx={17} rimRy={6} h={44} taper={2.5} />
      </g>
      {/* Glass C: oransje vann som stiger */}
      <g transform="translate(175, 90)">
        <IsometricGlass rimRx={17} rimRy={6} h={44} taper={2.5} liquid={{ color: '#d98c5f', level: 0.4 }} />
      </g>
      {/* Dråper som fosser over brokantene */}
      <circle className="cel-anim cel-drip" cx="108" cy="92" r="2.4" fill="#c2552f" />
      <circle className="cel-anim cel-drip cel-drip--2" cx="173" cy="92" r="2.4" fill="#d98c5f" />
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Selvoppblåsende ballong                                         */
/* ------------------------------------------------------------------ */

export function CelSelvoppBallong() {
  return (
    <CelFrame>
      <GroundShadow rx={54} cx={110} cy={134} />
      {/* Kjegleflaske med brusende væske */}
      <g transform="translate(110, 98)">
        <IsometricFlask baseRx={30} h={52} neckRx={9} liquid={{ color: '#e8d9bd', level: 0.6 }} />
      </g>
      <clipPath id="cel-ballongClip">
        <path d="M 99 88 L 121 88 L 133 126 L 87 126 Z" />
      </clipPath>
      <g clipPath="url(#cel-ballongClip)">
        <g transform="translate(110, 122) scale(0.42)">
          <EffervescentBubbles color="#fffdf8" count={8} bottom={10} cx={0} r={6} />
        </g>
      </g>
      {/* Korallrød ballong som puster seg stor på halsen */}
      <ElasticInflate>
        <path d="M 110 62 q -2 -8 0 -14" stroke="#9a3f20" strokeWidth="4" fill="none" strokeLinecap="round" />
        <g transform="translate(110, 34)">
          <ellipse rx="15" ry="19" fill="#c2552f" stroke={INK} strokeWidth={INK_W} />
          <path d="M -3.5 18.5 L 3.5 18.5 L 0 23 Z" fill="#9a3f20" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          {/* Mørkt cel-bånd + spekstral stripe */}
          <path d="M 10 9 A 15 19 0 0 0 13.5 -4" stroke="#9a3f20" strokeWidth="4" opacity="0.5" fill="none" />
          <path d="M -9 -8 A 12 15 0 0 1 -3 -14.5" stroke="#fff" strokeWidth="3" opacity="0.55" fill="none" strokeLinecap="round" />
        </g>
      </ElasticInflate>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Super-skum-vulkan                                              */
/* ------------------------------------------------------------------ */

export function CelVulkan() {
  return (
    <CelFrame>
      {/* Grønne åser */}
      <path d="M 6 150 q 40 -46 96 -14 q 44 26 112 8 l 0 6 Z" fill="#7fb069" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 6 150 q 30 -30 66 -18 q -20 10 -34 18 Z" fill="#5f8266" opacity="0.8" />
      <g transform="translate(38, 34)">
        <CelShadedSun r={13} />
      </g>
      {/* Vulkansen: sculptet pappkjegle med krater */}
      <path
        d="M 68 132 L 92 64 Q 110 58 128 64 L 152 132 Z"
        fill="#a9763f"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      {/* Mørkt cel-bånd på høyre face */}
      <path d="M 116 61 Q 122 62 128 64 L 152 132 L 130 132 Z" fill="#8a5a2b" opacity="0.85" />
      {/* Krater */}
      <ellipse cx="110" cy="63" rx="19" ry="6.5" fill="#6b4423" stroke={INK} strokeWidth={INK_W} />
      <ellipse cx="110" cy="62" rx="13" ry="4" fill="#c2552f" />
      {/* Rødt skum som spruter og renders ned over kanten */}
      <EruptingFoam color="#c2552f" items={[[-7, 4.5], [2, 6], [9, 4], [-1, 3], [6, 2.6]]} cx={110} cy={58} />
      <path d="M 100 66 q -6 16 -4 34" stroke="#c2552f" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.9" />
      <path className="cel-anim cel-flow cel-flow--slow" d="M 100 66 q -6 16 -4 34" stroke="#e8923a" strokeWidth="2" fill="none" />
      <path d="M 120 66 q 5 12 4 26" stroke="#c2552f" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9" />
      {/* Flater i lyset */}
      <path d="M 94 70 L 84 108" stroke="#fff" strokeWidth="3" opacity="0.4" strokeLinecap="round" />
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Det blotte egget i eddik                                       */
/* ------------------------------------------------------------------ */

export function CelBlottEgg() {
  return (
    <CelFrame>
      <GroundShadow rx={48} cx={108} cy={136} />
      <g transform="translate(106, 66)">
        <IsometricJar rimRx={27} h={66} liquid={{ color: '#e5c07b', level: 0.75 }} />
      </g>
      {/* Egget med myk glød — skallløst og translucent */}
      <g transform="translate(106, 102)">
        <ellipse rx="17" ry="21" fill="#fffdf8" opacity="0.35" />
        <ellipse rx="12.5" ry="16.5" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <path d="M -6 -9 A 10 12 0 0 1 -1 -13.5" stroke="#fff" strokeWidth="2.4" opacity="0.9" fill="none" strokeLinecap="round" />
        <path d="M 8 9 A 12 15 0 0 0 11 -1" stroke="#b9791f" strokeWidth="2.4" opacity="0.35" fill="none" />
      </g>
      {/* Klistrende CO₂-bobler som klynger seg til egget */}
      <clipPath id="cel-eggClip">
        <rect x="83" y="88" width="46" height="38" rx="12" />
      </clipPath>
      <g clipPath="url(#cel-eggClip)">
        <g transform="translate(106, 122) scale(0.5)">
          <EffervescentBubbles color="#f6e9c8" count={6} bottom={20} cx={0} r={5} slow />
        </g>
      </g>
      <circle cx="97" cy="95" r="1.8" fill="#fffdf8" stroke="#b9791f" strokeWidth="0.8" opacity="0.8" />
      <circle cx="116" cy="110" r="1.5" fill="#fffdf8" stroke="#b9791f" strokeWidth="0.8" opacity="0.8" />
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Saltkrystaller i Norgesglasset                                 */
/* ------------------------------------------------------------------ */

export function CelSaltkrystaller() {
  return (
    <CelFrame>
      <GroundShadow rx={50} cx={106} cy={136} />
      <g transform="translate(104, 72)">
        <IsometricJar rimRx={25} h={60} liquid={{ color: '#cfe3ec', level: 0.5 }} />
      </g>
      {/* Blyant på tvers over randen med snor ned i vannet */}
      <g transform="translate(106, 66) rotate(-5)">
        <rect x="-34" y="-2.6" width="60" height="5.2" rx="1.5" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
        <path d="M 26 -2.6 L 34 0 L 26 2.6 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M 31 -0.9 L 34 0 L 31 0.9 Z" fill={INK} />
        <rect x="-34" y="-2.6" width="6" height="5.2" rx="1.5" fill="#c2552f" stroke={INK} strokeWidth="1.2" />
        <path d="M -30 -1 h 50" stroke="#fff" strokeWidth="1.2" opacity="0.55" />
      </g>
      <path d="M 112 68 q 2 20 0 38" stroke="#8a5a2b" strokeWidth="1.6" fill="none" />
      {/* Krystallklase i bunnen — facetterte oktaeder */}
      <g transform="translate(100, 118)">
        <g stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M 0 -9 L 7 -3 L 4 6 L -4 6 L -7 -3 Z" fill="#fffdf8" />
          <path d="M 0 -9 L 7 -3 L 0 0 Z" fill="#bcd9e6" />
          <path d="M 10 -5 L 15 -1 L 13 5 L 8 5 Z" fill="#fffdf8" />
          <path d="M -12 -4 L -7 -1 L -9 5 L -14 4 Z" fill="#fffdf8" />
        </g>
        <path d="M -3 -6 L 2 -3" stroke="#fff" strokeWidth="1.4" opacity="0.9" />
      </g>
      <g transform="translate(94, 106)">
        <SparkleTwinkle>
          <CelShadedSparkle r={4.5} />
        </SparkleTwinkle>
      </g>
      <g transform="translate(122, 100)">
        <SparkleTwinkle variant={2}>
          <CelShadedSparkle r={3.5} fill="#bcd9e6" />
        </SparkleTwinkle>
      </g>
      <g transform="translate(112, 126)">
        <SparkleTwinkle variant={3}>
          <CelShadedSparkle r={3} />
        </SparkleTwinkle>
      </g>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Regnbue i speilet                                              */
/* ------------------------------------------------------------------ */

export function CelRegnbueISpeilet() {
  const rays = [
    { d: 'M 118 92 C 140 74 164 66 190 64', color: '#c2552f' },
    { d: 'M 118 96 C 142 82 166 76 192 75', color: '#e9c46a' },
    { d: 'M 118 100 C 142 90 168 86 194 86', color: '#4a6b52' },
    { d: 'M 118 104 C 142 98 168 96 194 97', color: '#3b6ea5' },
  ];
  return (
    <CelFrame>
      <GroundShadow rx={70} cx={110} cy={134} />
      {/* Innkommende hvitt lys */}
      <path d="M 14 78 L 82 86" stroke="#f6e9c8" strokeWidth="5" strokeLinecap="round" />
      <path d="M 14 78 L 82 86" stroke="#e9c46a" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      {/* Prisme med indre facett */}
      <path d="M 96 62 L 70 110 L 122 110 Z" fill="#eaf3f6" stroke={INK} strokeWidth="2" strokeLinejoin="round" opacity="0.95" />
      <path d="M 96 62 L 96 110" {...detail} opacity="0.4" />
      <path d="M 93 68 L 76 102" stroke="#fff" strokeWidth="2.6" opacity="0.55" strokeLinecap="round" />
      {/* Regnvifte som tegner seg utover */}
      {rays.map((r, i) => (
        <path
          key={i}
          className={`cel-anim cel-draw${i === 1 ? ' cel-draw--2' : i >= 2 ? ' cel-draw--3' : ''}`}
          d={r.d}
          stroke={r.color}
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />
      ))}
      {/* Speil i skrått som fanger fargen */}
      <g transform="translate(170, 118) rotate(-24)">
        <rect x="-20" y="-6" width="40" height="12" rx="4" fill="#bcd9e6" stroke={INK} strokeWidth={INK_W} />
        <path d="M -14 -2 L 10 -2" stroke="#fff" strokeWidth="2.4" opacity="0.7" strokeLinecap="round" />
      </g>
      <CapillaryFlow slow>
        <path d="M 194 97 q -8 12 -18 16" stroke="#e9c46a" strokeWidth="2" fill="none" opacity="0.8" />
      </CapillaryFlow>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Skyggsolur                                                    */
/* ------------------------------------------------------------------ */

export function CelSkyggsolur() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={134} />
      <g transform="translate(180, 32)">
        <CelShadedSun r={12} />
      </g>
      {/* Sokkel + skive */}
      <path d="M 88 128 L 132 128 L 126 136 L 94 136 Z" fill="#a9763f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 106 128 L 114 128 L 113 112 L 107 112 Z" fill="#c89b6a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M 76 112 A 34 34 0 0 1 144 112 Z" fill="#e8d9bd" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 84 106 A 28 28 0 0 1 136 106" {...detail} />
      {/* Timestreker */}
      {[-60, -30, 0, 30, 60].map((a) => {
        const rad = ((a - 90) * Math.PI) / 180;
        const x1 = 110 + Math.cos(rad) * 30;
        const y1 = 112 + Math.sin(rad) * 30;
        const x2 = 110 + Math.cos(rad) * 26;
        const y2 = 112 + Math.sin(rad) * 26;
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />;
      })}
      {/* Krypende skygge fra gnomonen */}
      <path
        className="cel-anim cel-shadowsweep"
        style={{ transformOrigin: '110px 112px' }}
        d="M 110 112 L 138 106 A 29 29 0 0 1 139 118 Z"
        fill="#362B23"
        opacity="0.18"
      />
      {/* Gnomon — skuggetrekanten */}
      <path d="M 106 112 L 118 112 L 110 86 Z" fill="#8a5a2b" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 108 106 L 110 92" stroke="#fff" strokeWidth="1.6" opacity="0.4" strokeLinecap="round" />
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 11. Maizena og vann (oobleck)                                     */
/* ------------------------------------------------------------------ */

export function CelMaizena() {
  return (
    <CelFrame>
      <GroundShadow rx={64} cx={110} cy={132} />
      <g transform="translate(110, 94)">
        <IsometricBowl rimRx={52} rimRy={17} h={34} liquid={{ color: '#f3ecd9', level: 0.6 }} />
      </g>
      {/* Stiv bulk på overflaten */}
      <path d="M 84 92 q 10 -6 22 -2 q -12 5 -22 2" fill="#fbf7ec" stroke={INK} strokeWidth="1.2" opacity="0.9" />
      {/* Fingeren som poyer — hardt treffer, senker seg sakte */}
      <g transform="translate(126, 62) rotate(10)">
        <g className="cel-anim cel-poke">
          <CelShadedHand />
        </g>
      </g>
      {/* Stevner som spretter opp ved trefferet */}
      <EruptingFoam color="#f3ecd9" items={[[-9, 2.6], [0, 3.4], [8, 2.2]]} cx={124} cy={86} />
      {/* Sprutkrans rundt fingeren */}
      <ellipse className="cel-anim cel-twinkle" cx="126" cy="94" rx="12" ry="4" fill="none" stroke="#e8d9bd" strokeWidth="2" />
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Balsaaten                                                     */
/* ------------------------------------------------------------------ */

export function CelBalsaat() {
  return (
    <CelFrame>
      {/* Vannstripe med seilende bølgekanter */}
      <rect x="10" y="96" width="200" height="40" rx="12" fill="#9ec7d8" stroke={INK} strokeWidth={INK_W} />
      <clipPath id="cel-batClip">
        <rect x="10" y="96" width="200" height="40" rx="12" />
      </clipPath>
      <g clipPath="url(#cel-batClip)">
        <g className="cel-anim cel-waveslide">
          <path
            d="M -10 108 q 12 -6 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0"
            fill="none"
            stroke="#bcd9e6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M -22 122 q 12 -5 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0"
            fill="none"
            stroke="#bcd9e6"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </g>
      {/* Båten: balsakropp med spant og seil */}
      <g transform="translate(110, 96)">
        <BuoyantBob variant={2}>
          {/* Speilring i vannet */}
          <ellipse cy="10" rx="30" ry="5" fill="#fff" opacity="0.35" />
          {/* Skrog */}
          <path d="M -26 8 L 26 8 L 17 -2 L -17 -2 Z" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
          <path d="M 12 -2 L 17 -2 L 26 8 L 19 8 Z" fill="#a9763f" opacity="0.8" />
          <path d="M -22 3 L 22 3" {...detail} />
          <path d="M -14 -0.5 L -20 6" stroke="#fff" strokeWidth="1.8" opacity="0.5" strokeLinecap="round" />
          {/* Mast + seil */}
          <line x1="0" y1="-2" x2="0" y2="-30" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -28 L 20 -6 L 2 -6 Z" fill="#c2552f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 4 -24 L 15 -9" stroke="#fff" strokeWidth="1.6" opacity="0.5" strokeLinecap="round" />
        </BuoyantBob>
      </g>
    </CelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Registry: cel-shaede scener per slug (forrangt foran papercraft)   */
/* ------------------------------------------------------------------ */

/** Batch 1: de 12 første forsøkene (definiert over). */
const CEL_BATCH1: Record<string, () => ReactElement> = {
  'flyte-eller-synke': CelVannverksted,
  'magisk-melk': CelMagiskMelk,
  'regnsky-i-et-glass': CelRegnsky,
  'vann-i-regnbuebroer': CelRegnbuebroer,
  'selvoppblasende-ballong': CelSelvoppBallong,
  'super-skum-vulkan': CelVulkan,
  'blott-egg-i-eddik': CelBlottEgg,
  'saltkrystaller-i-norgesglasset': CelSaltkrystaller,
  'regnbue-i-speilet': CelRegnbueISpeilet,
  'skyggsolarsur': CelSkyggsolur,
  'maizena-og-vann': CelMaizena,
  'balsaaten': CelBalsaat,
};

/** Alle cel-scener, montert fra batch-filene. */
export const CEL_SCENE_BY_SLUG: Record<string, () => ReactElement> = {
  ...CEL_BATCH1,
  ...CEL_BATCH2,
  ...CEL_BATCH3,
  ...CEL_BATCH4,
  ...CEL_BATCH5,
  ...CEL_BATCH6,
  ...CEL_BATCH7,
  ...CEL_BATCH8,
};