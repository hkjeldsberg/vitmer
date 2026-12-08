'use client';

import { useSyncExternalStore } from 'react';

/**
 * useCompletedExperiments — lokale «utførte forsøk» (PRD fase 2, oppgave 2).
 *
 * Holder en mengde slugs i localStorage (ingen innlogging). Et lite
 * moduldelt lager med abonnenter gjør at alle kort og detaljarket
 * deler samme tilstand via useSyncExternalStore — når et forsøk merkes
 * som utført, stempler alle kortene det med en gang.
 */

const STORAGE_KEY = 'vitmer-utfort';
const EMPTY: ReadonlySet<string> = new Set();

const listeners = new Set<() => void>();
let snapshot: ReadonlySet<string> | null = null;

function load(): ReadonlySet<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((s) => typeof s === 'string')) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): ReadonlySet<string> {
  if (snapshot === null) snapshot = load();
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Slå av/på et forsøk som utført og varsele abbonentene. */
export function toggleCompleted(slug: string) {
  const next = new Set(getSnapshot());
  if (next.has(slug)) {
    next.delete(slug);
  } else {
    next.add(slug);
  }
  snapshot = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    /* privat modus m.m. — tilstanden likevel, bare ikke lagret */
  }
  listeners.forEach((l) => l());
}

export function useCompletedExperiments() {
  const completed = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  return {
    completed,
    isCompleted: (slug: string) => completed.has(slug),
    toggleCompleted,
    count: completed.size,
  };
}