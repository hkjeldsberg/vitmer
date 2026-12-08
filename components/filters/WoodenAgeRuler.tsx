'use client';

import { HandDrawnCircleSVG } from '@/components/icons/JournalChromeIcons';
import {
  AGE_BRACKET_LABELS,
  EXACT_AGES,
  type AgeBracket,
} from '@/lib/types';

/**
 * WoodenAgeRuler — toradet aldersfilter (design/DESIGN_PLAN.md §3, fase 3).
 *
 * Rad 1: fire masking-tape-striper med utviklingstrinn og vekslende
 * rotasjon. Rad 2: trelinjal med ni sirkulære brikker for eksakt alder;
 * aktive brikker får håndtegnet blekksirkel, og brikkene som hører til
 * et valgt tape-trinn fremheves.
 */

const BRACKET_ORDER: AgeBracket[] = [
  'smabarn',
  'barnehage',
  'smasole',
  'mellomtrinn',
];

/** Aldre som hører til hvert tape-trinn (for synkron fremheving). */
const BRACKET_AGES: Record<AgeBracket, number[]> = {
  smabarn: [2, 3],
  barnehage: [4, 5],
  smasole: [6, 7],
  mellomtrinn: [8, 9, 10],
};

/** Alternerende rotasjon per stribes: -1deg, 0.8deg, -1deg, 0.8deg. */
const TAPE_ROTATIONS = [
  '-rotate-1',
  'rotate-[0.8deg]',
  '-rotate-1',
  'rotate-[0.8deg]',
] as const;

export function WoodenAgeRuler({
  selectedBracket,
  onBracketChange,
  selectedAge,
  onAgeChange,
}: {
  selectedBracket: AgeBracket | null;
  onBracketChange: (bracket: AgeBracket | null) => void;
  selectedAge: number | null;
  onAgeChange: (age: number | null) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Rad 1: masking-tape-trinn */}
      <div className="flex flex-wrap gap-3" role="group" aria-label="Aldersgruppe">
        {BRACKET_ORDER.map((bracket, i) => {
          const active = selectedBracket === bracket;
          return (
            <button
              key={bracket}
              type="button"
              aria-pressed={active}
              onClick={() => onBracketChange(active ? null : bracket)}
              className={`masking-tape px-5 py-2 font-hand text-lg leading-tight transition-transform hover:-translate-y-0.5 ${TAPE_ROTATIONS[i]} ${
                active
                  ? 'font-bold text-ink-primary underline decoration-accent-terracotta decoration-2 underline-offset-4'
                  : 'text-ink-muted'
              }`}
            >
              {AGE_BRACKET_LABELS[bracket]}
            </button>
          );
        })}
      </div>

      {/* Rad 2: eksakt alder på trelinjal */}
      <div>
        <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Eksakt alder
        </p>
        <div className="rounded-md border-2 border-wood-dark bg-wood-light px-2 pb-3 pt-2 shadow-shelf sm:px-4">
          {/* Brikkerad: scrollbart på smale skjermer (375px) slik at
              40px-berørgsmål får plass uten sideoverflyt. */}
          <div className="flex items-start justify-between gap-1 overflow-x-auto pb-2">
            {EXACT_AGES.map((age) => {
              const active = selectedAge === age;
              const inSelectedBracket =
                selectedBracket !== null && BRACKET_AGES[selectedBracket].includes(age);
              return (
                <div key={age} className="flex flex-col items-center">
                  {/* Dekkemerke øverst på linjalen */}
                  <span
                    className="mb-1 h-2.5 w-px bg-ink-primary/50"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-label={`${age} år`}
                    onClick={() => onAgeChange(active ? null : age)}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full border font-sans text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                      active
                        ? 'border-ink-primary bg-card text-ink-primary'
                        : 'border-wood-dark bg-page text-ink-muted'
                    } ${!active && inSelectedBracket ? 'ring-2 ring-ink-primary/30' : ''}`}
                  >
                    {age}
                    {active && (
                      <HandDrawnCircleSVG className="pointer-events-none absolute -inset-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+0.75rem)]" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}