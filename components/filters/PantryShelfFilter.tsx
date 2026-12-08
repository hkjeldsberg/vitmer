'use client';

import { HandDrawnCheckSVG } from '@/components/icons/JournalChromeIcons';
import { PANTRY_ICONS } from '@/components/icons/PantryIcons';
import { PANTRY_LABELS, PANTRY_STAPLES, type PantryStaple } from '@/lib/types';

/**
 * PantryShelfFilter — illustrert trehyll med de seks faste forrådsnipene.
 * Valgte varer løftes (-translate-y-1.5) og får håndtegnet hake
 * (design/DESIGN_PLAN.md §3, fase 3).
 */
export function PantryShelfFilter({
  selected,
  onToggle,
}: {
  selected: PantryStaple[];
  onToggle: (key: PantryStaple) => void;
}) {
  return (
    <div>
      <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
        Hva har vi i skapet?
      </p>
      <div className="relative">
        {/* Varer på hyllen */}
        <ul className="flex flex-wrap items-end justify-center gap-x-3 gap-y-3 px-3 pb-3 sm:px-5">
          {PANTRY_STAPLES.map((key) => {
            const Icon = PANTRY_ICONS[key];
            const isSelected = selected.includes(key);
            return (
              <li key={key}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onToggle(key)}
                  className={`flex w-20 flex-col items-center gap-1.5 transition-transform duration-150 ${
                    isSelected
                      ? '-translate-y-1.5'
                      : 'hover:-translate-y-1'
                  }`}
                >
                  <span className="relative">
                    <Icon className="h-12 w-12" />
                    {isSelected && (
                      <HandDrawnCheckSVG className="absolute -right-2.5 -top-2 h-5 w-5" />
                    )}
                  </span>
                  <span
                    className={`font-hand text-sm leading-none ${
                      isSelected
                        ? 'font-bold text-ink-primary'
                        : 'text-ink-muted'
                    }`}
                  >
                    {PANTRY_LABELS[key]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Hyllerekke med mørk underkant */}
        <div
          className="h-3 rounded-sm border-b-8 border-wood-dark bg-wood-light"
          aria-hidden="true"
        />

        {/* Trebeslag under endene */}
        <div
          className="absolute left-6 top-full h-5 w-3 rounded-b-sm bg-wood-dark"
          aria-hidden="true"
        />
        <div
          className="absolute right-6 top-full h-5 w-3 rounded-b-sm bg-wood-dark"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}