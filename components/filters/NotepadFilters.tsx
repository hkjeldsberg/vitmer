'use client';

import {
  HandDrawnCircleSVG,
  PaperclipSVG,
} from '@/components/icons/JournalChromeIcons';
import {
  CATEGORY_STAMPS,
} from '@/components/icons/CategoryIcons';
import {
  CATEGORY_LABELS,
  type Category,
  type TimeBucket,
} from '@/lib/types';

/**
 * NotepadFilters — høyre kolonne: krittet notatbokkort med tidsbruk
 * -tidslinje og 2×2-merkeruter for kategori (design/DESIGN_PLAN.md §3,
 * fase 3). Kortet er lett skjevt (rotate-[1deg]) med kontorklem
 * (paperclip) i venstre kant.
 */

/** Tidslinjenoder — korte etiketter per tidssone (PLAN §3, fase 3). */
const TIME_NODE_ORDER: TimeBucket[] = ['under_10', '15_20', '30_plus'];

const TIME_NODE_LABELS: Record<TimeBucket, string> = {
  under_10: 'Under 10 min',
  '15_20': '15–20 min',
  '30_plus': '30+ min',
};

/** 2×2-merkeruter i PLAN-ens rekkefølge. */
const CATEGORY_ORDER: Category[] = [
  'kjemi',
  'biologi',
  'fysikk',
  'vaer_og_natur',
];

/** Subtile kategoritoningar bak stempeledukane. */
const CATEGORY_TINTS: Record<Category, string> = {
  kjemi: 'bg-accent-moss/10',
  biologi: 'bg-accent-ochre/15',
  fysikk: 'bg-accent-terracotta/10',
  vaer_og_natur: 'bg-accent-slate/10',
};

export function NotepadFilters({
  selectedTime,
  onTimeChange,
  selectedCategory,
  onCategoryChange,
}: {
  selectedTime: TimeBucket | null;
  onTimeChange: (time: TimeBucket | null) => void;
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}) {
  return (
    <div className="relative rotate-[1deg] rounded-md border border-ink-primary/10 bg-card p-5 shadow-paper">
      {/* Kontorklem i venstre kant */}
      <PaperclipSVG className="absolute -left-2.5 top-6 h-12 w-5 rotate-[10deg]" />

      {/* TIDSBRUK — tidslinje med tre noder */}
      <section aria-labelledby="notepad-tidsbruk">
        <h2
          id="notepad-tidsbruk"
          className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted"
        >
          Tidsbruk
        </h2>
        <div className="relative mt-4">
          {/* Skinne: start-takk, linje og pilspiss */}
          <span
            className="absolute left-0 top-px h-3.5 w-0.5 bg-ink-primary/60"
            aria-hidden="true"
          />
          <span
            className="absolute left-0 right-3 top-[6px] border-t-2 border-ink-primary/40"
            aria-hidden="true"
          />
          <span
            className="absolute -right-0.5 top-[2.5px] h-0 w-0 border-y-[5px] border-l-[9px] border-y-transparent border-l-ink-primary/60"
            aria-hidden="true"
          />
          <div className="relative flex items-start justify-between px-1">
            {TIME_NODE_ORDER.map((bucket) => {
              const active = selectedTime === bucket;
              return (
                <button
                  key={bucket}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onTimeChange(active ? null : bucket)}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                    <span
                      className={`h-3.5 w-3.5 rounded-full border-2 border-ink-primary transition-colors ${
                        active ? 'bg-ink-primary' : 'bg-card group-hover:bg-ink-primary/20'
                      }`}
                    />
                    {active && (
                      <HandDrawnCircleSVG className="pointer-events-none absolute -inset-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+1.25rem)]" />
                    )}
                  </span>
                  <span
                    className={`font-hand text-sm leading-none ${
                      active
                        ? 'font-bold text-ink-primary'
                        : 'text-ink-muted group-hover:text-ink-primary'
                    }`}
                  >
                    {TIME_NODE_LABELS[bucket]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* KATEGORI — 2×2 stempleskriveruter */}
      <section aria-labelledby="notepad-kategori" className="mt-6">
        <h2
          id="notepad-kategori"
          className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted"
        >
          Kategori
        </h2>
        <div
          className="mt-3 grid grid-cols-2 gap-2.5"
          role="group"
          aria-label="Kategori"
        >
          {CATEGORY_ORDER.map((category) => {
            const Stamp = CATEGORY_STAMPS[category];
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(active ? null : category)}
                className={`flex flex-col items-center gap-1.5 rounded-md border px-3 py-3 transition-transform hover:-translate-y-0.5 ${CATEGORY_TINTS[category]} ${
                  active
                    ? 'border-ink-primary/50 ring-2 ring-ink-primary/50'
                    : 'border-ink-primary/15'
                }`}
              >
                <Stamp className="h-8 w-8" />
                <span
                  className={`font-sans text-sm leading-none ${
                    active
                      ? 'font-bold text-ink-primary'
                      : 'font-medium text-ink-muted'
                  }`}
                >
                  {CATEGORY_LABELS[category]}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}