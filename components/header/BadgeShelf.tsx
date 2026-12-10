'use client';

import { useEffect, useRef, useState } from 'react';

import { CATEGORY_STAMPS } from '@/components/icons/CategoryIcons';
import { useCompletedExperiments } from '@/hooks/useCompletedExperiments';
import { badgeProgress } from '@/lib/badges';
import { CATEGORY_LABELS, type Experiment } from '@/lib/types';

/**
 * BadgeShelf — telleverk og «vitmer-merker» (PRD fase 2, oppgave 2).
 *
 * Viser hvor mange forsøk som er utført og fire kategorimerker som tjenes
 * når alle forsøkene i kategorien er fullført. Mt fra localStorage —
 * ingen innlogging. Nye merker får stempelet-animasjonen (.done-stamp)
 * kun i det øyeblikket de tjenes, ikke ved lasting av siden.
 */
export function BadgeShelf({ experiments }: { experiments: Experiment[] }) {
  const { completed, count } = useCompletedExperiments();
  const progress = badgeProgress(experiments, completed);

  /* Anima kun merker som tjenes nå — ikke de som allerede var tjent
     da komponenten montert (ellers stemples hele hylla ved lasting). */
  const initialEarned = useRef<ReadonlySet<string> | null>(null);
  if (initialEarned.current === null) {
    initialEarned.current = new Set(
      progress.filter((p) => p.earned).map((p) => p.badge.key)
    );
  }
  const [justEarned, setJustEarned] = useState<ReadonlySet<string>>(new Set());
  const prevEarned = useRef(initialEarned.current);
  useEffect(() => {
    const now = new Set(
      progress.filter((p) => p.earned).map((p) => p.badge.key)
    );
    const fresh = new Set([...now].filter((k) => !prevEarned.current.has(k)));
    prevEarned.current = now;
    if (fresh.size > 0) setJustEarned(fresh);
    // Beregnet kun fra inngående props/tilstand — bevisst uten avhengigheter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completed, experiments]);

  const earnedCount = progress.filter((p) => p.earned).length;

  return (
    <section
      aria-label="Forskerframgang"
      className="mt-8 flex flex-col items-center gap-4 rounded-[var(--radius)] border-2 border-dashed px-4 py-4 sm:flex-row sm:justify-between"
      style={{ borderColor: 'var(--rule)', background: 'var(--note-bg)' }}
    >
      <p className="text-sm font-semibold" style={{ color: 'var(--note-ink)' }}>
        {count} av {experiments.length} forsøk utført
        {earnedCount > 0 && (
          <span className="ml-2 font-normal opacity-70">
            · {earnedCount} av {progress.length} merker tjent
          </span>
        )}
      </p>
      <ul className="flex flex-wrap items-start justify-center gap-4 sm:gap-6">
        {progress.map(({ badge, done, total, earned }) => {
          const Stamp = CATEGORY_STAMPS[badge.category];
          const isNew = justEarned.has(badge.key);
          return (
            <li key={badge.key} className="flex w-20 flex-col items-center gap-1">
              <span
                title={`${badge.name} — ${badge.description} (${done}/${total})`}
                aria-label={`${badge.name}: ${done} av ${total} ${CATEGORY_LABELS[badge.category].toLowerCase()}-forsøk${earned ? ' — merke tjent!' : ''}`}
                className={
                  'relative flex h-14 w-14 items-center justify-center rounded-full border-2 ' +
                  (earned
                    ? 'border-accent-terracotta bg-card shadow-[0_2px_0_rgba(43,35,29,0.25)]' +
                      (isNew ? ' done-stamp' : ' -rotate-6')
                    : 'border-dashed border-ink-muted/50 opacity-50 saturate-0')
                }
              >
                <Stamp className="h-9 w-9" />
                {earned && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-accent-terracotta/40 ring-offset-2 ring-offset-transparent"
                  />
                )}
              </span>
              <span
                className="text-center text-[11px] font-semibold leading-tight"
                style={{ color: earned ? undefined : 'var(--ink-muted)' }}
              >
                {badge.name}
              </span>
              <span className="text-[10px] opacity-60">
                {done}/{total}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}