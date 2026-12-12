'use client';

import { useSyncExternalStore } from 'react';

/**
 * useCompletedExperiments — lokale «utførte forsøk» (PRD fase 2, oppgave 2).
 *
 * Holder en mengde slugs i localStorage (ingen innlogging). Et lite
 * moduldelt lager med abonnenter gjør at alle kort og detaljarket
 * deler samme tilstand via useSyncExternalStore — når et forsøk merkes
 * som utført, stempler alle kortene det med en gang.
 *
 * Siden FEATURES_V2 §4.2 lagres også gjennomføringsdato per slug, slik at
 * «Forskningsloggen» kan skrives ut med dato. Lagerformatet er et array
 * av `{ slug, at }`; det gamle strengformatet leses fortsatt (opgradert
 * ved første skriving).
 */

const STORAGE_KEY = 'vitmer-utfort';

export interface CompletedEntry {
  slug: string;
  /** ISO-dato for gjennomføring; mangler for rad fra eldgammel format. */
  at?: string;
}

const EMPTY: ReadonlySet<string> = new Set();

const listeners = new Set<() => void>();
let snapshot: ReadonlySet<string> | null = null;
let entriesSnapshot: readonly CompletedEntry[] | null = null;

function normalize(raw: unknown): CompletedEntry[] {
  if (!Array.isArray(raw)) return [];
  const out: CompletedEntry[] = [];
  for (const item of raw) {
    if (typeof item === 'string') {
      out.push({ slug: item });
    } else if (item && typeof item === 'object' && typeof (item as CompletedEntry).slug === 'string') {
      const entry = item as CompletedEntry;
      out.push({ slug: entry.slug, at: typeof entry.at === 'string' ? entry.at : undefined });
    }
  }
  return out;
}

function load(): { set: ReadonlySet<string>; entries: CompletedEntry[] } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { set: EMPTY, entries: [] };
    const entries = normalize(JSON.parse(raw));
    return { set: new Set(entries.map((e) => e.slug)), entries };
  } catch {
    return { set: EMPTY, entries: [] };
  }
}

function getSnapshot(): ReadonlySet<string> {
  if (snapshot === null) {
    const loaded = load();
    snapshot = loaded.set;
    entriesSnapshot = loaded.entries;
  }
  return snapshot;
}

function getEntriesSnapshot(): readonly CompletedEntry[] {
  getSnapshot();
  return entriesSnapshot ?? [];
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Slå av/på et forsøk som utført og varsele abbonentene. */
export function toggleCompleted(slug: string) {
  const current = new Map(getEntriesSnapshot().map((e) => [e.slug, e]));
  if (current.has(slug)) {
    current.delete(slug);
  } else {
    current.set(slug, { slug, at: new Date().toISOString() });
  }
  const entries = [...current.values()];
  snapshot = new Set(entries.map((e) => e.slug));
  entriesSnapshot = entries;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* privat modus m.m. — tilstanden likevel, bare ikke lagret */
  }
  listeners.forEach((l) => l());
}

export function useCompletedExperiments() {
  const completed = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const entries = useSyncExternalStore(subscribe, getEntriesSnapshot, () => [] as CompletedEntry[]);
  return {
    completed,
    entries,
    isCompleted: (slug: string) => completed.has(slug),
    toggleCompleted,
    count: completed.size,
  };
}