/**
 * VitMer — hemmeligheter (FEATURES_V2 §3.1).
 *
 * Et search-ord som låser opp det hemmelige forsøket (#111) i
 * katalogen. Holdt bevisst enkel og ren, slik at både filteringen i
 * useExperimentFilters og eventuelle tester kan dele samme kilde.
 *
 * Oppdaget barn deler ordet — det er meningen.
 */

export const SECRET_UNLOCK_QUERY = 'heisann';

/** Er search-ordet hemmelighetsordet? (trimmet, case-insensitivt) */
export function isSecretUnlocked(query: string): boolean {
  return query.trim().toLowerCase() === SECRET_UNLOCK_QUERY;
}