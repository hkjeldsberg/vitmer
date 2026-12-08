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
  IsometricTub,
} from '../kit/Vessels';
import { CelShadedSparkle } from '../kit/Props';
import {
  BuoyantBob,
  CapillaryFlow,
  EffervescentBubbles,
  SparkleTwinkle,
} from '../kit/Motion';

/**
 * Cel-batch 2: forsøk 13–26. Samme kit-språk som batch 1
 * (viewBox 0 0 220 150, blenk #362B23, cel-bånd, hover-fysikk).
 */

const detail = { stroke: INK, strokeWidth: 1, opacity: 0.7, fill: 'none' } as const;

function CelFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 220 150" className="cel-scene h-full w-full" role="presentation" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

/** 13. Fargeskift med rødkål — fiolett kålvæske som skifter med dråper. */
export function CelRodkal() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={134} />
      <g transform="translate(110, 74)">
        <IsometricBeaker rimRx={26} h={60} liquid={{ color: '#7c6bb0', level: 0.7 }} />
      </g>
      {/* Fargeskift: rosa (eddik) og grønn (natron) som bløter inn */}
      <clipPath id="cel-rodkalClip">
        <rect x="86" y="88" width="48" height="40" rx="8" />
      </clipPath>
      <g clipPath="url(#cel-rodkalClip)">
        <circle className="cel-anim cel-tint" cx="98" cy="104" r="11" fill="#e8a0a0" />
        <circle className="cel-anim cel-tint cel-tint--2" cx="122" cy="110" r="10" fill="#7fb069" />
      </g>
      {/* To dipper: eddik og natron */}
      <g transform="translate(72, 44) rotate(18)">
        <path d="M -3 -12 L -3 6 L 0 12 L 3 6 L 3 -12 Z" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -5 -18 q 5 -7 10 0 l -1.5 6 h -7 Z" fill="#e9c46a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <circle className="cel-anim cel-drip" cx="76" cy="62" r="2.6" fill="#e9c46a" />
      <g transform="translate(148, 44) rotate(-18)">
        <path d="M -3 -12 L -3 6 L 0 12 L 3 6 L 3 -12 Z" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -5 -18 q 5 -7 10 0 l -1.5 6 h -7 Z" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <circle className="cel-anim cel-drip cel-drip--2" cx="144" cy="62" r="2.6" fill="#3b6ea5" />
    </CelFrame>
  );
}

/** 14. Tørr duk i et vått glass — duk inne i opp-ned-glass under vann. */
export function CelTorrDuke() {
  return (
    <CelFrame>
      <GroundShadow rx={70} cx={110} cy={136} />
      <g transform="translate(110, 88)">
        <IsometricTub w={136} d={22} h={44} liquid={{ color: '#9ec7d8', level: 0.85 }} />
      </g>
      {/* Opp-ned-glass med tørr duk klemt inne */}
      <g transform="translate(110, 118) rotate(180)">
        <IsometricGlass rimRx={19} rimRy={7} h={40} taper={2} />
      </g>
      {/* Tørrserveitt nedi glassbunnen (nå øverst) */}
      <g transform="translate(110, 92)">
        <path d="M -10 4 q 4 -8 10 -6 q 8 -3 10 6 q -10 6 -20 0" fill="#fffdf8" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -6 1 q 5 -3 12 -1" {...detail} />
      </g>
      {/* Bobler som stikker av under kanten */}
      <g transform="translate(110, 116) scale(0.5)">
        <EffervescentBubbles color="#eaf3f6" count={5} bottom={-18} cx={0} r={6} />
      </g>
      <circle className="cel-anim cel-rise cel-rise--2" cx="94" cy="102" r="3" fill="#eaf3f6" opacity="0.9" />
      <circle className="cel-anim cel-rise cel-rise--3" cx="128" cy="104" r="2.4" fill="#eaf3f6" opacity="0.9" />
    </CelFrame>
  );
}

