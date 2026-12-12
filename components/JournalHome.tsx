'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { JournalSpread } from '@/components/layout/JournalSpread';
import { JournalHeader } from '@/components/header/JournalHeader';
import { BadgeShelf } from '@/components/header/BadgeShelf';
import { SearchCapsule } from '@/components/filters/SearchCapsule';
import { NotepadFilters } from '@/components/filters/NotepadFilters';
import { PantryShelfFilter } from '@/components/filters/PantryShelfFilter';
import { WoodenAgeRuler } from '@/components/filters/WoodenAgeRuler';
import { ExperimentGrid } from '@/components/experiments/ExperimentGrid';
import ExperimentDetail from '@/components/ExperimentDetail';
import { NightExpedition } from '@/components/NightExpedition';
import { ResearchLog } from '@/components/ResearchLog';
import { SeasonalDressing } from '@/components/SeasonalDressing';
import { TrailSticker } from '@/components/TrailSticker';
import { useExperimentFilters } from '@/hooks/useExperimentFilters';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import { useShakeToRandomize } from '@/hooks/useShakeToRandomize';
import { SECRET_EXPERIMENT } from '@/lib/experiments';
import { getSeasonalInfo } from '@/lib/seasonal';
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
  /* Det hemmelige forsøket (#111, §3.1) følger med i filterlisten,
     men er upublisert — det dukker først opp når search-ordet «heisann»
     låser det opp. Dedupe på slug i tilfelle det noen gang publiseres
     i Supabase. BadgeShelf/ResearchLog får den publiserte listen. */
  const allExperiments = useMemo(
    () =>
      experiments.some((e) => e.slug === SECRET_EXPERIMENT.slug)
        ? experiments
        : [...experiments, SECRET_EXPERIMENT],
    [experiments],
  );

  const filters = useExperimentFilters(allExperiments);
  const [selected, setSelected] = useState<Experiment | null>(null);

  /* Sesongdag (§2.3/§3.6): beregnet én gang per lasting — siden er
     statisk uansett, så en nattovergang midt i en økt er likegyldig. */
  const seasonal = useMemo(() => getSeasonalInfo(), []);

  const handleRandomize = () => {
    /* §3.6: på særs dager bias-es halve trekkene mot sesongforsøkene. */
    const prefer =
      seasonal.key !== null && Math.random() < 0.5 ? seasonal.slugs : undefined;
    const picked = filters.pickRandomExperiment(prefer);
    if (picked) setSelected(picked);
  };

  /* §3.2: Konami-koden utløser Natteekspedisjon i ti sekunder. */
  const [nightActive, setNightActive] = useState(false);
  const nightTimer = useRef<number | null>(null);
  useKonamiCode(() => {
    setNightActive(true);
    if (nightTimer.current !== null) window.clearTimeout(nightTimer.current);
    nightTimer.current = window.setTimeout(() => setNightActive(false), 10_000);
  });
  useEffect(() => {
    return () => {
      if (nightTimer.current !== null) window.clearTimeout(nightTimer.current);
    };
  }, []);

  /* §3.3: risting av telefonen trigger «Overrask meg!» på pekeenheter. */
  const { status: shakeStatus, requestPermission } = useShakeToRandomize(handleRandomize);

  /* §3.5: konsollen hilser på voksne — én gang per sesjon. */
  useEffect(() => {
    try {
      if (sessionStorage.getItem('vitmer-konsol-hilsen')) return;
      sessionStorage.setItem('vitmer-konsol-hilsen', '1');
    } catch {
      /* privat modus — hils likevel */
    }
    console.log(
      '%cVitMer',
      'font-size: 1.4rem; font-weight: bold; color: #c2552f;',
      '\nHei, forelder! 💡 Tips: åpne et forsøk og velg «Skriv ut» for å få et forsøkark med sjekkboksliste og notatlinjer.',
    );
  }, []);

  return (
    <JournalSpread>
      {/* §1.2: hopp til innhold for tastaturbrukere — lenken er skjult
          før fokusering. */}
      <a href="#hovedinnhold" className="skip-link">
        Hopp til innhold
      </a>
      {/* Alt utenom modalen pakkes i .journal-content slik at utskrift kan
          skjemme vekk journalen når vi printer forsøkarket eller loggen. */}
      <div className="journal-content" id="hovedinnhold" tabIndex={-1}>
        <JournalHeader
          onRandomize={handleRandomize}
          randomizeLabel={
            seasonal.key !== null ? 'Overrask meg! (særs dag i dag)' : undefined
          }
        />

        {/* Sesongdrakt (§2.3): flaggbelusning, snøfnugg eller blomster. */}
        {seasonal.key !== null && <SeasonalDressing season={seasonal.key} />}

        {/* §3.3: på iOS vises en tape-lapp som ber om riste-tilgang. */}
        {shakeStatus === 'needs-permission' && (
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={requestPermission}
              className="masking-tape rotate-1 px-5 py-2 font-hand text-lg font-bold text-ink-primary"
              title="Aktiver risting for «Overrask meg!»"
            >
              Rist meg for en overraskelse!
            </button>
          </div>
        )}

        {/* Telleverk og kategorimerker (PRD fase 2, oppgave 2) — lagret lokalt. */}
        <BadgeShelf experiments={experiments} />

        {/* Skjult spor (§3.7): doodle-merke når alle fragmenter er funnet. */}
        <TrailSticker />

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
      </div>

      {/* Forskningsloggen: skjult her, skrives ut via BadgeShelf (§4.2). */}
      <ResearchLog experiments={experiments} />

      {/* Natteekspedisjon (§3.2): ti-sekunders nattblå drakt over alt. */}
      <NightExpedition active={nightActive} />

      {selected && (
        <ExperimentDetail experiment={selected} onClose={() => setSelected(null)} />
      )}
    </JournalSpread>
  );
}