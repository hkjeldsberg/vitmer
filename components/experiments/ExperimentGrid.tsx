'use client';

import { ExperimentCard } from '@/components/experiments/ExperimentCard';
import type { Experiment } from '@/lib/types';

/**
 * ExperimentGrid — feltjournalens oversikt over alle forsøk
 * (design/DESIGN_PLAN.md §3, fase 4). Sectionside med resultatantall,
 * 4-kolonet responsive rutenett og tomtilstand som notatbokside med
 * «Nullstill feltnotater»-knapp.
 */
export function ExperimentGrid({
  experiments,
  onSelect,
  onReset,
}: {
  experiments: Experiment[];
  onSelect: (experiment: Experiment) => void;
  onReset: () => void;
}) {
  const count = experiments.length;

  return (
    <section aria-labelledby="alle-forsok" className="mt-10">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b-2 border-ink-primary/70 pb-2">
        <h2
          id="alle-forsok"
          className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-ink-primary"
        >
          Alle forsøk
        </h2>
        <span
          className="font-hand text-lg leading-none text-ink-muted"
          aria-live="polite"
        >
          {/* «Forsøk» er både entall og flertall på norsk */}
          {count} forsøk
        </span>
      </div>

      {count === 0 ? (
        /* Tomtilstand: notatbokside med oppfordring om å nullstille */
        <div className="mt-6 rounded-lg border-2 border-dashed border-ink-primary/25 bg-card px-6 py-12 text-center shadow-paper">
          <p className="font-hand text-2xl font-bold text-ink-primary">
            Ingen forsøk matcher feltnotatene dine …
          </p>
          <p className="mx-auto mt-2 max-w-md font-sans text-sm leading-relaxed text-ink-muted">
            Prøv å fjerne ett eller flere filter — eller nullstill feltnotatene
            og start på nytt med hele katalogen.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-5 rounded-full border border-ink-primary bg-ink-primary px-5 py-2.5 font-sans text-sm font-bold text-page shadow-clip transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Nullstill feltnotater
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiments.map((experiment) => (
            <ExperimentCard
              key={experiment.id}
              experiment={experiment}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </section>
  );
}