/** 15. Regnbue på veggen fra en CD — spinner med glans og regnbueue. */
export function CelCdRegnbue() {
  return (
    <CelFrame>
      <GroundShadow rx={52} cx={88} cy={128} />
      {/* CD i skrått 3/4-perspektiv */}
      <g transform="translate(84, 92) rotate(-14)">
        <ellipse rx="42" ry="26" fill="#c9ced4" stroke={INK} strokeWidth={INK_W} />
        <ellipse rx="42" ry="26" fill="none" stroke="#fff" strokeWidth="1" opacity="0.4" transform="scale(0.86)" />
        {/* Regnbue-glans på baksiden */}
        <g fill="none" strokeWidth="4" opacity="0.75">
          <path d="M -30 8 A 36 22 0 0 1 -6 -20" stroke="#c2552f" />
          <path d="M -20 14 A 38 24 0 0 1 14 -18" stroke="#e9c46a" />
          <path d="M -8 18 A 38 24 0 0 1 28 -8" stroke="#4a6b52" />
          <path d="M 6 20 A 38 24 0 0 1 36 6" stroke="#3b6ea5" />
        </g>
        <ellipse rx="7" ry="4.5" fill="#f3efe6" stroke={INK} strokeWidth="1.6" />
        <path d="M -30 -10 A 34 20 0 0 1 -10 -20" stroke="#fff" strokeWidth="3" opacity="0.55" fill="none" strokeLinecap="round" />
      </g>
      {/* Lysstråle mot vegg + regnbue som tegner seg */}
      <path d="M 118 78 L 150 52" stroke="#f6e9c8" strokeWidth="4" strokeLinecap="round" />
      <g fill="none" strokeWidth="3.2" strokeLinecap="round">
        <path className="cel-anim cel-draw" d="M 150 52 q 24 6 44 22" stroke="#c2552f" />
        <path className="cel-anim cel-draw cel-draw--2" d="M 148 60 q 26 6 44 22" stroke="#e9c46a" />
        <path className="cel-anim cel-draw cel-draw--3" d="M 146 68 q 26 6 44 22" stroke="#3b6ea5" />
      </g>
      <g transform="translate(196, 40)">
        <SparkleTwinkle>
          <CelShadedSparkle r={4} />
        </SparkleTwinkle>
      </g>
    </CelFrame>
  );
}

/** 16. Ballongen som bøyer vannet — statisk ladning bøyer strålen. */
export function CelStatiskBallong() {
  return (
    <CelFrame>
      <GroundShadow rx={60} cx={110} cy={134} />
      {/* Ballong gnettet mot hår */}
      <g transform="translate(62, 62)">
        <ElasticHold>
          <ellipse rx="15" ry="19" fill="#c2552f" stroke={INK} strokeWidth={INK_W} />
          <path d="M -3.5 18.5 L 3.5 18.5 L 0 23 Z" fill="#9a3f20" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M -9 -8 A 12 15 0 0 1 -3 -14.5" stroke="#fff" strokeWidth="3" opacity="0.55" fill="none" strokeLinecap="round" />
        </ElasticHold>
      </g>
      {/* Hårtuster som reiser seg mot ballongen */}
      <g stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.7">
        <path d="M 44 118 q -4 -10 -2 -16" fill="none" />
        <path d="M 52 120 q -1 -11 2 -17" fill="none" />
        <path d="M 60 121 q 2 -11 6 -16" fill="none" />
        <path d="M 68 119 q 5 -9 9 -13" fill="none" />
      </g>
      {/* Bøyd vannstråle */}
      <path d="M 158 34 q -6 40 -34 52" stroke="#9ec7d8" strokeWidth="5" fill="none" strokeLinecap="round" />
      <CapillaryFlow slow>
        <path d="M 158 34 q -6 40 -34 52" stroke="#eaf3f6" strokeWidth="2" fill="none" />
      </CapillaryFlow>
      {/* Papirbiter som løftes opp */}
      <g className="cel-anim cel-twinkle" transform="translate(112, 104)">
        <rect x="-4" y="-3" width="8" height="6" rx="1" fill="#fffdf8" stroke={INK} strokeWidth="1.2" transform="rotate(-18)" />
      </g>
      <g className="cel-anim cel-twinkle cel-twinkle--2" transform="translate(96, 92)">
        <rect x="-3.4" y="-2.6" width="7" height="5" rx="1" fill="#fffdf8" stroke={INK} strokeWidth="1.2" transform="rotate(24)" />
      </g>
      <g className="cel-anim cel-twinkle cel-twinkle--3" transform="translate(124, 88)">
        <rect x="-3" y="-2.2" width="6" height="4.5" rx="1" fill="#fffdf8" stroke={INK} strokeWidth="1.2" transform="rotate(-30)" />
      </g>
    </CelFrame>
  );
}

