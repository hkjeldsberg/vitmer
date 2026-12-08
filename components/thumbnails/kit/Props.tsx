import { INK, INK_W } from './Vessels';

/**
 * Gjenbrukbare cel-shaded attributter (design/CEL_KIT.md §1.2):
 * skyer, former, gnister, sol og dipper. Harde cel-bånd: basefarge +
 * mørkere underskygge + hvit spekstral stripe. Tegner rundt ORIGo;
 * scenen plasserer med <g transform>.
 */

/** Puffete sky av overlappende sirkler med flat underskygge og topp-blenk. */
export function CelShadedCloud({ fill = '#fffdf8', scale = 1 }: { fill?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <g fill={fill} stroke={INK} strokeWidth={INK_W} strokeLinejoin="round">
        <circle cx="-20" cy="2" r="12" />
        <circle cx="0" cy="-6" r="16" />
        <circle cx="21" cy="2" r="12" />
        <rect x="-26" y="2" width="52" height="12" rx="6" />
      </g>
      {/* Mørkt cel-bånd under buken */}
      <path d="M -24 11 q 24 7 48 0" stroke={INK} strokeWidth="1" opacity="0.25" fill="none" />
      {/* Hvit topp-blenk */}
      <path d="M -8 -14 q 8 -4 16 0" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" fill="none" />
    </g>
  );
}

/** Cel-shadet flame med indre lys kjerne. */
export function CelShadedFlame({ outer = '#c2552f', inner = '#e9c46a' }: { outer?: string; inner?: string }) {
  return (
    <g>
      <path
        d="M 0 -16 C 7 -6 10 0 10 6 A 10 9 0 0 1 -10 6 C -10 0 -7 -6 0 -16 Z"
        fill={outer}
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      <path d="M 0 -7 C 4 -2 5.5 1.5 5.5 5 A 5.5 5 0 0 1 -5.5 5 C -5.5 1.5 -4 -2 0 -7 Z" fill={inner} />
      <path d="M -7.5 3 q -1.5 3 0 6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" fill="none" />
    </g>
  );
}

/** Firearmet gnist som blinker (bruk .cel-twinkle på <g>). */
export function CelShadedSparkle({ fill = '#e9c46a', r = 5 }: { fill?: string; r?: number }) {
  return (
    <path
      d={`M 0 ${-r} Q 1.4 -1.4 ${r} 0 Q 1.4 1.4 0 ${r} Q -1.4 1.4 ${-r} 0 Q -1.4 -1.4 0 ${-r} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth="1"
      strokeLinejoin="round"
    />
  );
}

/** Smilende sol (benchmark: super-skum-vulkan). Strålene kan rotere. */
export function CelShadedSun({ r = 14 }: { r?: number }) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return (
      <line
        key={i}
        x1={Math.cos(a) * (r + 4)}
        y1={Math.sin(a) * (r + 4)}
        x2={Math.cos(a) * (r + 9)}
        y2={Math.sin(a) * (r + 9)}
        stroke="#b9791f"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    );
  });
  return (
    <g>
      {rays}
      <circle r={r} fill="#e9c46a" stroke={INK} strokeWidth={INK_W} />
      {/* Mørkt cel-bånd nederst til høyre */}
      <path d={`M ${r * 0.75} ${r * 0.35} A ${r} ${r} 0 0 1 ${-r * 0.35} ${r * 0.8}`} stroke="#b9791f" strokeWidth="3" opacity="0.5" fill="none" />
      {/* Smil og kinn */}
      <circle cx={-r * 0.35} cy={-r * 0.15} r="1.5" fill={INK} />
      <circle cx={r * 0.35} cy={-r * 0.15} r="1.5" fill={INK} />
      <path d={`M ${-r * 0.35} ${r * 0.3} q ${r * 0.35} ${r * 0.3} ${r * 0.7} 0`} stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx={-r * 0.6} cy={r * 0.25} r="2" fill="#c2552f" opacity="0.35" />
      <circle cx={r * 0.6} cy={r * 0.25} r="2" fill="#c2552f" opacity="0.35" />
      {/* Spekstral topp */}
      <path d={`M ${-r * 0.55} ${-r * 0.55} q ${r * 0.3} ${-r * 0.25} ${r * 0.7} ${-r * 0.18}`} stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.55" fill="none" />
    </g>
  );
}

/** Pipettdipper med gumlibære og et dråpetipp under spissen. */
export function CelShadedDropper({ liquid = '#c2552f' }: { liquid?: string }) {
  return (
    <g>
      {/* Gumlibære */}
      <path d="M -5 -26 q 5 -8 10 0 l -1.5 8 h -7 Z" fill="#c2552f" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Glasrør */}
      <path d="M -3.5 -18 L -3.5 8 L 0 16 L 3.5 8 L 3.5 -18 Z" fill="#eaf3f6" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
      {/* Væske i røret */}
      <path d="M -2 -2 L -2 7 L 0 13 L 2 7 L 2 -2 Z" fill={liquid} opacity="0.85" />
      {/* Spestral stripe */}
      <line x1="-2" y1="-15" x2="-2" y2="5" stroke="#fff" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
    </g>
  );
}

/** Pekende finger (3/4-frame) — til å «poke» overflater med. */
export function CelShadedHand({ skin = '#e8b98a' }: { skin?: string }) {
  return (
    <g>
      {/* pekpeekser oppover */}
      <path
        d="M -3 14 L -3 -12 A 3.6 3.6 0 0 1 4.2 -12 L 4.2 0 L 12 2 Q 15 3.5 14.4 7 L 12.6 16 Q 12 19 8 19 L 1 19 Q -3 19 -3 14 Z"
        fill={skin}
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      {/* Mørkt cel-bånd langs høyre side */}
      <path d="M 9.5 3.5 L 11 16 Q 10.5 17.5 8 17.5" stroke={INK} strokeWidth="1" opacity="0.3" fill="none" />
      {/* Negl-blenk */}
      <path d="M -1.4 -10 q 2 -1.6 4 0" stroke="#fff" strokeWidth="1.4" opacity="0.55" fill="none" />
    </g>
  );
}