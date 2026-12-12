/**
 * VitMer — norske kalenderdager (FEATURES_V2 §2.3, §3.6).
 *
 * Ren, testbar logikk for «særs dager»: 17. mai, sankthans/midtsommer
 * og julaften-kuldetida. Brukes til (1) små drakter i journalen og
 * (2) å bias-e «Overrask meg!» mot sesongforsøkene på disse dagene.
 *
 * Datoene er lokale (ingen tidssoneknep) — feil dag i ekstreme
 * tidssoner er en prikk i øyet, ikke en feil.
 */

export type SeasonKey = '17_mai' | 'sankthans' | 'jul';

export interface SeasonalInfo {
  key: SeasonKey | null;
  /** Kort etikett til randomizer-knappen på disse dagene. */
  label: string | null;
  /** Slugene til forsøkene som bias-es mot på dagen. */
  slugs: string[];
}

interface SeasonDef {
  key: SeasonKey;
  label: string;
  slugs: string[];
  /** Måned er 0-indeksert (0 = januar), som Date.getMonth(). */
  match: (month: number, day: number) => boolean;
}

const SEASONS: SeasonDef[] = [
  {
    key: '17_mai',
    label: '17. mai-forsøk',
    // Vårige natureksperimenter: fargede blomster, vannplanter, barsnål.
    slugs: ['fargede-blomster', 'vannplanter', 'barsnaal'],
    match: (m, d) => m === 4 && d === 17,
  },
  {
    key: 'sankthans',
    label: 'sankthansforsøk',
    // Leken med sol og lys: skyggesolur, regnbuer i speil og take.
    slugs: ['skyggsolarsur', 'regnbue-i-speilet', 'regnbue-i-taka'],
    match: (m, d) => m === 5 && d >= 21 && d <= 24,
  },
  {
    key: 'jul',
    label: 'juleforsøk',
    // Kuldeforsøk til jula: is, snø, snøkrystaller og iscreme i pose.
    slugs: ['isen-som-flyter', 'is-og-sno', 'snokristaller', 'iscreme-i-posse'],
    match: (m, d) => m === 11 && (d === 23 || d === 24),
  },
];

const EMPTY: SeasonalInfo = { key: null, label: null, slugs: [] };

/** Hvilken (hvis noen) sesongdag er `date`? Renn og deterministisk. */
export function getSeasonalInfo(date: Date = new Date()): SeasonalInfo {
  const month = date.getMonth();
  const day = date.getDate();
  for (const s of SEASONS) {
    if (s.match(month, day)) {
      return { key: s.key, label: s.label, slugs: s.slugs };
    }
  }
  return EMPTY;
}