/** Hold-prop: enkel wrapper så ballongen får egen class. */
function ElasticHold({ children }: { children: React.ReactNode }) {
  return <g className="cel-anim cel-inflate">{children}</g>;
}

/** 17. Egget som flyter i saltvann — to glass, ferskvann vs. saltvann. */
export function CelEggetISaltvann() {
  return (
    <CelFrame>
      <GroundShadow rx={80} cx={110} cy={136} />
      {/* Glass 1: ferskvann — egget på bunnen */}
      <g transform="translate(62, 84)">
        <IsometricGlass rimRx={21} rimRy={7} h={50} taper={3} liquid={{ color: '#bcd9e6', level: 0.75 }} />
      </g>
      <g transform="translate(62, 122)">
        <ellipse rx="8" ry="10.5" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
        <path d="M -4 -6 A 7 8 0 0 1 -0.5 -8.5" stroke="#fff" strokeWidth="1.6" opacity="0.9" fill="none" strokeLinecap="round" />
      </g>
      {/* Glass 2: saltvann — egget flyter */}
      <g transform="translate(158, 84)">
        <IsometricGlass rimRx={21} rimRy={7} h={50} taper={3} liquid={{ color: '#9ec7d8', level: 0.75 }} />
      </g>
      <g transform="translate(158, 96)">
        <BuoyantBob>
          <ellipse rx="8" ry="10.5" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
          <path d="M 4 6 A 7 8 0 0 0 7 -1" stroke="#b9791f" strokeWidth="1.6" opacity="0.4" fill="none" />
        </BuoyantBob>
      </g>
      {/* Salt som strøs ned i glass 2 */}
      <g transform="translate(158, 44)">
        <path d="M -14 0 q 14 -8 28 0 l -4 8 h -20 Z" fill="#c9ced4" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} className={`cel-anim cel-drip${i ? ` cel-drip--${i + 1}` : ''}`} cx={150 + i * 5} cy="56" r="1.5" fill="#fffdf8" stroke={INK} strokeWidth="0.6" />
      ))}
      {/* Merkelapper */}
      <text x="62" y="146" textAnchor="middle" fontSize="9" fill={INK} opacity="0.65" fontFamily="inherit">ferskvann</text>
      <text x="158" y="146" textAnchor="middle" fontSize="9" fill={INK} opacity="0.65" fontFamily="inherit">saltvann</text>
    </CelFrame>
  );
}

/** 18. Bønnepille i glass — røtter som vokser bak tørkepapir. */
export function CelBonnespirer() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={136} />
      <g transform="translate(110, 66)">
        <IsometricGlass rimRx={26} rimRy={8} h={64} taper={3} />
      </g>
      {/* Fuktig tørkepapir inne i glasset */}
      <path d="M 92 74 q 18 -6 36 0 l -3 50 h -30 Z" fill="#f3ecd9" opacity="0.8" stroke={INK} strokeWidth="1.2" />
      <path d="M 98 80 q 1 20 0 40 M 122 80 q -1 20 0 40" {...detail} opacity="0.4" />
      {/* Bønne på midten */}
      <ellipse cx="110" cy="92" rx="6" ry="8" fill="#a9763f" stroke={INK} strokeWidth="1.6" />
      {/* Skudd oppover */}
      <path d="M 110 84 q -1 -10 2 -16" stroke="#4a6b52" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path className="cel-anim cel-draw" d="M 112 68 q 8 -6 12 0 q -8 4 -12 0" fill="#7fb069" stroke={INK} strokeWidth="1.2" />
      {/* Røtter som vokser nedover */}
      <g stroke="#e8d9bd" strokeWidth="2" fill="none" strokeLinecap="round">
        <path className="cel-anim cel-draw" d="M 110 100 q -2 14 -6 24" />
        <path className="cel-anim cel-draw cel-draw--2" d="M 110 100 q 3 14 8 22" />
        <path className="cel-anim cel-draw cel-draw--3" d="M 110 100 q 0 16 -1 26" />
      </g>
    </CelFrame>
  );
}

