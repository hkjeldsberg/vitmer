import { useId } from 'react';

/**
 * Gjenbrukbare 2,5D-isometriske kar- og beholderprimitiver
 * (design/CEL_KIT.md). Felles språk: varm mørk brun blenk (#362B23),
 * harde cel-skyggebånd + hvite spekstrimer, indre clipPath så væske
 * og bobler holder seg inne i karet. Alle primitive tegnnes rundt
 * ORIGo i egen viewbox — scenen plasserer dem med en <g transform>.
 */

/** Felles blenk- og linjeverdi-er (CEL_KIT §1). */
export const INK = '#362B23';
export const INK_W = 1.8;

/** Skygge under gjenstand — varmt, mykt cast shadow. */
export function GroundShadow({ rx = 62, cx = 0, cy = 0 }: { rx?: number; cx?: number; cy?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.16} fill="#D8D0C0" opacity="0.6" />;
}

/** Indre detaldetalj-stroke (tynnere enn primary outline). */
const detail = { stroke: INK, strokeWidth: 1, opacity: 0.7, fill: 'none' } as const;

type Liquid = {
  /** Grunnfarge på væsken. */
  color: string;
  /** Mørkere cel-skyggeband. */
  shade?: string;
  /** 0–1 hvor fullt karet er. */
  level?: number;
};

/* ------------------------------------------------------------------ */
/* IsometricGlass — høyt drikkeglass, 3/4-frame                       */
/* ------------------------------------------------------------------ */

