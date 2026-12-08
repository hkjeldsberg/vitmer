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
  ElasticInflate,
  SparkleTwinkle,
} from '../kit/Motion';

/**
 * Cel-batch 7: forsøk 89–100. Natur, vekster og hverdagskjemi —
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

/** 89. Årstids-hjul — naturens kalender som snurrer. */
export function CelArestidsHjul() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={138} />
      {/* Hjul med fire kvadranter */}
      <g transform="translate(110, 78)">
        <g className="cel-anim cel-spin" style={{ animationDuration: '16s' }}>
          <path d="M 0 0 L 0 -52 A 52 52 0 0 1 52 0 Z" fill="#7fb069" stroke={INK} strokeWidth="1.8" />
          <path d="M 0 0 L 52 0 A 52 52 0 0 1 0 52 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.8" />
          <path d="M 0 0 L 0 52 A 52 52 0 0 1 -52 0 Z" fill="#e8923a" stroke={INK} strokeWidth="1.8" />
          <path d="M 0 0 L -52 0 A 52 52 0 0 1 0 -52 Z" fill="#a0bcd8" stroke={INK} strokeWidth="1.8" />
          {/* Vår: blomst */}
          <g transform="translate(26, -26)">
            <circle r="3" fill="#e8a0a0" />
            {[0, 72, 144, 216, 288].map((a, i) => (
              <circle key={i} cx={6 * Math.cos((a * Math.PI) / 180)} cy={6 * Math.sin((a * Math.PI) / 180)} r="3" fill="#fffdf8" stroke={INK} strokeWidth="0.8" />
            ))}
          </g>
          {/* Sommer: sol */}
          <g transform="translate(26, 26)">
            <circle r="7" fill="#b9791f" stroke={INK} strokeWidth="1" />
            <path d="M 0 -11 v -3 M 8 8 l 2 2 M -8 8 l -2 2" stroke="#fffdf8" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          {/* Høst: løv */}
          <path transform="translate(-26, 26)" d="M 0 -7 q 7 3 6 10 q -7 3 -9 -4 q 0 -4 3 -6" fill="#9a3f20" stroke={INK} strokeWidth="0.9" />
          {/* Vinter: fnugg */}
          <g transform="translate(-26, -26)" stroke="#fffdf8" strokeWidth="1.6" strokeLinecap="round">
            <path d="M 0 -7 V 7 M -6 -3.5 L 6 3.5 M -6 3.5 L 6 -3.5" />
          </g>
        </g>
        <circle r="5" fill="#fffdf8" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Pip i midten */}
      <path d="M 110 130 L 110 138 M 92 138 h 36" stroke="#8a5a2b" strokeWidth="4" strokeLinecap="round" />
    </CelFrame>
  );
}

/** 90. Fuglemate — pipe av frø og talg på grein. */
export function CelFuglemate() {
  return (
    <CelFrame>
      {/* Grein oppe */}
      <path d="M 20 26 q 60 10 130 4 q 30 -2 50 6" stroke="#6b4423" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M 160 30 q 8 -8 16 -8 q -4 8 -16 8" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
      {/* Snor som henger pipa */}
      <path d="M 96 32 L 100 58 M 124 30 L 120 58" stroke={INK} strokeWidth="1.6" fill="none" />
      {/* Pipa av frø og talg */}
      <g transform="translate(110, 88)">
        <BuoyantBob variant={3}>
          <path d="M -26 -30 q 26 -8 52 0 l -4 56 q -22 8 -44 0 Z" fill="#e5c07b" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
          {/* Frø presset inni */}
          <g fill="#6b4423" stroke={INK} strokeWidth="0.6">
            <circle cx="-12" cy="-14" r="2.2" />
            <circle cx="4" cy="-8" r="2.2" />
            <circle cx="14" cy="-18" r="2" />
            <circle cx="-4" cy="4" r="2.2" />
            <circle cx="10" cy="12" r="2" />
            <circle cx="-14" cy="16" r="2" />
            <circle cx="0" cy="24" r="2" />
          </g>
          {/* Bær inni */}
          <circle cx="-8" cy="-2" r="3.4" fill="#c2552f" stroke={INK} strokeWidth="1" />
          <circle cx="12" cy="0" r="3" fill="#7c6bb0" stroke={INK} strokeWidth="1" />
        </BuoyantBob>
      </g>
      {/* Fugl på vei mot pipa */}
      <g transform="translate(180, 62)">
        <BuoyantBob variant={2}>
          <path d="M -10 2 q 2 -9 12 -9 q 11 0 13 7 q 7 1 8 4 q -3 3 -8 3 q -5 5 -13 5 q -10 0 -12 -10 Z" fill="#3b6ea5" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 19 1 L 27 3 L 19 6 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
          <circle cx="13" cy="-3" r="1.4" fill={INK} />
          <path d="M -8 -4 q -6 -6 -12 -5 q 3 6 10 8" fill="#2c517a" stroke={INK} strokeWidth="1.2" />
        </BuoyantBob>
      </g>
    </CelFrame>
  );
}