/** 19. Insekt hotell i hagen — eske med huler, rør og strå. */
export function CelInsektHotell() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={134} />
      {/* Eske i 3/4-perspektiv */}
      <path d="M 66 60 L 66 128 L 154 128 L 154 60 Z" fill="#c89b6a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 154 60 L 164 52 L 164 120 L 154 128 Z" fill="#a9763f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <path d="M 66 60 L 76 52 L 164 52 L 154 60 Z" fill="#e8d9bd" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Hull og rom: rører, strå og tunnelbitar */}
      <g stroke={INK} strokeWidth="1.6">
        <circle cx="84" cy="76" r="7" fill="#8a5a2b" />
        <circle cx="106" cy="74" r="5" fill="#6b4423" />
        <circle cx="130" cy="78" r="8" fill="#8a5a2b" />
        <circle cx="86" cy="100" r="5" fill="#6b4423" />
        <circle cx="110" cy="98" r="8" fill="#8a5a2b" />
        <circle cx="136" cy="104" r="5" fill="#6b4423" />
      </g>      <g stroke="#d9b45f" strokeWidth="2.6" strokeLinecap="round">
        <path d="M 100 112 h 8 M 112 114 h 7 M 124 111 h 8" />
        <path d="M 78 118 h 8 M 90 120 h 7" />
      </g>
      {/* Takhatt av tunnelkarmer */}
      <path d="M 60 52 L 110 32 L 160 52" fill="#5f8266" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Bi i sving */}
      <g transform="translate(178, 66)">
        <BuoyantBob variant={3}>
          <ellipse rx="7" ry="5" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
          <path d="M -2 -4.6 v 9.2 M 1.5 -4.9 v 9.8" stroke={INK} strokeWidth="1.8" />
          <circle cx="6" cy="-1" r="1" fill={INK} />
          <ellipse cx="-1" cy="-6" rx="5" ry="2.6" fill="#eaf3f6" stroke={INK} strokeWidth="1.2" opacity="0.9" />
        </BuoyantBob>
      </g>
    </CelFrame>
  );
}

/** 20. Is som flyter — isbrikke som løftes med snor og salt. */
export function CelIsenSomFlyter() {
  return (
    <CelFrame>
      <GroundShadow rx={56} cx={110} cy={136} />
      <g transform="translate(110, 80)">
        <IsometricBowl rimRx={48} rimRy={15} h={38} liquid={{ color: '#9ec7d8', level: 0.7 }} />
      </g>
      {/* Isbrikke som flyter */}
      <g transform="translate(110, 94)">
        <BuoyantBob>
          <rect x="-14" y="-8" width="28" height="16" rx="4" fill="#eaf3f6" stroke={INK} strokeWidth="1.8" />
          <path d="M -10 -4 h 8 M 2 2 h 8" stroke="#fff" strokeWidth="2" opacity="0.9" strokeLinecap="round" />
          <path d="M 8 -8 L 14 -8 L 14 8 L 8 8 Z" fill="#bcd9e6" opacity="0.6" />
        </BuoyantBob>
      </g>
      {/* Snor lagt over isen, ender henger opp av vannet */}
      <path d="M 74 84 q 36 -12 72 0" stroke="#8a5a2b" strokeWidth="2" fill="none" />
      <path d="M 74 84 q -4 10 -2 18 M 146 84 q 4 10 2 18" stroke="#8a5a2b" strokeWidth="2" fill="none" />
      {/* Salt-korn på kontaktstedet */}
      <g fill="#fffdf8" stroke={INK} strokeWidth="0.6">
        <circle cx="104" cy="86" r="1.4" />
        <circle cx="112" cy="88" r="1.2" />
        <circle cx="119" cy="86" r="1.4" />
      </g>
      <g transform="translate(186, 46)">
        <SparkleTwinkle variant={2}>
          <CelShadedSparkle r={3.5} fill="#bcd9e6" />
        </SparkleTwinkle>
      </g>
    </CelFrame>
  );
}