export function IsometricGlass({
  liquid,
  rimRx = 24,
  rimRy = 8,
  h = 64,
  taper = 4,
}: {
  liquid?: Liquid;
  rimRx?: number;
  rimRy?: number;
  h?: number;
  taper?: number;
}) {
  const id = useId();
  const botRx = rimRx - taper;
  const level = liquid?.level ?? 0;
  // Origo er på randen (topp); Kroppen går ned til y = h.
  const yLiquid = 2 + (h - 6) * (1 - level);
  const wAt = (y: number) => botRx + ((rimRx - botRx) * (h - y)) / h;
  return (
    <g>
      <clipPath id={`${id}clip`}>
        <path
          d={`M ${-rimRx} 0 A ${rimRx} ${rimRy} 0 0 0 ${rimRx} 0 L ${botRx} ${h} A ${botRx} ${botRx * 0.3} 0 0 1 ${-botRx} ${h} Z`}
        />
      </clipPath>
      {/* Væske inne i glasset */}
      {liquid && (
        <g clipPath={`url(#${id}clip)`}>
          <g>
            <rect
              x={-rimRx - 2}
              y={yLiquid}
              width={rimRx * 2 + 4}
              height={h + rimRy * 2}
              fill={liquid.color}
              opacity="0.9"
            />
            {/* Mørkt cel-bånd langs høyre side */}
            <rect x={rimRx - taper * 0.5 - 5} y={yLiquid} width={taper + 6} height={h} fill={liquid.shade ?? '#000'} opacity="0.12" />
            {/* Menisk — overflateellipse som følger væskeivået */}
            <ellipse
              cx="0"
              cy={yLiquid}
              rx={wAt(yLiquid) - 2}
              ry={4}
              fill={liquid.color}
              stroke="#fff"
              strokeWidth="1"
              opacity="0.55"
            />
          </g>
        </g>
      )}
      {/* Glasskropp: bakre kant + forside */}
      <path
        d={`M ${-rimRx} 0 A ${rimRx} ${rimRy} 0 0 0 ${rimRx} 0 L ${botRx} ${h} A ${botRx} ${botRx * 0.3} 0 0 1 ${-botRx} ${h} Z`}
        fill="#fff"
        opacity="0.14"
      />
      <path
        d={`M ${-rimRx} 0 A ${rimRx} ${rimRy} 0 0 0 ${rimRx} 0 L ${botRx} ${h} A ${botRx} ${botRx * 0.3} 0 0 1 ${-botRx} ${h} Z`}
        fill="none"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      {/* Rand med tykkelse */}
      <ellipse cx="0" cy="0" rx={rimRx} ry={rimRy} fill="none" stroke={INK} strokeWidth={INK_W} />
      <path d={`M ${-rimRx + 3} 0.5 A ${rimRx - 3} ${rimRy - 2.5} 0 0 1 ${rimRx - 3} 0.5`} {...detail} />
      {/* Spestral stripe langs venstre side */}
      <path
        d={`M ${-rimRx + 4} 6 L ${-botRx + 4} ${h - 8}`}
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.55"
        fill="none"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* IsometricBeaker — rett cilinderglas med hals og merkestreker       */
/* ------------------------------------------------------------------ */

export function IsometricBeaker({ liquid, rimRx = 22, h = 62 }: { liquid?: Liquid; rimRx?: number; h?: number }) {
  const id = useId();
  const ry = 7;
  const level = liquid?.level ?? 0;
  const yLiquid = ry + (h - ry * 2) * (1 - level);
  return (
    <g>
      <clipPath id={`${id}clip`}>
        <path d={`M ${-rimRx} 0 L ${-rimRx} ${h} A ${rimRx} ${ry} 0 0 0 ${rimRx} ${h} L ${rimRx} 0 Z`} />
      </clipPath>
      {liquid && (
        <g clipPath={`url(#${id}clip)`}>
          <rect x={-rimRx} y={yLiquid} width={rimRx * 2} height={h} fill={liquid.color} opacity="0.9" />
          <rect x={rimRx - 6} y={yLiquid} width={6} height={h} fill="#000" opacity="0.12" />
          <ellipse cx="0" cy={yLiquid + 1.5} rx={rimRx - 2} ry="3.4" fill={liquid.color} stroke="#fff" strokeWidth="1" opacity="0.55" />
        </g>
      )}
      <path d={`M ${-rimRx} 0 L ${-rimRx} ${h} A ${rimRx} ${ry} 0 0 0 ${rimRx} ${h} L ${rimRx} 0`} fill="#fff" opacity="0.14" stroke="none" />
      <path
        d={`M ${-rimRx} 0 L ${-rimRx} ${h} A ${rimRx} ${ry} 0 0 0 ${rimRx} ${h} L ${rimRx} 0`}
        fill="none"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      <ellipse cx="0" cy="0" rx={rimRx} ry={ry} fill="none" stroke={INK} strokeWidth={INK_W} />
      {/* Tute på venstre randside */}
      <path d={`M ${-rimRx} 0 q -6 -2 -8 -6`} fill="none" stroke={INK} strokeWidth={INK_W} strokeLinecap="round" />
      {/* Merkestreker */}
      <path d={`M ${rimRx - 9} ${h * 0.35} h -6 M ${rimRx - 9} ${h * 0.55} h -6 M ${rimRx - 9} ${h * 0.75} h -6`} {...detail} />
      <path d={`M ${-rimRx + 5} 6 L ${-rimRx + 5} ${h - 9}`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.55" fill="none" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* IsometricJar — vid masonjar/Norgesglass med skrurand               */
/* ------------------------------------------------------------------ */

export function IsometricJar({ liquid, lid = false, rimRx = 26, h = 62 }: { liquid?: Liquid; lid?: boolean; rimRx?: number; h?: number }) {
  const id = useId();
  const ry = 8;
  const neckRx = rimRx - 6;
  const level = liquid?.level ?? 0;
  const yLiquid = 20 + (h - 20 - ry) * (1 - level);
  return (
    <g>
      <clipPath id={`${id}clip`}>
        <path
          d={`M ${-neckRx} 14 Q ${-rimRx} 20 ${-rimRx} 30 L ${-rimRx} ${h} A ${rimRx} ${ry} 0 0 0 ${rimRx} ${h} L ${rimRx} 30 Q ${rimRx} 20 ${neckRx} 14 Z`}
        />
      </clipPath>
      {liquid && (
        <g clipPath={`url(#${id}clip)`}>
          <rect x={-rimRx} y={yLiquid} width={rimRx * 2} height={h} fill={liquid.color} opacity={liquid.level && level < 0.5 ? 0.7 : 0.9} />
          <rect x={rimRx - 7} y={yLiquid} width={7} height={h} fill="#000" opacity="0.12" />
          <ellipse cx="0" cy={yLiquid + 2} rx={rimRx - 3} ry="4" fill={liquid.color} stroke="#fff" strokeWidth="1" opacity="0.5" />
        </g>
      )}
      {/* Kropp */}
      <path
        d={`M ${-neckRx} 14 Q ${-rimRx} 20 ${-rimRx} 30 L ${-rimRx} ${h} A ${rimRx} ${ry} 0 0 0 ${rimRx} ${h} L ${rimRx} 30 Q ${rimRx} 20 ${neckRx} 14 Z`}
        fill="#fff"
        opacity="0.16"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      {/* Skrurand: hals + trådbånd */}
      <path d={`M ${-neckRx} 6 L ${-neckRx} 14 M ${neckRx} 6 L ${neckRx} 14`} stroke={INK} strokeWidth={INK_W} fill="none" />
      <ellipse cx="0" cy="6" rx={neckRx} ry="6" fill="#fff" opacity="0.2" stroke={INK} strokeWidth={INK_W} />
      <path d={`M ${-neckRx} 9.5 A ${neckRx} 5 0 0 1 ${neckRx} 9.5`} {...detail} />
      {lid && (
        <g>
          <ellipse cx="0" cy="4" rx={neckRx + 3} ry="6.5" fill="#e8b98a" stroke={INK} strokeWidth={INK_W} />
          <path d={`M ${-neckRx - 3} 4 L ${-neckRx - 3} 10 A ${neckRx + 3} 6 0 0 0 ${neckRx + 3} 10 L ${neckRx + 3} 4`} fill="#e8b98a" stroke={INK} strokeWidth={INK_W} strokeLinejoin="round" />
          <path d={`M ${-neckRx + 1} 1.5 A ${neckRx - 4} 4 0 0 1 ${neckRx - 8} 2.5`} stroke="#fff" strokeWidth="2" opacity="0.55" fill="none" strokeLinecap="round" />
        </g>
      )}
      <path d={`M ${-rimRx + 5} 32 L ${-rimRx + 5} ${h - 8}`} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" fill="none" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* IsometricFlask — Erlenmeyer-kjegle med innskåren hals              */
/* ------------------------------------------------------------------ */

export function IsometricFlask({ liquid, baseRx = 30, h = 58, neckRx = 9 }: { liquid?: Liquid; baseRx?: number; h?: number; neckRx?: number }) {
  const id = useId();
  const ry = 7;
  const neckTop = -h + 16;
  const level = liquid?.level ?? 0;
  const yLiquid = h - ry - (h - ry + neckTop + 16) * level * 0.85;
  const halfAt = (y: number) => {
    const t = (y - neckTop - 16) / (h - 16 - neckTop);
    return neckRx + (baseRx - neckRx) * Math.max(0, Math.min(1, t));
  };
  return (
    <g>
      <clipPath id={`${id}clip`}>
        <path
          d={`M ${-neckRx} ${neckTop} L ${-neckRx} ${-h + 26} Q ${-baseRx} ${h - 10} ${-baseRx} ${h} A ${baseRx} ${ry} 0 0 0 ${baseRx} ${h} Q ${baseRx} ${h - 10} ${neckRx} ${-h + 26} L ${neckRx} ${neckTop} Z`}
        />
      </clipPath>
      {liquid && (
        <g clipPath={`url(#${id}clip)`}>
          <rect x={-baseRx - 2} y={yLiquid} width={baseRx * 2 + 4} height={h} fill={liquid.color} opacity="0.9" />
          <path d={`M ${halfAt(yLiquid) - 6} ${yLiquid} L ${baseRx} ${h} L ${baseRx + 4} ${h} L ${halfAt(yLiquid) + 2} ${yLiquid} Z`} fill="#000" opacity="0.1" />
          <ellipse cx="0" cy={yLiquid + 1.5} rx={halfAt(yLiquid) - 1} ry="3.6" fill={liquid.color} stroke="#fff" strokeWidth="1" opacity="0.55" />
        </g>
      )}
      {/* Kropp */}
      <path
        d={`M ${-neckRx} ${neckTop} L ${-neckRx} ${-h + 26} Q ${-baseRx} ${h - 10} ${-baseRx} ${h} A ${baseRx} ${ry} 0 0 0 ${baseRx} ${h} Q ${baseRx} ${h - 10} ${neckRx} ${-h + 26} L ${neckRx} ${neckTop}`}
        fill="#fff"
        opacity="0.14"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      {/* Hale med rand */}
      <ellipse cx="0" cy={neckTop} rx={neckRx + 2} ry="3.5" fill="#fff" opacity="0.2" stroke={INK} strokeWidth={INK_W} />
      {/* Merkestreker */}
      <path d={`M ${baseRx - 14} ${h - 12} l -5 1 M ${baseRx - 20} ${h - 24} l -5 1`} {...detail} />
      <path
        d={`M ${-neckRx + 3} ${neckTop + 8} L ${-neckRx + 3} ${-h + 28} Q ${-baseRx + 9} ${h - 8} ${-baseRx + 7} ${h - 6}`}
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
        fill="none"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* IsometricBowl — bred skål med indre skyggebånd                     */
/* ------------------------------------------------------------------ */

export function IsometricBowl({ liquid, rimRx = 52, rimRy = 16, h = 34 }: { liquid?: Liquid; rimRx?: number; rimRy?: number; h?: number }) {
  const id = useId();
  const ry = 6;
  const level = liquid?.level ?? 0;
  const yLiquid = 4 + (h - 8) * (1 - level);
  return (
    <g>
      <clipPath id={`${id}clip`}>
        <path d={`M ${-rimRx} 0 Q ${-rimRx * 0.86} ${h} 0 ${h} Q ${rimRx * 0.86} ${h} ${rimRx} 0 Z`} />
      </clipPath>
      {/* Indre bunn av skål */}
      <path d={`M ${-rimRx} 0 Q ${-rimRx * 0.86} ${h} 0 ${h} Q ${rimRx * 0.86} ${h} ${rimRx} 0 Z`} fill="#fff" opacity="0.3" stroke="none" />
      {liquid && (
        <g clipPath={`url(#${id}clip)`}>
          <rect x={-rimRx} y={yLiquid} width={rimRx * 2} height={h} fill={liquid.color} opacity="0.92" />
          <rect x={rimRx - 9} y={yLiquid} width={9} height={h} fill="#000" opacity="0.1" />
        </g>
      )}
      {/* Menisk på overflaten */}
      {liquid && <ellipse cx="0" cy={yLiquid} rx={rimRx - 4} ry={rimRy - 5} fill={liquid.color} stroke="#fff" strokeWidth="1.2" opacity="0.55" />}
      {/* Indre vegg-skygge */}
      <path d={`M ${-rimRx + 3} 1 Q ${-rimRx * 0.8} ${h - 6} 0 ${h - 5}`} stroke={INK} strokeWidth="1" opacity="0.25" fill="none" />
      {/* Ytterside + kant */}
      <path
        d={`M ${-rimRx} 0 Q ${-rimRx * 0.86} ${h} 0 ${h} Q ${rimRx * 0.86} ${h} ${rimRx} 0`}
        fill="none"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      <ellipse cx="0" cy="0" rx={rimRx} ry={rimRy} fill="none" stroke={INK} strokeWidth={INK_W} />
      <ellipse cx="0" cy="0" rx={rimRx - 3.5} ry={rimRy - 3} {...detail} />
      {/* Spekstral stribe */}
      <path d={`M ${-rimRx + 6} 6 Q ${-rimRx * 0.72} ${h - 7} ${-rimRx * 0.38} ${h - 4}`} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" fill="none" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* IsometricPlate — flat tallerken (høy vinkel)                       */
/* ------------------------------------------------------------------ */

export function IsometricPlate({ liquid, rimRx = 56, rimRy = 20 }: { liquid?: Liquid; rimRx?: number; rimRy?: number }) {
  return (
    <g>
      {/* Kantens tykkelse */}
      <path
        d={`M ${-rimRx} 0 A ${rimRx} ${rimRy} 0 0 0 ${rimRx} 0 L ${rimRx} 4 A ${rimRx} ${rimRy} 0 0 1 ${-rimRx} 4 Z`}
        fill="#efe9dc"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      <ellipse cx="0" cy="0" rx={rimRx} ry={rimRy} fill="#fffdf8" stroke={INK} strokeWidth={INK_W} />
      <ellipse cx="0" cy="0" rx={rimRx - 9} ry={rimRy - 5} {...detail} />
      {liquid && <ellipse cx="0" cy="1" rx={rimRx - 12} ry={rimRy - 7.5} fill={liquid.color} opacity="0.9" stroke="#fff" strokeWidth="1.2" />}
      <path d={`M ${-rimRx + 8} -4 A ${rimRx - 12} ${rimRy - 8} 0 0 1 ${rimRx - 18} -8`} stroke="#fff" strokeWidth="2.5" opacity="0.55" fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* IsometricTub — brett vaskekarl i 3/4-perspektiv                   */
/* ------------------------------------------------------------------ */

export function IsometricTub({ liquid, w = 132, d = 26, h = 44 }: { liquid?: Liquid; w?: number; d?: number; h?: number }) {
  const id = useId();
  const hw = w / 2;
  const level = liquid?.level ?? 0;
  const yLiquid = d + (h - d - 8) * (1 - level);
  return (
    <g>
      {/* Kar kropp */}
      <path
        d={`M ${-hw} ${d / 2} A ${hw} ${d} 0 0 0 ${hw} ${d / 2} L ${hw * 0.92} ${h} A ${hw * 0.92} ${d * 0.9} 0 0 1 ${-hw * 0.92} ${h} Z`}
        fill="#fffdf8"
        stroke={INK}
        strokeWidth={INK_W}
        strokeLinejoin="round"
      />
      {/* Væske nedi karret */}
      {liquid && (
        <g>
          <clipPath id={`${id}clip`}>
            <path d={`M ${-hw + 2} ${d / 2} A ${hw - 2} ${d - 2} 0 0 0 ${hw - 2} ${d / 2} L ${hw * 0.9} ${h - 2} A ${hw * 0.9} ${d * 0.85} 0 0 1 ${-hw * 0.9} ${h - 2} Z`} />
          </clipPath>
          <g clipPath={`url(#${id}clip)`}>
            <rect x={-hw} y={yLiquid} width={w} height={h} fill={liquid.color} opacity="0.88" />
            <rect x={hw - 10} y={yLiquid} width={10} height={h} fill="#000" opacity="0.12" />
            {/* Overflatellipse i perspektiv */}
            <ellipse cx="0" cy={yLiquid} rx={hw - 6} ry={d * 0.55} fill={liquid.color} stroke="#fff" strokeWidth="1.4" opacity="0.6" />
          </g>
        </g>
      )}
      {/* Kant på øvre kant */}
      <path
        d={`M ${-hw} ${d / 2} A ${hw} ${d} 0 0 0 ${hw} ${d / 2} A ${hw} ${d} 0 0 0 ${-hw} ${d / 2}`}
        fill="none"
        stroke={INK}
        strokeWidth={INK_W}
      />
      <path d={`M ${-hw + 5} ${d / 2 + 2} A ${hw - 6} ${d - 4} 0 0 1 ${-hw * 0.2} ${d + 1}`} stroke="#fff" strokeWidth="3" opacity="0.5" fill="none" strokeLinecap="round" />
    </g>
  );
}