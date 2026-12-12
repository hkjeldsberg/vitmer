'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

import { CATEGORY_STAMPS } from '@/components/icons/CategoryIcons';
import { useCompletedExperiments } from '@/hooks/useCompletedExperiments';
import { badgeProgress, milestoneProgress } from '@/lib/badges';
import { printWithTarget } from '@/lib/print';
import { CATEGORY_LABELS, type Experiment } from '@/lib/types';

/**
 * BadgeShelf — telleverk og «vitmer-merker» (PRD fase 2, oppgave 2;
 * FEATURES_V2 §2.4, §3.4, §4.2, §4.4).
 *
 * Viser hvor mange forsøk som er utført, fire kategorimerker som tjenes
 * når alle forsøkene i kategorien er fullført, og milepæler underveis
 * (første funn, kjøkkenmester, regnværshelt, muddermester). Mt fra
 * localStorage — ingen innlogging. Nye merker får stempelet-animasjonen
 * (.done-stamp) og et konfettiburst kun i det øyeblikket de tjenes.
 *
 * Hemmelighet (§3.4): fem raske klikk på hylla (ikke på knapper) åpner
 * «verkstednotater» — og et hint om search-ordet «heisann».
 */

/** Enkel rosett-stjerne for milepælene (gråskala blekk som categories). */
function MilestoneStamp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.5l2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1-3.8-3.6 5.2-.8z" />
    </svg>
  );
}

/* Konfettifarger fra paletten — gjenbruker eksisterende blekktoner. */
const CONFETTI_COLORS = ['#c2552f', '#4a6b52', '#d9b86c', '#5c6770', '#7a6428'];

function ConfettiField() {
  /* determinisk «tilfeldig» fall fra index — ingen Math.random i render */
  const pieces = Array.from({ length: 14 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    delay: `${(i % 5) * 90}ms`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: 6 + (i % 3) * 2,
  }));
  return (
    <span className="confetti-field pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: p.left,
            animationDelay: p.delay,
            background: p.color,
            width: p.size,
            height: p.size * 1.6,
          }}
        />
      ))}
    </span>
  );
}

