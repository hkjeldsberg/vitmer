/**
 * VitMer — generator for `supabase/migrations/004_sync_poc_content.sql`.
 *
 * Synkroniserer `vitmer.experiments` med den oppryddede innholdskilden
 * `lib/experiments.ts`: oppsert på slug, slik at titles/summaries/steg og
 * øvrige innholdskolonner oppdateres på radene som allerede finnes, og nye
 * POC-forsøk insertes. `id`, `created_at` og `is_published` røres IKKE ved
 * oppdatering (publiseringsstatus styres lokalt i DB-en).
 *
 * Kjøres med:
 *   node --experimental-strip-types scripts/generate-sync-content.ts
 *
 * Selve SQL-filen appliceres IKKE her: det krever `service_role`-nøkkel
 * (skriver bypasser RLS) og gjøres manuelt av brukeren i Supabase
 * (SQL Editor eller `supabase db push`). Samme konvensjon som 002.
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
const outPath = join(root, 'supabase', 'migrations', '004_sync_poc_content.sql');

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
    throw new Error(`age_max ${e.age_max} < age_min ${where}`);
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

const sql = `-- VitMer — innholdssync: oppdater eksisterende rader fra POC-kilden
-- (${POC_EXPERIMENTS.length} forsøk fra lib/experiments.ts, språkvasket stand).
-- Generert av scripts/generate-sync-content.ts — ikke rediger for hånd.
--
-- Oppsert på slug: alle innholdskolonner overskrives av POC-verdiene.
-- id, created_at og is_published beholdes fra DB-en ved oppdatering,
-- slik at publisering gjort direkte i DB-en ikke blir overskrevet her.
-- Krever service_role (skrivetilgang bypasser RLS) — appliceres manuelt
-- i Supabase (SQL Editor eller supabase db push).

insert into vitmer.experiments
  (slug, title, summary, age_min, age_max, prep_time_mins, active_time_mins,
   mess_level, supervision, category, materials, steps,
   science_simple, science_advanced, safety_note, image_url, is_published)
values
${POC_EXPERIMENTS.map(row).join(',\n')}
on conflict (slug) do update set
  title            = excluded.title,
  summary          = excluded.summary,
  age_min          = excluded.age_min,
  age_max          = excluded.age_max,
  prep_time_mins   = excluded.prep_time_mins,
  active_time_mins = excluded.active_time_mins,
  mess_level       = excluded.mess_level,
  supervision      = excluded.supervision,
  category         = excluded.category,
  materials        = excluded.materials,
  steps            = excluded.steps,
  science_simple   = excluded.science_simple,
  science_advanced = excluded.science_advanced,
  safety_note      = excluded.safety_note,
  image_url        = excluded.image_url;
`;

writeFileSync(outPath, sql, 'utf8');
console.log(`Skrev ${POC_EXPERIMENTS.length} oppserts til ${outPath}`);