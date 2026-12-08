'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { pickSurprise, surprisePool } from '@/lib/random';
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

  const filteredExperiments = useMemo(() => {
    return experiments.filter((e) => {
      if (!e.is_published) return false;
      const baseMatch = matchesFilters(e, {
        query: searchQuery,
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
    searchQuery,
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
   */
  const pickRandomExperiment = useCallback((): Experiment | null => {
    const pool = surprisePool(filteredExperiments, selectedExactAge);
    const picked = pickSurprise(pool, lastPickedId.current);
    if (picked) lastPickedId.current = picked.id;
    return picked;
  }, [filteredExperiments, selectedExactAge]);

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