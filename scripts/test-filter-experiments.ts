/**
 * VitMer — enhetstester for lib/filterExperiments.ts.
 *
 * Kjøres med `npm run test:filters`:
 *   node --experimental-strip-types scripts/test-filter-experiments.ts
 *
  * Bruker syntetiske fixtures i stedet for POC-dataene slik at testene
 * er deterministiske og uavhengige av kataloginnholdet (PRD §2.2).
 */

import type { Experiment } from '../lib/types.ts';
import {
  countActiveFilters,
  filterExperiments,
  matchesExperimentFilter,
} from '../lib/filterExperiments.ts';

let failures = 0;

function check(label: string, condition: boolean) {
  const mark = condition ? 'ok  ' : 'FAIL';
  if (!condition) failures += 1;
  console.log(`${mark}  ${label}`);
}

/** Lag et minimalt, gyldig forsøk med enkle overskrivninger. */
function makeExperiment(overrides: Partial<Experiment> & { slug: string }): Experiment {
  return {
    id: overrides.slug,
    title: `Forsøk ${overrides.slug}`,
    summary: 'En kort beskrivelse.',
    age_min: 2,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [],
    steps: [],
    science_simple: 'Enkel forklaring.',
    science_advanced: 'Avansert forklaring.',
    safety_note: null,
    image_url: null,
    is_published: true,
    created_at: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

const catalog: Experiment[] = [
  makeExperiment({ slug: 'a-smabarn-kort', age_min: 2, age_max: 3, category: 'biologi' }),
  makeExperiment({
    slug: 'b-mellomtrinn-lang',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 30,
    active_time_mins: 60,
    category: 'fysikk',
    materials: [
      { item: 'Natron', amount: '1 ts', pantry_staple: true, staple_key: 'natron' },
      { item: 'Eddik', amount: '1 dl', pantry_staple: true, staple_key: 'eddik' },
    ],
  }),
  makeExperiment({
    slug: 'c-kladder-fysikk',
    age_min: 5,
    age_max: 7,
    mess_level: 'mye',
    category: 'fysikk',
  }),
  makeExperiment({ slug: 'd-utkast', is_published: false }),
];

// 1. Uten filtre kommer alt publiserte med, i rekkefølge.
const none = filterExperiments(catalog);
check('ingen filtre gir alle publiserte forsøk', none.length === 3);
check('rekkefølge beholdes', none.map((e) => e.slug).join(',') === 'a-smabarn-kort,b-mellomtrinn-lang,c-kladder-fysikk');

// 2. Upubliserte forsøk filtreres alltid bort.
check('upubliserte forsøk holdes borte', !none.some((e) => e.slug === 'd-utkast'));

// 3. Kategori-filtrering.
const fysikk = filterExperiments(catalog, { category: 'fysikk' });
check('kategori fysikk gir to treff', fysikk.map((e) => e.slug).join(',') === 'b-mellomtrinn-lang,c-kladder-fysikk');

// 4. Eksakt alder (matchesFilters-regel).
const forFive = filterExperiments(catalog, { age: 5 });
check('alder 5 treffer bare 5–7-årsforsøket', forFive.map((e) => e.slug).join(',') === 'c-kladder-fysikk');
const forEleven = filterExperiments(catalog, { age: 11 });
check('alder 11 (utenfor 2–10) gir tomt resultat', forEleven.length === 0);

// 5. Utviklingstrinn (ageGroup) filtrerer i tillegg til eksakt alder.
const smabarn = filterExperiments(catalog, { ageGroup: 'smabarn' });
check('aldersgruppen smabarn gir bare 2–3-årsforsøket', smabarn.map((e) => e.slug).join(',') === 'a-smabarn-kort');
const both = filterExperiments(catalog, { age: 5, ageGroup: 'smasole' });
check('alder + aldersgruppe kombineres (OG)', both.map((e) => e.slug).join(',') === 'c-kladder-fysikk');
const clash = filterExperiments(catalog, { age: 2, ageGroup: 'mellomtrinn' });
check('motstridende alder og gruppe gir tomt resultat', clash.length === 0);

// 6. Tidspunkt-bøtter (bucketForMins via matchesFilters).
const lang = filterExperiments(catalog, { time: '30_plus' });
check('tidsbøtte 30_plus plukker kun det lange forsøket', lang.map((e) => e.slug).join(',') === 'b-mellomtrinn-lang');
const kort = filterExperiments(catalog, { time: 'under_10' });
check('tidsbøtte under_10 krever totaltid < 10 min', kort.length === 0);

// 7. Forrådsvarer: alle valgte varer må finnes (OG-semantikk).
const medNatron = filterExperiments(catalog, { pantry: ['natron'] });
check('pantry natron treffer bare forsøket med natron', medNatron.map((e) => e.slug).join(',') === 'b-mellomtrinn-lang');
const ingenVarer = filterExperiments(catalog, { pantry: ['melk'] });
check('pantry-melk gir tomt resultat', ingenVarer.length === 0);

// 8. Søkeord er case-insensitivt og treffer tittel/brødtekst/materialer.
const sok = filterExperiments(catalog, { query: 'EDDIK' });
check('søk er case-insensitivt og treffer materialer', sok.map((e) => e.slug).join(',') === 'b-mellomtrinn-lang');
const tomtSok = filterExperiments(catalog, { query: 'zzz-ingen-treff' });
check('søk uten treff gir tomt resultat', tomtSok.length === 0);
const blandsok = filterExperiments(catalog, { query: '  ' });
check('tomt/blankt søkeord filtrerer ikke bort', blandsok.length === 3);

// 9. matchesExperimentFilter gjenspeiler filterExperiments for ett forsøk.
const a = catalog[0];
check('matchesExperimentFilter: publisert uten filtre', matchesExperimentFilter(a) === true);
check('matchesExperimentFilter: feil kategori gjenkjenner', matchesExperimentFilter(a, { category: 'fysikk' }) === false);
check('matchesExperimentFilter: utkast matcher aldri', matchesExperimentFilter(catalog[3]) === false);

// 10. countActiveFilters teller bare faktiske valg.
check('ingen filter gitt = 0 aktive', countActiveFilters({}) === 0);
check('blankt søkeord teller ikke', countActiveFilters({ query: '   ' }) === 0);
check('alle seks dimensjoner teller', countActiveFilters({
  query: 'melk',
  age: 6,
  ageGroup: 'smasole',
  time: '15_20',
  category: 'kjemi',
  pantry: ['natron', 'eddik'],
}) === 6);

if (failures > 0) {
  console.error(`\n${failures} sjekk(er) feilet.`);
  process.exit(1);
}
console.log('\nAlle enhetstester for lib/filterExperiments.ts passerte.');