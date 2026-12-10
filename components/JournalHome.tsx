'use client';

import { useState } from 'react';
import { JournalSpread } from '@/components/layout/JournalSpread';
import { JournalHeader } from '@/components/header/JournalHeader';
import { BadgeShelf } from '@/components/header/BadgeShelf';
import { SearchCapsule } from '@/components/filters/SearchCapsule';
import { NotepadFilters } from '@/components/filters/NotepadFilters';
import { PantryShelfFilter } from '@/components/filters/PantryShelfFilter';
import { WoodenAgeRuler } from '@/components/filters/WoodenAgeRuler';
import { ExperimentGrid } from '@/components/experiments/ExperimentGrid';
import ExperimentDetail from '@/components/ExperimentDetail';
import { useExperimentFilters } from '@/hooks/useExperimentFilters';
import type { Experiment } from '@/lib/types';

/**
 * JournalHome — klient skall som setter journalfansiden sammen:
 * toppehode, asymmetrisk filteroppslag (7/12 + 5/12 på lg) og
 * eksponatgriddet (design/DESIGN_PLAN.md §3, fase 3–4).
 *
 * Draget av serverstanden via app/page.tsx, som henter forsøkene fra
 * `vitmer.experiments` eller de lokale POC-dataene (lib/data.ts).
 */
export default function JournalHome({
  experiments,
}: {
  experiments: Experiment[];
}) {
  const filters = useExperimentFilters(experiments);
  const [selected, setSelected] = useState<Experiment | null>(null);

  const handleRandomize = () => {
    const picked = filters.pickRandomExperiment();
    if (picked) setSelected(picked);
  };

  return (
    <JournalSpread>
      <JournalHeader onRandomize={handleRandomize} />

      {/* Telleverk og kategorimerker (PRD fase 2, oppgave 2) — lagret lokalt. */}
      <BadgeShelf experiments={experiments} />

      {/* Asymmetrisk filteroppslag: venstre kolonne (søk, alder, skap)
          og høyre notatbokkolonne. Stables under lg. */}
      <div className="mt-9 grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <SearchCapsule
            value={filters.searchQuery}
            onChange={filters.setSearchQuery}
          />
          <WoodenAgeRuler
            selectedBracket={filters.selectedAgeGroup}
            onBracketChange={filters.setSelectedAgeGroup}
            selectedAge={filters.selectedExactAge}
            onAgeChange={filters.setSelectedExactAge}
          />
          <PantryShelfFilter
            selected={filters.selectedIngredients}
            onToggle={filters.toggleIngredient}
          />
        </div>
        <div className="lg:col-span-5">
          <NotepadFilters
            selectedTime={filters.selectedDuration}
            onTimeChange={filters.setSelectedDuration}
            selectedCategory={filters.selectedCategory}
            onCategoryChange={filters.setSelectedCategory}
          />
        </div>
      </div>

      <ExperimentGrid
        experiments={filters.filteredExperiments}
        onSelect={setSelected}
        onReset={filters.resetFilters}
      />

      {selected && (
        <ExperimentDetail experiment={selected} onClose={() => setSelected(null)} />
      )}
    </JournalSpread>
  );
}