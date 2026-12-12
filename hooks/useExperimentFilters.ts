'use client';

import { useCallback, useDeferredValue, useMemo, useRef, useState } from 'react';
import { pickSurprise, surprisePool } from '@/lib/random';
import { isSecretUnlocked } from '@/lib/secret';
import {
  ageBracket,
  matchesFilters,
  type AgeBracket,
  type Category,
  type Experiment,
  type PantryStaple,
  type TimeBucket,
} from '@/lib/types';

/**
 * useExperimentFilters — sentral filterstate for feltjournalen
 * (design/DESIGN_PLAN.md §2). Holder søk, aldersgruppe (utviklingstrinn),
 * eksakt alder, forrådsvarer, tidsbruk og kategori, og eksponerer
 * filtrerte forsøk, nullstilling og «Overrask meg!»-trekk.
 *
 * Filtreringen gjenbruker `matchesFilters` fra lib/types.ts slik at
 * oppføring av hva som teller som et treff holder seg uendret.
 */
export function useExperimentFilters(experiments: Experiment[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeBracket | null>(null);
  const [selectedExactAge, setSelectedExactAge] = useState<number | null>(null);
  const [selectedIngredients, setSelectedIngredients] = useState<PantryStaple[]>([]);
  const [selectedDuration, setSelectedDuration] = useState<TimeBucket | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Husk sist trukket forsøk slik at «Overrask meg!» ikke lander på
  // samme to ganger på rad (lib/random.ts).
  const lastPickedId = useRef<string | null>(null);

  const toggleIngredient = useCallback((key: PantryStaple) => {
    setSelectedIngredients((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }, []);

  // Søket drives av useDeferredValue (FEATURES_V2 §1.3): inputsfeltet
  // responderer straks, mens det dyreste — å filtrere og diff-e 110 kort —
  // kjører i en lavere prioritet. Ingen UX-endring, bare jevn typing.
  const deferredQuery = useDeferredValue(searchQuery);

  /* Hemmelighetsordet (§3.1): «heisann» låser opp det hemmelige
     forsøket (#111) i katalogen. Oppføringer filtreres som usualt. */
  const secretUnlocked = isSecretUnlocked(deferredQuery);

  const filteredExperiments = useMemo(() => {
    return experiments.filter((e) => {
      const isSecret = !e.is_published;
      if (isSecret && !secretUnlocked) return false;
      const baseMatch = matchesFilters(e, {
        // Det hemmelige forsøket matcher uansett søkeord (det er jo
        // ordet som låste det opp); øvrige søkes som normal.
        query: isSecret ? '' : deferredQuery,
        age: selectedExactAge,
        time: selectedDuration,
        category: selectedCategory,
        pantry: selectedIngredients,
      });
      if (!baseMatch) return false;
      // Utviklingstrinn (tape-stripe) filtreres i tillegg til eksakt alder.
      if (selectedAgeGroup !== null && ageBracket(e) !== selectedAgeGroup) {
        return false;
      }
      return true;
    });
  }, [
    experiments,
    deferredQuery,
    secretUnlocked,
    selectedAgeGroup,
    selectedExactAge,
    selectedIngredients,
    selectedDuration,
    selectedCategory,
  ]);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedAgeGroup(null);
    setSelectedExactAge(null);
    setSelectedIngredients([]);
    setSelectedDuration(null);
    setSelectedCategory(null);
    lastPickedId.current = null;
  }, []);

  /**
   * «Overrask meg!» — trekker et tilfeldig forsøk fra dem som matcher
   * gjeldende filter (hele katalogen hvis ingen filtre er valgt).
   *
   * `preferSlugs` (§3.6, FEATURES_V2) kan bias-e trekket mot et mindretall
   * av poolen — brukt av sesongdager. Hvis ingen i puljen matcher
   * preferanselisten, bias-es det ikke.
   */
  const pickRandomExperiment = useCallback(
    (preferSlugs?: string[]): Experiment | null => {
      let pool = surprisePool(filteredExperiments, selectedExactAge);
      if (preferSlugs && preferSlugs.length > 0) {
        const preferred = pool.filter((e) => preferSlugs.includes(e.slug));
        if (preferred.length > 0) pool = preferred;
      }
      const picked = pickSurprise(pool, lastPickedId.current);
      if (picked) lastPickedId.current = picked.id;
      return picked;
    },
    [filteredExperiments, selectedExactAge],
  );

  return {
    searchQuery,
    setSearchQuery,
    selectedAgeGroup,
    setSelectedAgeGroup,
    selectedExactAge,
    setSelectedExactAge,
    selectedIngredients,
    toggleIngredient,
    selectedDuration,
    setSelectedDuration,
    selectedCategory,
    setSelectedCategory,
    filteredExperiments,
    resetFilters,
    pickRandomExperiment,
  };
}