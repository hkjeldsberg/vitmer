'use client';

import { CATEGORY_ILLUSTRATIONS } from '@/components/icons/CategoryIcons';
import { CEL_SCENE_BY_SLUG } from '@/components/thumbnails/CelScenes';
import { useCompletedExperiments } from '@/hooks/useCompletedExperiments';
import {
  CATEGORY_LABELS,
  MESS_LABELS,
  formatAge,
  formatTime,
  type Category,
  type Experiment,
} from '@/lib/types';

/**
 * ExperimentCard — eksponatkort i naturjournalstil (design/DESIGN_PLAN.md
 * §3, fase 4). Organisk rotasjon som retter seg opp og løfter seg ved
 * hover; illustrert topframe med masking-tape-lapp; kraftpapirtagger
 * med alder, varighet, søl-stempel og kategoribadge.
 */

/** Subtile kategoritoner for badge (speiler NotepadFilters). */
const CATEGORY_TINTS: Record<Category, string> = {
  kjemi: 'bg-accent-moss/10 text-accent-moss',
  biologi: 'bg-accent-ochre/20 text-accent-olive',
  fysikk: 'bg-accent-terracotta/10 text-accent-terracotta',
  vaer_og_natur: 'bg-accent-slate/10 text-accent-slate',
};

/**
 * Deterministisk helling per slug (±0,4°) slik at korta føles festet til
 * en avisside med nål i stedet for et maskinelt layout (FEATURES_V2 §2.6).
 * Samme slug gir alltid samme helling — også etter rebuild.
 */
function slugTilt(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 100000;
  }
  return (hash / 100000 - 0.5) * 0.8;
}

export function ExperimentCard({
  experiment,
  onSelect,
}: {
  experiment: Experiment;
  onSelect: (experiment: Experiment) => void;
}) {
  const Illustration = CATEGORY_ILLUSTRATIONS[experiment.category];
  // Cel-shaet 2,5D-miniatyrbilde (design/CEL_KIT.md) har førsteprioritet;
  // ellers statisk kategorilillustasjon som før.
  const Scene = CEL_SCENE_BY_SLUG[experiment.slug];
  // «Utført»-merking fra localStorage (PRD fase 2, oppgave 2) — kortet
  // får et blekkstempel som bankes ned over arket med fjær-animasjon.
  const { isCompleted } = useCompletedExperiments();
  const done = isCompleted(experiment.slug);

  return (
    <button
      type="button"
      data-category={experiment.category}
      onClick={() => onSelect(experiment)}
      style={{ rotate: `${slugTilt(experiment.slug)}deg` }}
      className="exp-card-cell group flex flex-col overflow-hidden rounded-lg border border-ink-primary/10 bg-card text-left shadow-paper transition-all duration-150 hover:-translate-y-1 hover:shadow-clip active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-terracotta"
    >
      {/* Topframe med illustrasjon og tape-lapp */}
      <div className="exp-card__hero relative flex h-36 items-center justify-center overflow-hidden border-b border-ink-primary/10 bg-[var(--c-page)]">
        <span
          className="masking-tape absolute -top-1.5 left-6 h-5 w-16 -rotate-3 z-10"
          aria-hidden="true"
        />
        {Scene ? (
          <div className="absolute inset-0" aria-hidden="true">
            <Scene />
          </div>
        ) : (
          <Illustration className="h-24 w-24 transition-transform duration-150 group-hover:scale-105" />
        )}
        {/* «Utført»-stempel: doble ringer og håndskrift, som slås ned
            på arket med spring-animasjon (globals.css .done-stamp). */}
        {done && (
          <span className="done-stamp pointer-events-none absolute right-2.5 top-2.5 z-20 flex h-14 w-14 items-center justify-center rounded-full border-[2.5px] border-accent-terracotta/85 bg-card/85 text-accent-terracotta">
            <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-accent-terracotta/70 font-hand text-[0.85rem] font-bold leading-none">
              Utført!
            </span>
          </span>
        )}
      </div>

      {/* Kropp */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-serif text-lg font-bold leading-snug text-ink-primary">
          {experiment.title}
          {done && <span className="sr-only"> (utført)</span>}
        </h3>
        <p className="line-clamp-2 font-sans text-sm leading-relaxed text-ink-muted">
          {experiment.summary}
        </p>

        {/* Kraftpapirtagger */}
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
          <span className="rounded border border-ink-primary/15 bg-canvas/50 px-2 py-0.5 font-sans text-[0.7rem] font-semibold text-ink-muted">
            {formatAge(experiment)}
          </span>
          <span className="rounded border border-ink-primary/15 bg-canvas/50 px-2 py-0.5 font-sans text-[0.7rem] font-semibold text-ink-muted">
            {formatTime(experiment)}
          </span>
          {/* Søl-nivå som blekkstempel */}
          <span className="-rotate-1 rounded border border-accent-terracotta/50 px-2 py-0.5 font-sans text-[0.7rem] font-bold uppercase tracking-wide text-accent-terracotta">
            {MESS_LABELS[experiment.mess_level]}
          </span>
          {/* Kategoribadge */}
          <span
            className={`rounded px-2 py-0.5 font-sans text-[0.7rem] font-semibold ${CATEGORY_TINTS[experiment.category]}`}
          >
            {CATEGORY_LABELS[experiment.category]}
          </span>
        </div>
      </div>
    </button>
  );
}