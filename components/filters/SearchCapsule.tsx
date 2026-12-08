'use client';

import { MagnifyingGlassSVG } from '@/components/icons/JournalChromeIcons';

/**
 * SearchCapsule — kullfarget søkekapsel med overlappende
 * forstørrelsesglass og tøm-knapp (design/DESIGN_PLAN.md §3, fase 3).
 */
export function SearchCapsule({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <label htmlFor="vitmer-sok" className="sr-only">
        Søk
      </label>
      <input
        id="vitmer-sok"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Søk: melk, natron, eddik..."
        autoComplete="off"
        className="w-full rounded-full border border-ink-primary/20 bg-[#3A3A38] py-3 pl-5 pr-24 font-sans text-base text-page placeholder:italic placeholder:text-page/60 focus:outline-none focus:ring-2 focus:ring-accent-ochre"
      />
      {value !== '' && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Tøm søket"
          className="absolute right-12 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full font-sans text-lg text-page/70 transition-colors hover:bg-page/10 hover:text-page"
        >
          ×
        </button>
      )}
      {/* Overlappende forstørrelsesglass på høyre kant */}
      <MagnifyingGlassSVG className="pointer-events-none absolute -right-3 top-1/2 h-12 w-12 -translate-y-1/2 rotate-12 drop-shadow-sm" />
    </div>
  );
}