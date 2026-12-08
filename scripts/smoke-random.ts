/**
 * VitMer — røyktest for «Overrask meg!» (PRD §5, fase 3).
 *
 * Kjøres med `npm run smoke`. Tester den rene trekke-logikken mot de lokale
 * POC-dataene uten nettleser eller rammeverk:
 *   node --experimental-strip-types scripts/smoke-random.ts
 */

import { POC_EXPERIMENTS } from '../lib/experiments.ts';
import { experimentFitsAge, pickSurprise, surprisePool } from '../lib/random.ts';

let failures = 0;

function check(label: string, condition: boolean) {
  const mark = condition ? 'ok  ' : 'FAIL';
  if (!condition) failures += 1;
  console.log(`${mark}  ${label}`);
}

// 1. Puljen uten alder = alle publiserte forsøk.
const all = surprisePool(POC_EXPERIMENTS, null);
check('pool uten alder inneholder alle POC-forsøk', all.length === POC_EXPERIMENTS.length);
check('alle POC-forsøk er publiserte', all.every((e) => e.is_published));

// 2. Aldersfiltrering treffer riktig aldersspenn.
const forTwo = surprisePool(POC_EXPERIMENTS, 2);
check('alder 2 gir kun forsøk som anbefaler 2 år', forTwo.every((e) => experimentFitsAge(e, 2)));
check('alder 2 matcher «Flyte eller synke?»', forTwo.some((e) => e.slug === 'flyte-eller-synke'));
check('alder 2 utelukker 6–10-årsforsøket', !forTwo.some((e) => e.slug === 'selvoppblasende-ballong'));

const forTen = surprisePool(POC_EXPERIMENTS, 10);
check('alder 10 matcher «Selvoppblåsende ballong»', forTen.some((e) => e.slug === 'selvoppblasende-ballong'));

// 3. Upubliserte forsøk skal aldri kunne trekkes.
const withDraft = [...POC_EXPERIMENTS, { ...POC_EXPERIMENTS[0], id: 'draft', slug: 'draft', is_published: false }];
check('upubliserte forsøk holdes utenfor puljen', surprisePool(withDraft, null).every((e) => e.is_published));

// 4. Trekket returnerer et medlem av puljen for alle random-verdier.
check('trekk med random=0 gir første kandidat', pickSurprise(all, null, () => 0)?.slug === all[0].slug);
check('trekk med random=0.999 gir siste kandidat', pickSurprise(all, null, () => 0.999)?.slug === all[all.length - 1].slug);

// 5. Samme forsøk unngås to ganger på rad når puljen er større enn 1.
const again = pickSurprise(all, all[0].id, () => 0);
check('trekk ekskluderer forrige forsøk', again !== null && again.id !== all[0].id);

// 6. Tom pulje gir null (ingen krasj).
check('tom pulje gir null', pickSurprise([], null) === null);
check('alder uten treff gir tom pulje og null', pickSurprise(surprisePool(POC_EXPERIMENTS, 99), null) === null);

// 7. Alle aldre 2–10 har minst ett forslag i POC-settet.
for (let age = 2; age <= 10; age += 1) {
  const pool = surprisePool(POC_EXPERIMENTS, age);
  check(`alder ${age} har minst ett forslag`, pool.length >= 1);
}

if (failures > 0) {
  console.error(`\n${failures} sjekk(er) feilet.`);
  process.exit(1);
}
console.log('\nAlle røyktester for «Overrask meg!» passerte.');
