import { CATEGORIES, type Category, type Experiment } from './types';

/**
 * «Vitmer-merker» (PRD Fase 2, oppgave 2): et digitalt merke per kategori
 * som tjenes når ALLE forsøkene i kategorien er merket som utført. Lagret
 * i localStorage via useCompletedExperiments — ingen innlogging.
 */
export interface CategoryBadge {
  key: string;
  category: Category;
  name: string;
  description: string;
}

export const CATEGORY_BADGES: CategoryBadge[] = [
  {
    key: 'kjemimester',
    category: 'kjemi',
    name: 'Kjemimester',
    description: 'Fullfør alle kjemiforsøkene',
  },
  {
    key: 'fysikkforsker',
    category: 'fysikk',
    name: 'Fysikkforsker',
    description: 'Fullfør alle fysikkforsøkene',
  },
  {
    key: 'naturveter',
    category: 'biologi',
    name: 'Naturveter',
    description: 'Fullfør alle biologiforsøkene',
  },
  {
    key: 'vaerveter',
    category: 'vaer_og_natur',
    name: 'Værveter',
    description: 'Fullfør alle værforsøkene',
  },
];

/** Fremdrift per merke: hvor mange i kategorien er utført, og er merket tjent? */
export interface BadgeProgress {
  badge: CategoryBadge;
  done: number;
  total: number;
  earned: boolean;
}

/**
 * Ren beregning — kaldes fra klientkomponenten med den globale
 * utført-listen. Ukjente slugs i completed teller ikke mot totalen.
 */
export function badgeProgress(
  experiments: Experiment[],
  completed: ReadonlySet<string> | readonly string[]
): BadgeProgress[] {
  const doneSet = completed instanceof Set ? completed : new Set(completed);
  return CATEGORIES.map((category) => {
    const inCategory = experiments.filter((e) => e.category === category);
    const done = inCategory.filter((e) => doneSet.has(e.slug)).length;
    const badge = CATEGORY_BADGES.find((b) => b.category === category)!;
    return {
      badge,
      done,
      total: inCategory.length,
      earned: inCategory.length > 0 && done === inCategory.length,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Milepæler (FEATURES_V2 §4.4)                                        */
/* ------------------------------------------------------------------ */

/**
 * Milepæler (FEATURES_V2 §4.4): merker som gjøtis før kategorimerka.
 * Å fullføre en hel kategori på 27+ forsøk er brutalt, så disse gir
 * synlig framgang underveis.
 */
export interface MilestoneBadge {
  key: string;
  name: string;
  description: string;
}

export const MILESTONE_BADGES: MilestoneBadge[] = [
  { key: 'forste-funn', name: 'Første funn', description: 'Gjennomfør et forsøk' },
  { key: 'flittig-forsker', name: 'Flittig forsker', description: 'Gjennomfør 10 forsøk' },
  { key: 'kjokkenmester', name: 'Kjøkkenmester', description: '5 forsøk fra forrådshyllen' },
  { key: 'regnvaerhelt', name: 'Regnværshelt', description: '3 værforsøk' },
  { key: 'muddermester', name: 'Muddermester', description: '5 forsøk med mye søl' },
];

export interface MilestoneProgress {
  badge: MilestoneBadge;
  done: number;
  total: number;
  earned: boolean;
}

/** Ren beregning av milepæler — speiler badgeProgress for kategoriene. */
export function milestoneProgress(
  experiments: Experiment[],
  completed: ReadonlySet<string> | readonly string[]
): MilestoneProgress[] {
  const doneSet = completed instanceof Set ? completed : new Set(completed);
  const doneExps = experiments.filter((e) => doneSet.has(e.slug));
  const among = (pred: (e: Experiment) => boolean) => doneExps.filter(pred).length;

  const rows: Array<{ badge: MilestoneBadge; done: number; total: number }> = [
    { badge: MILESTONE_BADGES[0], done: Math.min(doneExps.length, 1), total: 1 },
    { badge: MILESTONE_BADGES[1], done: Math.min(doneExps.length, 10), total: 10 },
    {
      badge: MILESTONE_BADGES[2],
      done: Math.min(among((e) => e.materials.some((m) => m.pantry_staple)), 5),
      total: 5,
    },
    {
      badge: MILESTONE_BADGES[3],
      done: Math.min(among((e) => e.category === 'vaer_og_natur'), 3),
      total: 3,
    },
    {
      badge: MILESTONE_BADGES[4],
      done: Math.min(among((e) => e.mess_level === 'mye'), 5),
      total: 5,
    },
  ];

  return rows.map((r) => ({ ...r, earned: r.done >= r.total }));
}