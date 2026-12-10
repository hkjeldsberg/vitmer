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