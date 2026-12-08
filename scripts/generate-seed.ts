/**
 * VitMer — generator for `supabase/migrations/002_seed_full_catalog.sql`.
 *
 * Genererer insert-setninger for hele POC-katalogen i `lib/experiments.ts`
 * mot `vitmer.experiments`, med samme kolonnliste som migrasjon `001`.
 * `001` skal aldri endres (kan allerede være applied) — dette er en egen
 * migrasjon kun for seed-data.
 *
 * Kjøres med:
 *   node --experimental-strip-types scripts/generate-seed.ts
 *
 * Selve SQL-filen appliceres IKKE her: det krever `service_role`-nøkkel
 * (skriver bypasser RLS) og gjøres manuelt av brukeren i Supabase.
 */

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { POC_EXPERIMENTS } from '../lib/experiments.ts';
import {
  CATEGORIES,
  MESS_LEVELS,
  SUPERVISION_LEVELS,
  AGE_MIN,
  AGE_MAX,
  type Experiment,
} from '../lib/types.ts';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outPath = join(root, 'supabase', 'migrations', '002_seed_full_catalog.sql');

/** Assert at raden oppfyller DB-begrensningene i `001` før vi serializer. */
function assertConstraints(e: Experiment) {
  const where = `(${e.slug})`;
  if (!Number.isInteger(e.age_min) || e.age_min < AGE_MIN) {
    throw new Error(`age_min ${e.age_min} < ${AGE_MIN} ${where}`);
  }
  if (!Number.isInteger(e.age_max) || e.age_max > AGE_MAX) {
    throw new Error(`age_max ${e.age_max} > ${AGE_MAX} ${where}`);
  }
  if (e.age_max < e.age_min) {
    throw new Error(`age_max ${e.age_max} < age_min ${e.age_min} ${where}`);
  }
  if (!MESS_LEVELS.includes(e.mess_level)) {
    throw new Error(`ugyldig mess_level «${e.mess_level}» ${where}`);
  }
  if (!SUPERVISION_LEVELS.includes(e.supervision)) {
    throw new Error(`ugyldig supervision «${e.supervision}» ${where}`);
  }
  if (!CATEGORIES.includes(e.category)) {
    throw new Error(`ugyldig category «${e.category}» ${where}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)) {
    throw new Error(`mistenkelig slug ${where}`);
  }
}

/** SQL-single-quote-escaping; jsonb serializeres via JSON.stringify. */
function sqlText(value: string | null): string {
  if (value === null) return 'null';
  return `'${value.replace(/'/g, "''")}'`;
}

function sqlJsonb(value: unknown): string {
  return `'${JSON.stringify(value).replace(/'/g, "''")}'::jsonb`;
}

function row(e: Experiment): string {
  const cells = [
    sqlText(e.slug),
    sqlText(e.title),
    sqlText(e.summary),
    String(e.age_min),
    String(e.age_max),
    String(e.prep_time_mins),
    String(e.active_time_mins),
    sqlText(e.mess_level),
    sqlText(e.supervision),
    sqlText(e.category),
    sqlJsonb(e.materials),
    sqlJsonb(e.steps),
    sqlText(e.science_simple),
    sqlText(e.science_advanced),
    sqlText(e.safety_note),
    sqlText(e.image_url),
    e.is_published ? 'true' : 'false',
  ];
  return `(\n  ${cells.join(',\n  ')}\n)`;
}

const slugs = new Set<string>();
for (const e of POC_EXPERIMENTS) {
  assertConstraints(e);
  if (slugs.has(e.slug)) throw new Error(`duplikat slug ${e.slug}`);
  slugs.add(e.slug);
}

const sql = `-- VitMer — seed for hele POC-katalogen (${POC_EXPERIMENTS.length} forsøk)
-- Generert av scripts/generate-seed.ts fra lib/experiments.ts.
-- Kolonnlisten matcher 001_vitmer_schema_and_seed.sql.
-- Krever service_role (skrivetilgang bypasser RLS) — appliceres manuelt.

insert into vitmer.experiments
  (slug, title, summary, age_min, age_max, prep_time_mins, active_time_mins,
   mess_level, supervision, category, materials, steps,
   science_simple, science_advanced, safety_note, image_url, is_published)
values
${POC_EXPERIMENTS.map(row).join(',\n')}
on conflict (slug) do nothing;
`;

writeFileSync(outPath, sql, 'utf8');
console.log(`Skrev ${POC_EXPERIMENTS.length} rows til ${outPath}`);