/** 21. Usynlig blekk — beskjeden dukker opp når paper varmes. */
export function CelUsynligBlekk() {
  return (
    <CelFrame>
      <GroundShadow rx={62} cx={110} cy={130} />
      {/* Ark i skrått */}
      <g transform="translate(110, 92) rotate(-6)">
        <rect x="-48" y="-30" width="96" height="60" rx="4" fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
        <path d="M -38 -16 h 50 M -38 -4 h 62 M -38 8 h 40" stroke={INK} strokeWidth="1" opacity="0.2" />
        {/* Hemmelig melding som blottlegges */}
        <path className="cel-anim cel-draw" d="M -28 18 q 10 -14 20 0 q 10 14 20 0 q 10 -14 20 0" stroke="#c2552f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
      {/* Varme-bølger fra jernet under */}
      <g stroke="#e8923a" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8">
        <path className="cel-anim cel-tint" d="M 78 132 q 4 -8 0 -14" />
        <path className="cel-anim cel-tint cel-tint--2" d="M 110 134 q 4 -8 0 -14" />
        <path className="cel-anim cel-tint cel-tint--3" d="M 142 132 q 4 -8 0 -14" />
      </g>
      {/* Sitron som skrives med */}
      <g transform="translate(166, 52) rotate(28)">
        <ellipse rx="11" ry="8" fill="#e9c46a" stroke={INK} strokeWidth="1.6" />
        <path d="M 8 -3 q 6 -4 9 -2" stroke="#4a6b52" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M -6 -3 A 8 6 0 0 1 0 -6" stroke="#fff" strokeWidth="2" opacity="0.55" fill="none" strokeLinecap="round" />
      </g>
      <circle className="cel-anim cel-drip" cx="162" cy="66" r="2.2" fill="#e9c46a" />
    </CelFrame>
  );
}

/** 22. Egen slime fra skolelim — seig tråd som strekkes. */
export function CelSlim() {
  return (
    <CelFrame>
      <GroundShadow rx={58} cx={110} cy={132} />
      <g transform="translate(110, 96)">
        <IsometricBowl rimRx={46} rimRy={15} h={32} liquid={{ color: '#7fb069', level: 0.55 }} />
      </g>
      {/* Slime som strekkes opp og henger seg */}
      <path d="M 104 90 q -2 18 4 30 q 4 8 10 2" stroke="#7fb069" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M 104 90 q -2 18 4 30 q 4 8 10 2" stroke="#5f8266" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      <g transform="translate(118, 124)">
        <ellipse rx="7" ry="5" fill="#7fb069" stroke={INK} strokeWidth="1.6" />
        <path d="M -3 -2 q 3 -2 6 0" stroke="#fff" strokeWidth="1.4" opacity="0.7" fill="none" />
      </g>
      {/* Dråpe som irret gliter */}
      <g className="cel-anim cel-twinkle" transform="translate(126, 118)">
        <CelShadedSparkle r={3} fill="#fffdf8" />
      </g>
      {/* Lim-rør og natron-dåse i bakgrunnen */}
      <g transform="translate(52, 96)">
        <rect x="-8" y="-20" width="16" height="34" rx="3" fill="#e8d9bd" stroke={INK} strokeWidth="1.6" />
        <rect x="-8" y="-24" width="16" height="6" rx="2" fill="#c2552f" stroke={INK} strokeWidth="1.4" />
        <rect x="-4" y="-10" width="8" height="14" rx="1" fill="#fffdf8" stroke={INK} strokeWidth="1" opacity="0.8" />
      </g>
      <g transform="translate(170, 104)">
        <rect x="-10" y="-14" width="20" height="26" rx="3" fill="#3b6ea5" stroke={INK} strokeWidth="1.6" />
        <text x="0" y="3" textAnchor="middle" fontSize="7" fill="#fffdf8" fontFamily="inherit">Na</text>
      </g>
    </CelFrame>
  );
}

