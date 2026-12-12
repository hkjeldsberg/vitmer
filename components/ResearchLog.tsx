'use client';

import { useCompletedExperiments } from '@/hooks/useCompletedExperiments';
import { CATEGORY_LABELS, type Experiment } from '@/lib/types';

/**
 * ResearchLog — «Forskningsloggen» (FEATURES_V2 §4.2).
 *
 * Skjult på skjermen; blir synlig når Body får data-print-target="log"
 * (knappen i BadgeShelf) og @media print-reglene i globals.css tar over.
 * En enkel oversikt over utførte forsøk med dato, category og merker —
 * «slik at mormor kan se hvor flittig dere har vært».
 */
export function ResearchLog({ experiments }: { experiments: Experiment[] }) {
  const { entries } = useCompletedExperiments();
  const bySlug = new Map(experiments.map((e) => [e.slug, e]));
  const sorted = [...entries].sort((a, b) => (a.at ?? '').localeCompare(b.at ?? ''));

  return (
    <div className="research-log" aria-hidden="true">
      <h1 className="font-serif text-3xl font-bold">Forskningsloggen</h1>
      <p className="mt-1 font-sans text-sm" style={{ color: 'var(--ink-soft)' }}>
        VitMer — {sorted.length} forsøk utført
      </p>
      {sorted.length === 0 ? (
        <p className="mt-6 font-hand text-xl">Ingen forsøk er merket som utført (ennå!).</p>
      ) : (
        <table className="research-log__table">
          <thead>
            <tr>
              <th>Forsøk</th>
              <th>Kategori</th>
              <th>Dato</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((entry) => {
              const e = bySlug.get(entry.slug);
              const date = entry.at
                ? new Date(entry.at).toLocaleDateString('nb-NO', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : '—';
              return (
                <tr key={entry.slug}>
                  <td>{e?.title ?? entry.slug}</td>
                  <td>{e ? CATEGORY_LABELS[e.category] : '—'}</td>
                  <td>{date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      <p className="mt-8 font-hand text-lg" style={{ color: 'var(--ink-soft)' }}>
        Fortsett å eksperimentere!
      </p>
    </div>
  );
}