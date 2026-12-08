/**
 * VitMer — delte typer.
 * All innholdsdata er på norsk (Bokmål) og matcher `vitmer.experiments` i PRD §3.2.
 */

export const CATEGORIES = ['kjemi', 'fysikk', 'biologi', 'vaer_og_natur'] as const;
export type Category = (typeof CATEGORIES)[number];

export const MESS_LEVELS = ['lite', 'middels', 'mye'] as const;
export type MessLevel = (typeof MESS_LEVELS)[number];

export const SUPERVISION_LEVELS = ['voksen_styrer', 'samarbeid', 'selvstendig'] as const;
export type Supervision = (typeof SUPERVISION_LEVELS)[number];

export const PANTRY_STAPLES = [
  'natron',
  'eddik',
  'zalo',
  'konditorfarge',
  'melk',
  'maizena',
] as const;
export type PantryStaple = (typeof PANTRY_STAPLES)[number];

export interface ExperimentMaterial {
  item: string;
  amount: string;
  pantry_staple: boolean;
  staple_key?: PantryStaple;
}

export interface ExperimentStep {
  step: number;
  text: string;
  kid_prompt: string;
}

export interface Experiment {
  id: string;
  slug: string;
  title: string;
  summary: string;
  age_min: number;
  age_max: number;
  prep_time_mins: number;
  active_time_mins: number;
  mess_level: MessLevel;
  supervision: Supervision;
  category: Category;
  materials: ExperimentMaterial[];
  steps: ExperimentStep[];
  science_simple: string;
  science_advanced: string;
  safety_note: string | null;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
}

/** Nøkler brukt i filterbaren (PRD §2.2). */
export type TimeBucket = 'under_10' | '15_20' | '30_plus';
export type AgeBracket = 'smabarn' | 'barnehage' | 'smasole' | 'mellomtrinn';

/** Aldersgrenser for hjemmeforsøkene (PRD §1: barn fra 2 til 10 år). */
export const AGE_MIN = 2;
export const AGE_MAX = 10;

/** Eksakt alder 2–10, brukt av aldersfilteret i tillegg til utviklingstrinn. */
export const EXACT_AGES = [2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type ExactAge = (typeof EXACT_AGES)[number];

export interface Filters {
  query: string;
  age: number | null;
  time: TimeBucket | null;
  category: Category | null;
  pantry: PantryStaple[];
}

export const EMPTY_FILTERS: Filters = {
  query: '',
  age: null,
  time: null,
  category: null,
  pantry: [],
};

export function totalTimeMins(e: Experiment): number {
  return e.prep_time_mins + e.active_time_mins;
}

export function timeBucket(e: Experiment): TimeBucket {
  return bucketForMins(totalTimeMins(e));
}

/**
 * Kanonisk inndeling av total tid i filterbøtter (PRD §2.2):
 * «Under 10 min», «15–20 min» og «30+ min / Flere dager».
 * Grensetilfellene 10–14 og 21–29 havner i nærmeste bøtte slik at
 * hvert forsøk alltid treffer nøyaktig én bøtte.
 */
export function bucketForMins(total: number): TimeBucket {
  if (total < 10) return 'under_10';
  if (total <= 20) return '15_20';
  return '30_plus';
}

export function ageBracket(e: Experiment): AgeBracket {
  const mid = (e.age_min + e.age_max) / 2;
  if (mid <= 3.5) return 'smabarn';
  if (mid <= 5.5) return 'barnehage';
  if (mid <= 7.5) return 'smasole';
  return 'mellomtrinn';
}

export function matchesFilters(e: Experiment, f: Filters): boolean {
  if (f.age !== null && (e.age_min > f.age || e.age_max < f.age)) return false;
  if (f.time !== null && timeBucket(e) !== f.time) return false;
  if (f.category !== null && e.category !== f.category) return false;
  if (f.pantry.length > 0) {
    const keys = new Set(
      e.materials.filter((m) => m.pantry_staple && m.staple_key).map((m) => m.staple_key as string),
    );
    if (!f.pantry.every((p) => keys.has(p))) return false;
  }
  if (f.query.trim() !== '') {
    const q = f.query.trim().toLowerCase();
    const haystack = [
      e.title,
      e.summary,
      e.science_simple,
      e.science_advanced,
      ...e.materials.map((m) => m.item),
      ...e.steps.map((s) => s.text),
    ]
      .join(' ')
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

/** Visningsetiketter — 100% norsk (PRD §1). */
export const CATEGORY_LABELS: Record<Category, string> = {
  kjemi: 'Kjemi',
  fysikk: 'Fysikk',
  biologi: 'Biologi',
  vaer_og_natur: 'Vær & Natur',
};

export const MESS_LABELS: Record<MessLevel, string> = {
  lite: 'Lite søl',
  middels: 'Middels',
  mye: 'Mye søl',
};

export const SUPERVISION_LABELS: Record<Supervision, string> = {
  voksen_styrer: 'Krever voksenhjelp',
  samarbeid: 'Samarbeid',
  selvstendig: 'Under oppsyn',
};

export const TIME_LABELS: Record<TimeBucket, string> = {
  under_10: 'Under 10 min',
  '15_20': '15–20 min',
  '30_plus': '30+ min / Flere dager',
};

export const AGE_BRACKET_LABELS: Record<AgeBracket, string> = {
  smabarn: 'Småbarn 2–3 år',
  barnehage: 'Barnehage 4–5 år',
  smasole: 'Småskole 6–7 år',
  mellomtrinn: 'Mellomtrinn 8–10 år',
};

export const PANTRY_LABELS: Record<PantryStaple, string> = {
  natron: 'Natron',
  eddik: 'Eddik 7%',
  zalo: 'Zalo',
  konditorfarge: 'Konditorfarge',
  melk: 'Helmelk',
  maizena: 'Maizena',
};

export function formatAge(e: Experiment): string {
  return `${e.age_min}–${e.age_max} år`;
}

export function formatTime(e: Experiment): string {
  const t = totalTimeMins(e);
  if (t >= 60) return `${Math.round(t / 60)} time(r)`;
  return `${t} min`;
}