/** 23. Blomster som endrer farge — hvit blomster i farget vann. */
export function CelFargedeBlomster() {
  return (
    <CelFrame>
      <GroundShadow rx={46} cx={110} cy={136} />
      <g transform="translate(110, 92)">
        <IsometricGlass rimRx={20} rimRy={7} h={42} taper={3} liquid={{ color: '#a05fb8', level: 0.7 }} />
      </g>
      {/* Stengel og hvit blomst */}
      <path d="M 110 96 q -2 -22 0 -34" stroke="#4a6b52" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 110 82 q -10 -2 -14 -10 q 10 0 14 6" fill="#5f8266" stroke={INK} strokeWidth="1.2" />
      <g transform="translate(110, 52)">
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          return (
            <g key={i}>
              <ellipse
                cx={Math.cos(a) * 10}
                cy={Math.sin(a) * 10}
                rx="7.5"
                ry="5.5"
                transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 10} ${Math.sin(a) * 10})`}
                fill="#fffdf8"
                stroke={INK}
                strokeWidth="1.6"
              />
              {/* Farge som bløter utover i kronbladene */}
              <ellipse
                className={`cel-anim cel-tint${i === 1 ? ' cel-tint--2' : i === 3 ? ' cel-tint--3' : ''}`}
                cx={Math.cos(a) * 10}
                cy={Math.sin(a) * 10}
                rx="7.5"
                ry="5.5"
                transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 10} ${Math.sin(a) * 10})`}
                fill="#a05fb8"
              />
            </g>
          );
        })}
        <circle r="5" fill="#e9c46a" stroke={INK} strokeWidth="1.4" />
      </g>
    </CelFrame>
  );
}

/** 24. Gurkemeie som fargevarslingsmaskin — gul → rød → gul. */
export function CelGurkemeie() {
  return (
    <CelFrame>
      <GroundShadow rx={80} cx={110} cy={136} />
      {/* Tre glass: gul, rød (natron), gul (eddik) */}
      {[
        { x: 50, c: '#e9c46a' },
        { x: 110, c: '#c2552f' },
        { x: 170, c: '#e9c46a' },
      ].map((g, i) => (
        <g key={i} transform={`translate(${g.x}, 88)`}>
          <IsometricGlass rimRx={17} rimRy={6} h={44} taper={2.5} liquid={{ color: g.c, level: 0.55 }} />
        </g>
      ))}
      {/*piler/loop: fargevendingen rundt */}
      <CapillaryFlow slow>
        <path d="M 66 74 q 44 -26 88 0" stroke="#7c6bb0" strokeWidth="2.4" fill="none" />
      </CapillaryFlow>
      <path d="M 154 74 L 148 66 L 158 66 Z" fill="#7c6bb0" />
      {/* Dipper over midtglasset */}
      <g transform="translate(110, 40) rotate(0)">
        <path d="M -3 -12 L -3 6 L 0 12 L 3 6 L 3 -12 Z" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -5 -18 q 5 -7 10 0 l -1.5 6 h -7 Z" fill="#7c6bb0" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <circle className="cel-anim cel-drip" cx="110" cy="58" r="2.4" fill="#7c6bb0" />
    </CelFrame>
  );
}

