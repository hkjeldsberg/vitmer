/**
 * VitMer — «Overrask meg!» (PRD §5, fase 3).
 *
 * Ren hjelpelogikk for å velge et tilfeldig forsøk, filtrert på barnets
 * alder. Holdt fri for React slik at den kan enhetstestes og gjenbrukes
 * både i nettleseren og i en Node-smoketest.
 */

import type { Experiment } from './types';

/** Passer forsøket for et barn på `age` år? (PRD §3.2: age_min/age_max). */
export function experimentFitsAge(e: Experiment, age: number): boolean {
  return e.age_min <= age && e.age_max >= age;
}

/**
 * Kandidatene «Overrask meg!» kan trekke fra.
 * - Uten alder (`age === null`) brukes alle publiserte forsøk.
 * - Med alder brukes kun forsøk som anbefaler den alderen.
 */
export function surprisePool(experiments: Experiment[], age: number | null): Experiment[] {
  const published = experiments.filter((e) => e.is_published);
  if (age === null) return published;
  return published.filter((e) => experimentFitsAge(e, age));
}

/**
 * Trekker ett tilfeldig forsøk fra `pool`. Når `excludeId` er gitt og
 * puljen har mer enn ett forsøk, unngås samme forsøk to ganger på rad —
 * det føles mer som en «overraskelse» når man trykker flere ganger.
 *
 * `random` kan injiseres i tester (default: Math.random).
 */
export function pickSurprise(
  pool: Experiment[],
  excludeId?: string | null,
  random: () => number = Math.random,
): Experiment | null {
  if (pool.length === 0) return null;

  let candidates = pool;
  if (excludeId && pool.length > 1) {
    candidates = pool.filter((e) => e.id !== excludeId);
  }

  const index = Math.floor(random() * candidates.length);
  return candidates[Math.min(index, candidates.length - 1)] ?? null;
}
