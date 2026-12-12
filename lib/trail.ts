'use client';

import { useSyncExternalStore } from 'react';

/**
 * Skjult spor i cel-batchene (FEATURES_V2 §3.7).
 *
 * Tre utsmykkede forsøk gjemmer fragmenter av én hemmelig notat. Når
 * et av forsøkene har vært åpent i detaljarket i minst to sekunder,
 * fanges fragmentet automatisk opp (localStorage). Alle tre gir et
 * doodle-merke på journalen.
 *
 * Bevisst enkel: ingen synlig spor i scenene selv (kunsten er dyr vedlike-holde),
 * oppdagelsen skjer ved nysgjerrighet — akkurat som §3.4 og §3.1.
 */

export const TRAIL_STORAGE_KEY = 'vitmer-spor';

export interface TrailFragment {
  slug: string;
  fragment: string;
}

/** Rekkefølgen utgjør notatet: «Hemmelig oppskrift nr. 1: …» */
export const TRAIL_FRAGMENTS: TrailFragment[] = [
  { slug: 'magisk-melk', fragment: 'Hemmelig oppskrift nr. 1:' },
  { slug: 'regnsky-i-et-glass', fragment: 'Rør ikke for mye,' },
  { slug: 'skyggsolarsur', fragment: 'lyset gjør resten.' },
];

const TRAIL_SLUGS = new Set(TRAIL_FRAGMENTS.map((f) => f.slug));

/** Setningen de tre fragmentene utgjør — prisen for å ha funnet dem alle. */
export const TRAIL_NOTE = TRAIL_FRAGMENTS.map((f) => f.fragment).join(' ');

let cache: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const raw = localStorage.getItem(TRAIL_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((s): s is string => typeof s === 'string');
    }
  } catch {
    /* ødelagt lagring — start på nytt */
  }
  return [];
}

function getSnapshot(): string[] {
  if (cache === null) cache = read();
  return cache;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Kall når detaljarket har vært åpent len nok (§3.7: ≥ 2 s). */
export function recordTrailView(slug: string): void {
  if (!TRAIL_SLUGS.has(slug)) return;
  const current = getSnapshot();
  if (current.includes(slug)) return;
  cache = [...current, slug];
  try {
    localStorage.setItem(TRAIL_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    /* privat modus — sporet gjelder bare denne økten */
  }
  listeners.forEach((listener) => listener());
}

/** Hook for komponenter som viser spor-progresjon eller merket. */
export function useTrail(): { collected: string[]; complete: boolean } {
  const collected = useSyncExternalStore(subscribe, getSnapshot, () => [] as string[]);
  return {
    collected,
    complete: TRAIL_FRAGMENTS.every((f) => collected.includes(f.slug)),
  };
}