/** 25. Egen lava-lampe — blobber som driver opp gjennom oljen. */
export function CelLavaLampe() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={136} />
      {/* Flaske som lampe */}
      <g transform="translate(110, 58)">
        <IsometricJar rimRx={22} h={72} liquid={{ color: '#e9c46a', level: 0.9 }} />
      </g>
      {/* Lokk på toppen */}
      <path d="M 98 56 q 12 -10 24 0 l -3 6 h -18 Z" fill="#c9ced4" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Lag: olje over vann */}
      <path d="M 92 84 q 18 5 36 0" stroke="#b9791f" strokeWidth="1.4" opacity="0.5" fill="none" />
      {/* Lava-bobber */}
      <clipPath id="cel-lavaClip">
        <path d="M 90 74 L 130 74 L 128 126 L 92 126 Z" />
      </clipPath>
      <g clipPath="url(#cel-lavaClip)" fill="#c2552f">
        <g className="cel-anim cel-lava">
          <path d="M 104 112 q 6 -2 8 4 q 6 4 0 8 q -8 4 -10 -2 q -4 -8 2 -10" stroke={INK} strokeWidth="1.4" />
        </g>
        <g className="cel-anim cel-lava cel-lava--2">
          <path d="M 116 96 q 5 -2 7 3 q 4 4 -1 7 q -7 3 -8 -3 q -2 -6 2 -7" stroke={INK} strokeWidth="1.4" />
        </g>
        <g className="cel-anim cel-lava cel-lava--3">
          <path d="M 98 92 q 4 -2 6 2 q 3 3 -1 5 q -6 3 -7 -2 q -1 -4 2 -5" stroke={INK} strokeWidth="1.4" />
        </g>
      </g>
      <path d="M 94 66 L 94 118" stroke="#fff" strokeWidth="3" opacity="0.4" strokeLinecap="round" />
    </CelFrame>
  );
}

/** 26. Væsker i lag — honning, vann, olje og farget vann. */
export function CelVaeskerILag() {
  return (
    <CelFrame>
      <GroundShadow rx={44} cx={110} cy={136} />
      <clipPath id="cel-lagClip">
        <path d="M 90 62 A 20 7 0 0 0 130 62 L 127 126 A 17 5.5 0 0 1 93 126 Z" />
      </clipPath>
      <g clipPath="url(#cel-lagClip)">
        <rect x="88" y="62" width="44" height="66" fill="#eaf3f6" />
        <rect x="88" y="70" width="44" height="22" fill="#3b6ea5" opacity="0.75" />
        <rect x="88" y="92" width="44" height="14" fill="#e9c46a" opacity="0.8" />
        <rect x="88" y="106" width="44" height="22" fill="#b9791f" opacity="0.85" />
        {/* Menisker i lagene */}
        <path d="M 90 70 h 40 M 90 92 h 40 M 90 106 h 40" stroke="#fff" strokeWidth="1.2" opacity="0.6" />
      </g>
      {/* Glassvegger */}
      <path d="M 90 62 A 20 7 0 0 0 130 62 L 127 126 A 17 5.5 0 0 1 93 126 Z" fill="none" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      <ellipse cx="110" cy="62" rx="20" ry="7" fill="none" stroke={INK} strokeWidth={INK_W} />
      <path d="M 94 70 L 95 118" stroke="#fff" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
      {/* Dipper som legger på det siste laget */}
      <g transform="translate(148, 44) rotate(-20)">
        <path d="M -3 -12 L -3 6 L 0 12 L 3 6 L 3 -12 Z" fill="#eaf3f6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M -5 -18 q 5 -7 10 0 l -1.5 6 h -7 Z" fill="#c2552f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <circle className="cel-anim cel-drip" cx="142" cy="60" r="2.6" fill="#c2552f" />
    </CelFrame>
  );
}

export const CEL_BATCH2: Record<string, () => ReactElement> = {
  'fargeskift-med-rodkal': CelRodkal,
  'torr-duke': CelTorrDuke,
  'cd-regnbue': CelCdRegnbue,
  'statisk-ballong': CelStatiskBallong,
  'egget-i-saltvann': CelEggetISaltvann,
  'bonnespirer-i-glass': CelBonnespirer,
  'insekt-hotell': CelInsektHotell,
  'isen-som-flyter': CelIsenSomFlyter,
  'usynlig-blekk': CelUsynligBlekk,
  'slim-med-lim': CelSlim,
  'fargede-blomster': CelFargedeBlomster,
  'gurkemeie-fargeskift': CelGurkemeie,
  'lava-lampe': CelLavaLampe,
  'vaesker-i-lag': CelVaeskerILag,
};