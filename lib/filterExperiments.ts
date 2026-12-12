/**
 * VitMer — rene filterhjelperelaterte funksjoner for forsøkskatalogen.
 *
 * Utvider `matchesFilters` fra lib/types.ts med de bitene som ellers bor
 * i hooken `useExperimentFilters`: publiseringssjekk og utviklingstrinn
 * (ageBracket). Slik kan filtreringen testes uten React (PRD §2.2), og
 * hooken kan gjenbruke logikken her én sted.
 *
 * All tekst er på norsk (bokmål) iht. PRD §1.
 */

import {
  EMPTY_FILTERS,
  ageBracket,
  matchesFilters,
  type AgeBracket,
  type Experiment,
  type Filters,
} from './types.ts';

/**
 * Fuller som styres av filterbaren i feltjournalen. I tillegg til
 * `Filters` fra lib/types.ts støtter den utviklingstrinn
 * (aldersgruppe-tape-stripen), som filtreres i tillegg til eksakt alder.
 */
export interface ExperimentFilterOptions extends Partial<Filters> {
  /** Utviklingstrinn («Småbarn», «Barnehage», …), valgfritt. */
  ageGroup?: AgeBracket | null;
}

/** Standardvalg: ingen aktive filter — alt publisert kommer med. */
const DEFAULTS: ExperimentFilterOptions = {
  ...EMPTY_FILTERS,
  ageGroup: null,
};

/**
 * Sjekk om ett forsøk matcher gitte filtervalg.
 *
 * Regler (speiler PRD §2.2 og `useExperimentFilters`):
 * 1. Upubliserte forsøk matcher aldri.
 * 2. `matchesFilters` fra lib/types.ts avgjør søk, alder, tid, kategori
 *    og forrådsvarer — én kilde til sannhet for hva som teller som treff.
 * 3. `ageGroup` (utviklingstrinn) filtreres i tillegg til eksakt alder.
 *
 * @param experiment - Forsøket som skal sjekkes.
 * @param options - Valgte filterverdier; manglende felter regnes som inaktive.
 * @returns `true` hvis forsøket skal vises med gjeldende filtre.
 */
export function matchesExperimentFilter(
  experiment: Experiment,
  options: ExperimentFilterOptions = DEFAULTS,
): boolean {
  if (!experiment.is_published) return false;
  if (!matchesFilters(experiment, { ...EMPTY_FILTERS, ...options })) return false;
  if (options.ageGroup != null && ageBracket(experiment) !== options.ageGroup) return false;
  return true;
}

/**
 * Filtrer hele katalogen ned til de publiserte forsøkene som matcher
 * alle valgte filter. Rekkfølgen i inndata beholdes (stabilt resultat).
 *
 * @param experiments - Hele katalogen (typisk fra `fetchExperiments`).
 * @param options - Valgte filterverdier; tomt objekt = ingen filtrering.
 * @returns Et nytt array med bare forsøkene som matcher.
 */
export function filterExperiments(
  experiments: Experiment[],
  options: ExperimentFilterOptions = DEFAULTS,
): Experiment[] {
  return experiments.filter((e) => matchesExperimentFilter(e, options));
}

/**
 * Tell hvor mange aktive (icke-tomme) filter-valg brukeren har gjort —
 * brukt av filterbaren for å vise «Nullstill» bare når noe er valgt.
 *
 * @param options - Valgte filterverdier.
 * @returns Antall filterdimensioner med aktivt valg (0–6).
 */
export function countActiveFilters(options: ExperimentFilterOptions): number {
  let count = 0;
  if (options.query !== undefined && options.query.trim() !== '') count += 1;
  if (options.age != null) count += 1;
  if (options.ageGroup != null) count += 1;
  if (options.time != null) count += 1;
  if (options.category != null) count += 1;
  if (options.pantry !== undefined && options.pantry.length > 0) count += 1;
  return count;
}