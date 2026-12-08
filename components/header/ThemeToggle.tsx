'use client';

import { useSyncExternalStore } from 'react';

/**
 * ThemeToggle — «Kveldsmodus» for veksling av fargepalett.
 *
 * Temaet lagres i localStorage og settes som data-theme på <html>,
 * som globals.css svarer på med [data-theme='dark']-overrides. Et lite
 * inline-skript i app/layout.tsx leser nøkkelen før første paint, så
 * siden ikke blender i lyst tema før skriptet har kjørt.
 */

const STORAGE_KEY = 'vitmer-kveldsmodus';
type Theme = 'lys' | 'mørk';

/* Mini-lagerdeling: alle komponenter abonnerer på samme kilde, slik at
   byttet sprer seg uten prop-drilling. */
const listeners = new Set<() => void>();

function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'lys';
  return document.documentElement.dataset.theme === 'dark' ? 'mørk' : 'lys';
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setTheme(theme: Theme) {
  if (theme === 'mørk') {
    document.documentElement.dataset.theme = 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, 'dark');
    } catch {
      /* privat modus m.m. — tema likevel, bare ikke lagret */
    }
  } else {
    delete document.documentElement.dataset.theme;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* som over */
    }
  }
  listeners.forEach((l) => l());
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => 'lys' as Theme);
  const dark = theme === 'mørk';

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={() => setTheme(dark ? 'lys' : 'mørk')}
      title="Veksle mellom dagstempe og kveldsmodus"
      className="inline-flex items-center gap-2 rounded-full border border-ink-primary/20 bg-card px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink-primary"
    >
      {/* Måne/sol-ikon byttet med temaet */}
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {dark ? (
          /* Sol */
          <>
            <circle cx="8" cy="8" r="3" />
            <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
          </>
        ) : (
          /* Måne */
          <path d="M13.5 9.8A6 6 0 0 1 6.2 2.5a6 6 0 1 0 7.3 7.3z" />
        )}
      </svg>
      {dark ? 'Dagstempe' : 'Kveldsmodus'}
    </button>
  );
}