export function BadgeShelf({ experiments }: { experiments: Experiment[] }) {
  const { completed, count } = useCompletedExperiments();
  const progress = badgeProgress(experiments, completed);
  const milestones = milestoneProgress(experiments, completed);

  /* Anima kun merker som tjenes nå — ikke de som allerede var tjent
     da komponenten montert (ellers stemples hele hylla ved lasting). */
  const initialEarned = useRef<ReadonlySet<string> | null>(null);
  if (initialEarned.current === null) {
    initialEarned.current = new Set([
      ...progress.filter((p) => p.earned).map((p) => p.badge.key),
      ...milestones.filter((p) => p.earned).map((p) => p.badge.key),
    ]);
  }
  const [justEarned, setJustEarned] = useState<ReadonlySet<string>>(new Set());
  const [showConfetti, setShowConfetti] = useState(false);
  const prevEarned = useRef(initialEarned.current);
  useEffect(() => {
    const now = new Set([
      ...progress.filter((p) => p.earned).map((p) => p.badge.key),
      ...milestones.filter((p) => p.earned).map((p) => p.badge.key),
    ]);
    const fresh = new Set([...now].filter((k) => !prevEarned.current.has(k)));
    prevEarned.current = now;
    if (fresh.size > 0) {
      setJustEarned(fresh);
      setShowConfetti(true);
      const t = window.setTimeout(() => setShowConfetti(false), 1800);
      return () => window.clearTimeout(t);
    }
    // Beregnet kun fra inngående props/tilstand — bevisst uten avhengigheter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completed, experiments]);

  const earnedCount =
    progress.filter((p) => p.earned).length + milestones.filter((p) => p.earned).length;
  const totalBadges = progress.length + milestones.length;

  /* §3.4: fem raske klikk på hylla (ikke på knapper/lenker) åpner
     verkstednotatene. Telleren nullstilles hvis det går for lang tid. */
  const clickTimes = useRef<number[]>([]);
  const [showWorkshop, setShowWorkshop] = useState(false);
  const onShelfClick = (e: MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;
    const now = Date.now();
    clickTimes.current = [...clickTimes.current.filter((t) => now - t < 2000), now];
    if (clickTimes.current.length >= 5) {
      clickTimes.current = [];
      setShowWorkshop((v) => !v);
    }
  };

  return (
    <section
      aria-label="Forskerframgang"
      onClick={onShelfClick}
      className="relative mt-8 flex flex-col gap-4 rounded-[var(--radius)] border-2 border-dashed px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: 'var(--rule)', background: 'var(--note-bg)' }}
    >
      {showConfetti && <ConfettiField />}

      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold" style={{ color: 'var(--note-ink)' }}>
          {count} av {experiments.length} forsøk utført
          {earnedCount > 0 && (
            <span className="ml-2 font-normal opacity-70">
              · {earnedCount} av {totalBadges} merker tjent
            </span>
          )}
        </p>
        {count > 0 && (
          <button
            type="button"
            onClick={() => printWithTarget('log')}
            className="self-start rounded-full border px-3 py-1 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:opacity-75"
            style={{ borderColor: 'var(--note-border)', color: 'var(--note-ink)' }}
            title="Skriv ut en logg over utførte forsøk med dato"
          >
            Skriv ut forskningslogg
          </button>
        )}
      </div>

      <div className="flex flex-col items-center gap-3 sm:items-end">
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

        {/* Milepæler underveis (§4.4) — mindre roserower. */}
        <ul className="flex flex-wrap items-start justify-center gap-3 sm:gap-4">
          {milestones.map(({ badge, done, total, earned }) => {
            const isNew = justEarned.has(badge.key);
            return (
              <li key={badge.key} className="flex w-14 flex-col items-center gap-0.5">
                <span
                  title={`${badge.name} — ${badge.description} (${done}/${total})`}
                  aria-label={`${badge.name}: ${done} av ${total}${earned ? ' — milepæl tjent!' : ''}`}
                  className={
                    'relative flex h-10 w-10 items-center justify-center rounded-full border-2 ' +
                    (earned
                      ? 'border-accent-moss bg-card shadow-[0_2px_0_rgba(43,35,29,0.2)]' +
                        (isNew ? ' done-stamp' : ' rotate-6')
                      : 'border-dashed border-ink-muted/40 opacity-50 saturate-0')
                  }
                >
                  <MilestoneStamp className="h-6 w-6" />
                </span>
                <span
                  className="text-center text-[9.5px] font-semibold leading-tight"
                  style={{ color: earned ? undefined : 'var(--ink-muted)' }}
                >
                  {badge.name}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Verkstednotater (§3.4) — håndskrevne notater i Caveat. */}
      {showWorkshop && (
        <div
          className="absolute left-1/2 top-full z-30 mt-2 w-[min(420px,92vw)] -translate-x-1/2 rotate-1 rounded-md border-2 p-4 shadow-clip"
          style={{ borderColor: 'var(--note-border)', background: 'var(--note-bg)' }}
          role="dialog"
          aria-label="Verkstednotater"
        >
          <p className="font-hand text-xl font-bold" style={{ color: 'var(--note-ink)' }}>
            Verkstednotater …
          </p>
          <p className="mt-2 font-hand text-base leading-snug" style={{ color: 'var(--ink)' }}>
            Merkene tjenes ved å markere forsøk som utført — alt lagres i din
            egen nettleser, ingen innlogging. Kategorimerka krever at HELE
            kategorien er fullført; milepælene under gir knips av framgang
            underveis.
          </p>
          <p className="mt-2 font-hand text-base leading-snug" style={{ color: 'var(--ink)' }}>
            psst — noen søkeord avslører et forsøk til som ikke står på
            hylla ennå. Prøv «heisann». 🤫
          </p>
          <button
            type="button"
            onClick={() => setShowWorkshop(false)}
            className="mt-3 rounded-full border px-3 py-1 font-sans text-xs font-semibold"
            style={{ borderColor: 'var(--note-border)', color: 'var(--note-ink)' }}
          >
            Lukk notatene
          </button>
        </div>
      )}
    </section>
  );
}