/** 91. Brødboller — avfallsfri mat. */
export function CelSopeballer() {
  return (
    <CelFrame>
      <GroundShadow rx={60} cx={110} cy={134} />
      {/* Bolle med brødkrumle */}
      <g transform="translate(74, 100)">
        <IsometricBowl rimRx={36} rimRy={12} h={26} />
        <path d="M -28 -6 q 28 -10 56 0 q -10 8 -28 8 q -18 0 -28 -8" fill="#e5c07b" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        <g fill="#c89b6a">
          <circle cx="-14" cy="-2" r="1.6" />
          <circle cx="0" cy="2" r="1.6" />
          <circle cx="14" cy="-3" r="1.6" />
          <circle cx="6" cy="-6" r="1.4" />
        </g>
      </g>
      {/* Brødboller som formes */}
      {[
        { x: 148, y: 116, r: 13 },
        { x: 174, y: 122, r: 10 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y})`}>
          <BuoyantBob variant={(i % 2 ? 3 : 1) as 1 | 3}>
            <circle r={b.r} fill="#e5c07b" stroke={INK} strokeWidth="1.8" />
            <path d={`M ${-b.r * 0.5} ${-b.r * 0.3} q ${b.r * 0.5} ${-b.r * 0.3} ${b.r} 0`} stroke="#c89b6a" strokeWidth="2" fill="none" strokeLinecap="round" />
          </BuoyantBob>
        </g>
      ))}
      {/* Brødskive som «avfall» som blir middag */}
      <g transform="translate(36, 122)">
        <path d="M -14 10 L -14 -4 q 0 -8 8 -8 l 12 0 q 8 0 8 8 l 0 14 Z" fill="#f3ecd9" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {/*piler: brød → boll */}
      <g stroke="#c9ced4" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M 118 92 q 12 -8 22 -2 M 140 90 l -6 -2 M 140 90 l -2 -6" />
      </g>
    </CelFrame>
  );
}

/** 92. Kanel og pepper — naturens frøspredere. */
export function CelKanelOgPepper() {
  return (
    <CelFrame>
      <GroundShadow rx={70} cx={110} cy={134} />
      {/* Kanelstang */}
      <g transform="translate(64, 104) rotate(-12)">
        <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#a9763f" stroke={INK} strokeWidth={INK_W} />
        <path d="M -20 -4 q 20 -4 40 0 M -20 2 q 20 -4 40 0" stroke="#8a5a2b" strokeWidth="2" fill="none" />
      </g>
      {/* Pepper-mølle */}
      <g transform="translate(158, 96)">
        <path d="M -14 -20 q 14 -6 28 0 l -3 40 q -11 5 -22 0 Z" fill="#6b4423" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M -14 -20 q 14 -6 28 0" fill="#8a5a2b" stroke={INK} strokeWidth="1.4" />
        <circle cy="-26" r="4" fill="#c9ced4" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Frø som «spyr» ut */}
      <g fill={INK}>
        <circle className="cel-anim cel-drip" cx="128" cy="66" r="1.8" />
        <circle className="cel-anim cel-drip cel-drip--2" cx="116" cy="58" r="1.6" />
        <circle className="cel-anim cel-drip cel-drip--3" cx="104" cy="64" r="1.6" />
        <circle className="cel-anim cel-drip cel-drip--2" cx="94" cy="56" r="1.4" />
        <circle cx="120" cy="70" r="1.4" />
        <circle cx="100" cy="72" r="1.3" />
      </g>
      {/* Spirer som vokser */}
      <g transform="translate(96, 116)">
        <path d="M 0 12 L 0 0" stroke="#5f8266" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 0 2 q -8 -6 -10 -12 q 8 0 10 8" fill="#7fb069" stroke={INK} strokeWidth="1.2" />
        <path d="M 0 0 q 8 -6 10 -12 q -8 0 -10 8" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
      </g>
    </CelFrame>
  );
}

/** 93. Eple-modning — gass som modner frukt. */
export function CelEpleModning() {
  return (
    <CelFrame>
      <GroundShadow rx={54} cx={110} cy={134} />
      {/* Pose med epler */}
      <path d="M 62 54 q 48 -14 96 0 l -6 74 q -42 10 -84 0 Z" fill="#eaf3f6" opacity="0.6" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Klempe på toppen */}
      <rect x="96" y="44" width="28" height="8" rx="3" fill="#c2552f" stroke={INK} strokeWidth="1.6" />
      {/* Modent eple som slipper ut gass */}
      <g transform="translate(94, 96)">
        <path d="M 0 -12 q 10 -5 14 4 q 4 10 -3 16 q -6 5 -11 0 q -7 -6 -3 -16 q 1 -3 3 -4" fill="#c2552f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 0 -12 q -1 -5 3 -7" stroke="#6b4423" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Modningssgass — bølge-linjer */}
      <g stroke="#b9791f" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 116 82 q 4 -5 0 -10 q -4 -5 0 -10" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 130 90 q 4 -5 0 -10 q -4 -5 0 -10" />
      </g>
      {/* Grønt eple som modner */}
      <g transform="translate(130, 108)">
        <path d="M 0 -11 q 9 -4 13 4 q 3 9 -3 14 q -5 4 -10 0 q -6 -5 -3 -14 q 1 -3 3 -4" fill="#a8c060" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 0 -11 q -1 -5 3 -6" stroke="#6b4423" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    </CelFrame>
  );
}

/** 94. Urter i vinduet — din egen urtehage. */
export function CelUrterIVinduet() {
  return (
    <CelFrame>
      {/* Vinduet */}
      <rect x="26" y="20" width="168" height="92" rx="4" fill="#bcd9e6" stroke={INK} strokeWidth={INK_W} />
      <path d="M 110 20 L 110 112" stroke={INK} strokeWidth="3" />
      {/* Sol ute */}
      <g transform="translate(60, 44)">
        <CelShadedSun r={11} />
      </g>
      {/* Vinduskarm */}
      <rect x="18" y="112" width="184" height="12" rx="3" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} />
      {/* Potte med urter */}
      <g transform="translate(110, 112)">
        <path d="M -20 0 L -16 22 q 16 5 32 0 L 20 0 Z" fill="#c2552f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M -20 0 h 40" stroke="#9a3f20" strokeWidth="3" />
        {/* Urtespirer */}
        <path d="M -6 0 q -2 -14 -2 -22" stroke="#5f8266" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 2 0 q 2 -16 4 -24" stroke="#5f8266" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M -8 -16 q -9 -2 -12 -9 q 9 -1 12 9" fill="#7fb069" stroke={INK} strokeWidth="1.2" />
        <path d="M -6 -22 q 3 -8 10 -10 q -1 8 -10 10" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
        <path d="M 6 -18 q 9 -3 12 -10 q -9 -1 -12 10" fill="#7fb069" stroke={INK} strokeWidth="1.2" />
        <path d="M 5 -24 q -2 -8 -8 -11 q -2 8 8 11" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
      </g>
      {/* Vannekanne som vanner */}
      <g transform="translate(170, 96) rotate(20)">
        <path d="M -12 -6 q 12 -6 24 0 l -2 16 q -10 5 -20 0 Z" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -12 -4 q -8 0 -10 -6 l 4 -3 q 3 4 7 4" fill="#3b6ea5" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      </g>
      <g fill="#9ec7d8" stroke={INK} strokeWidth="0.6">
        <circle className="cel-anim cel-drip" cx="152" cy="98" r="1.8" />
        <circle className="cel-anim cel-drip cel-drip--2" cx="148" cy="106" r="1.6" />
      </g>
    </CelFrame>
  );
}

/** 95. Gjær og temperatur — hva liker gjæren? */
export function CelGjaerOTemperatur() {
  return (
    <CelFrame>
      <GroundShadow rx={82} cx={110} cy={136} />
      {[
        { x: 50, tag: '#c2552f', active: true },
        { x: 110, tag: '#e9c46a', active: true },
        { x: 170, tag: '#3b6ea5', active: false },
      ].map((g, i) => (
        <g key={i} transform={`translate(${g.x}, 96)`}>
          {/* Glass med gjær-væske */}
          <IsometricGlass rimRx={20} rimRy={7} h={48} liquid={{ color: '#e8d9bd', level: 0.6 }} />
          {/* Bobler i det aktive glasset */}
          {g.active && (
            <g fill="#fffdf8" stroke={INK} strokeWidth="0.8">
              <circle className="cel-anim cel-rise" cx="-6" cy="40" r="1.8" />
              <circle className="cel-anim cel-rise cel-rise--2" cx="4" cy="44" r="1.5" />
              <circle className="cel-anim cel-rise cel-rise--3" cx="9" cy="38" r="1.3" />
            </g>
          )}
          {/* Ballong over toppen — stored hos gjæren som bobler */}
          {g.active ? (
            <g transform="translate(0, -14)">
              <ElasticInflate>
                <path d="M 0 6 q -9 -2 -9 -10 q 0 -9 9 -9 q 9 0 9 9 q 0 8 -9 10" fill="#e8a0a0" stroke={INK} strokeWidth="1.6" />
              </ElasticInflate>
            </g>
          ) : (
            <g transform="translate(0, -10)">
              <path d="M 0 8 q -6 -2 -6 -7 q 0 -6 6 -6 q 6 0 6 6 q 0 5 -6 7" fill="#e8a0a0" opacity="0.5" stroke={INK} strokeWidth="1.4" />
            </g>
          )}
          {/* Tagfarge: varm/lunken/kald */}
          <rect x="-14" y="52" width="28" height="8" rx="3" fill={g.tag} stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
      {/* Termometer-symbol varmt */}
      <g transform="translate(50, 24)">
        <rect x="-3" y="-8" width="6" height="12" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.2" />
        <circle cy="6" r="3.4" fill="#c2552f" stroke={INK} strokeWidth="1.2" />
      </g>
      <g transform="translate(170, 24)">
        <path d="M 0 -8 V 6 M -5 -4 L 5 2 M -5 2 L 5 -4" stroke="#3b6ea5" strokeWidth="2" strokeLinecap="round" />
      </g>
    </CelFrame>
  );
}

/** 96. Lavendel-pose — naturlig deodorant. */
export function CelLavendelPose() {
  return (
    <CelFrame>
      <GroundShadow rx={48} cx={110} cy={134} />
      {/* Stoffpose */}
      <path d="M 76 66 q 34 -10 68 0 l -8 62 q -26 8 -52 0 Z" fill="#f3ecd9" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 76 66 q 34 -10 68 0 l -2 12 q -32 -8 -64 0 Z" fill="#e8d9bd" stroke={INK} strokeWidth="1.4" />
      {/* Snor i halsen */}
      <path d="M 74 78 q 36 -10 72 0" stroke="#c2552f" strokeWidth="2.4" fill="none" />
      {/* Lavendel-grener som stikker opp */}
      {[
        { x: 92, r: -14 },
        { x: 110, r: 0 },
        { x: 128, r: 14 },
      ].map((s, i) => (
        <g key={i} transform={`translate(${s.x}, 58) rotate(${s.r})`}>
          <path d="M 0 12 L 0 -18" stroke="#5f8266" strokeWidth="2" strokeLinecap="round" />
          <g fill="#7c6bb0" stroke={INK} strokeWidth="1">
            <ellipse cy="-20" rx="4" ry="6" />
            <ellipse cy="-12" rx="3.4" ry="5" />
            <ellipse cy="-5" rx="3" ry="4.4" />
          </g>
          <path d="M 0 2 q -7 -2 -9 -8" stroke="#5f8266" strokeWidth="1.6" fill="none" />
        </g>
      ))}
      {/* Duft-spiraler */}
      <g stroke="#c9ced4" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 84 34 q -4 -6 0 -11" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 110 28 q -4 -6 0 -11" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 136 34 q -4 -6 0 -11" />
      </g>
      {/* Skap-hjørne som kontekst */}
      <path d="M 30 128 h 160" stroke="#c89b6a" strokeWidth="5" strokeLinecap="round" />
    </CelFrame>
  );
}

/** 97. Vannplanter — oksygen fra undersiden. */
export function CelVannplanter() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={138} />
      <g transform="translate(110, 62)">
        <IsometricJar rimRx={26} h={74} liquid={{ color: '#bcd9e6', level: 0.85 }} />
      </g>
      {/* Elodea-stengler */}
      <g stroke="#4a6b52" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path className="cel-anim cel-tint" style={{ animationDuration: '7s' }} d="M 100 130 q -4 -30 2 -58" />
        <path className="cel-anim cel-tint cel-tint--2" style={{ animationDuration: '8s' }} d="M 118 132 q 4 -28 -2 -56" />
      </g>
      {/* Bladrader på stenglene */}
      <g stroke="#5f8266" strokeWidth="1.8" strokeLinecap="round">
        <path d="M 99 118 l -8 -5 M 100 104 l -8 -5 M 101 90 l -8 -5 M 102 78 l -7 -4" />
        <path d="M 119 120 l 8 -5 M 118 106 l 8 -5 M 117 92 l 8 -5 M 116 80 l 7 -4" />
      </g>
      {/* Oksygenbobler fra bladene */}
      <g fill="#eaf3f6" stroke={INK} strokeWidth="0.8">
        <circle className="cel-anim cel-rise" cx="92" cy="112" r="2" />
        <circle className="cel-anim cel-rise cel-rise--2" cx="90" cy="98" r="1.7" />
        <circle className="cel-anim cel-rise cel-rise--3" cx="126" cy="106" r="2" />
        <circle className="cel-anim cel-rise cel-rise--2" cx="128" cy="92" r="1.6" />
      </g>
      {/* Sol som driver fotosyntesen */}
      <g transform="translate(184, 34)">
        <CelShadedSun r={11} />
      </g>
    </CelFrame>
  );
}

/** 98. Bladårer — årenettet i et blad. */
export function CelBladArer() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={136} />
      {/* Vannbeger med farge */}
      <g transform="translate(150, 74)">
        <IsometricBeaker rimRx={24} h={58} liquid={{ color: '#c9a3d0', level: 0.7 }} />
      </g>
      {/* Bladet nedsenket i farget vann + halvparten i luft */}
      <g transform="translate(96, 92) rotate(-24)">
        <path d="M 0 -44 q 26 18 26 46 q 0 22 -26 34 q -26 -12 -26 -34 q 0 -28 26 -46" fill="#7fb069" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        {/* Hovedåre + sidesårer */}
        <g fill="none" stroke="#c2552f" strokeWidth="1.8" strokeLinecap="round">
          <path d="M 0 -40 L 0 34" />
          <path className="cel-anim cel-tint" d="M 0 -28 q 10 2 16 10 M 0 -28 q -10 2 -16 10" />
          <path className="cel-anim cel-tint cel-tint--2" d="M 0 -8 q 12 2 19 12 M 0 -8 q -12 2 -19 12" />
          <path className="cel-anim cel-tint cel-tint--3" d="M 0 12 q 9 2 14 9 M 0 12 q -9 2 -14 9" />
        </g>
        {/* Stilk */}
        <path d="M 0 34 L 2 46" stroke="#5f8266" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Farget vann som klatrer i årene — piler */}
      <CapillaryFlow slow>
        <circle cx="60" cy="120" r="2" fill="#c9a3d0" />
      </CapillaryFlow>
    </CelFrame>
  );
}

/** 99. Bladkromatografi — gjemte farger i bladene. */
export function CelBladkromatografi() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={136} />
      {/* Glass med sprit */}
      <g transform="translate(66, 76)">
        <IsometricGlass rimRx={22} rimRy={7.5} h={58} liquid={{ color: '#e8e4d8', level: 0.5 }} />
      </g>
      {/* Fargefilter-strip som henger i glasset */}
      <g transform="translate(66, 46)">
        <rect x="-7" y="0" width="14" height="70" rx="2" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        {/* Skilte fargestriper */}
        <rect className="cel-anim cel-tint" x="-5" y="14" width="10" height="6" fill="#3e6b34" />
        <rect className="cel-anim cel-tint cel-tint--2" x="-5" y="24" width="10" height="5" fill="#7fb069" />
        <rect className="cel-anim cel-tint cel-tint--3" x="-5" y="33" width="10" height="5" fill="#e9c46a" />
        <rect className="cel-anim cel-tint" x="-5" y="42" width="10" height="4" fill="#b9791f" />
      </g>
      {/* Blyant som holder stripen */}
      <path d="M 50 40 h 32" stroke="#e9c46a" strokeWidth="4" strokeLinecap="round" />
      <path d="M 82 40 l 6 0" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* Knust blad med sprit-kruke */}
      <g transform="translate(150, 100)">
        <path d="M 0 -12 q 14 4 14 16 q -14 6 -26 0 q 0 -12 12 -16" fill="#5f8266" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 0 -10 L 8 4" stroke="#c2552f" strokeWidth="1.6" />
      </g>
      {/* Morter/pestel? — enkle stener */}
      <g transform="translate(178, 60) rotate(16)">
        <rect x="-4" y="-14" width="8" height="26" rx="3" fill="#c89b6a" stroke={INK} strokeWidth="1.4" />
      </g>
    </CelFrame>
  );
}

/** 100. Barsnål vs. løv — to måter å leve på. */
export function CelBarsnaalVsLov() {
  return (
    <CelFrame>
      <GroundShadow rx={76} cx={110} cy={136} />
      {/* Venstre: granutskyte med nåler */}
      <g transform="translate(64, 96)">
        <path d="M 0 30 L 0 -26" stroke="#6b4423" strokeWidth="3.4" strokeLinecap="round" />
        <g stroke="#4a6b52" strokeWidth="2.6" strokeLinecap="round">
          <path d="M 0 -24 l -14 -6 M 0 -24 l 14 -6 M 0 -14 l -16 -4 M 0 -14 l 16 -4 M 0 -4 l -17 -3 M 0 -4 l 17 -3 M 0 6 l -16 -2 M 0 6 l 16 -2" />
        </g>
        {/* Vanndråpe på nåla — perler av */}
        <circle className="cel-anim cel-tint" cx="-15" cy="-29" r="2.6" fill="#9ec7d8" stroke={INK} strokeWidth="0.8" />
        <text y="46" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">barsnål</text>
      </g>
      {/* Høyre: løvblad */}
      <g transform="translate(156, 96)">
        <path d="M 0 30 L 0 -8" stroke="#6b4423" strokeWidth="3" strokeLinecap="round" />
        <path d="M 0 -34 q 22 14 22 32 q 0 16 -22 24 q -22 -8 -22 -24 q 0 -18 22 -32" fill="#7fb069" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d="M 0 -30 L 0 20" stroke="#5f8266" strokeWidth="1.6" />
        {/* Større vannflate — mer fordamping */}
        <path d="M -8 -18 q 8 -4 16 0 q -8 6 -16 0" fill="#9ec7d8" opacity="0.7" stroke={INK} strokeWidth="0.8" />
        <text y="46" textAnchor="middle" fontSize="9" fill={INK} fontFamily="inherit" opacity="0.7">løv</text>
      </g>
      {/* VS i midten */}
      <text x="110" y="86" textAnchor="middle" fontSize="14" fill="#c2552f" fontFamily="inherit" fontWeight="bold">VS</text>
    </CelFrame>
  );
}

export const CEL_BATCH7: Record<string, () => ReactElement> = {
  'arestids-hjul': CelArestidsHjul,
  'fuglemate': CelFuglemate,
  'sopeballer': CelSopeballer,
  'kanel-og-pepper': CelKanelOgPepper,
  'eple-modning': CelEpleModning,
  'urter-i-vinduet': CelUrterIVinduet,
  'gjaer-i-temp': CelGjaerOTemperatur,
  'lavendel-pose': CelLavendelPose,
  'vannplanter': CelVannplanter,
  'bladsnor': CelBladArer,
  'bladkromatografi': CelBladkromatografi,
  'barsnaal': CelBarsnaalVsLov,
};