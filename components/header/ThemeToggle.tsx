'use client';

import { useSyncExternalStore } from 'react';

/**
 * ThemeToggle — tema-bytter for feltjournalen (FEATURES_V2 §2.5).
 *
 * Tre temaer som syklers med hvert trykk:
 *   lys (kraftpapir) → mørk («Kveldsmodus») → sketch («Blyantskisse») → lys
 *
 * Temaet lagres i localStorage og settes som data-theme på <html>,
 * som globals.css svarer på med [data-theme='dark']- og
 * [data-theme='sketch']-overrides. Et lite inline-skript i
 * app/layout.tsx leser nøkkelen før første paint, så siden ikke
 * blender i galt tema før skriptet har kjørt.
 */

const STORAGE_KEY = 'vitmer-kveldsmodus';
type Theme = 'lys' | 'mork' | 'sketch';

/* Mini-lagerdeling: alle komponenter abonnerer på samme kilde, slik at
   byttet sprer seg uten prop-drilling. */
const listeners = new Set<() => void>();

function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'lys';
  const t = document.documentElement.dataset.theme;
  if (t === 'dark') return 'mork';
  if (t === 'sketch') return 'sketch';
  return 'lys';
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setTheme(theme: Theme) {
  if (theme === 'lys') {
    delete document.documentElement.dataset.theme;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* privat modus m.m. — tema likevel, bare ikke lagret */
    }
  } else {
    const value = theme === 'mork' ? 'dark' : 'sketch';
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* som over */
    }
  }
  listeners.forEach((l) => l());
}

/* Syklus: hvert trykk går ett skritt videre i paletten. */
const NEXT: Record<Theme, Theme> = { lys: 'mork', mork: 'sketch', sketch: 'lys' };

const LABELS: Record<Theme, string> = {
  lys: 'Kveldsmodus',
  mork: 'Blyantskisse',
  sketch: 'Dagstempe',
};

const TITLES: Record<Theme, string> = {
  lys: 'Bytt til kveldsmodus',
  mork: 'Bytt til blyantskisse',
  sketch: 'Bytt til dagstempe ( lyst tema)',
};

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => 'lys' as Theme);

  return (
    <button
      type="button"
      onClick={() => setTheme(NEXT[theme])}
      title={TITLES[theme]}
      aria-label={`${TITLES[theme]} — nå: ${
        theme === 'lys' ? 'dagstempe' : theme === 'mork' ? 'kveldsmodus' : 'blyantskisse'
      }`}
      className="inline-flex items-center gap-2 rounded-full border border-ink-primary/20 bg-card px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink-primary"
    >
      {/* Ikon etter tema: måne → blyant → sol */}
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {theme === 'lys' && (
          /* Måne */
          <path d="M13.5 9.8A6 6 0 0 1 6.2 2.5a6 6 0 1 0 7.3 7.3z" />
        )}
        {theme === 'mork' && (
          /* Blyant */
          <>
            <path d="M11.2 2.6l2.2 2.2L5 13.2l-2.8.6.6-2.8z" />
            <path d="M9.8 4l2.2 2.2" />
          </>
        )}
        {theme === 'sketch' && (
          /* Sol */
          <>
            <circle cx="8" cy="8" r="3" />
            <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
          </>
        )}
      </svg>
      {LABELS[theme]}
    </button>
  );
}