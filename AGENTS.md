# AGENTS.md

## Rules
- No git commands.

## Project
VitMer: a Next.js 15 (App Router) + TypeScript catalog of Norwegian home science
experiments for kids. Single package, no monorepo. See `README.md` (setup,
Supabase wiring) and `PRD.md` (product requirements, referenced by section
numbers in code comments).

## Commands
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run typecheck` — `tsc --noEmit` (fastest static check; no lint/test framework is configured)
- `npm run smoke` — `node --experimental-strip-types scripts/smoke-random.ts`; standalone smoke test for the "Overrask meg!" randomizer in `lib/random.ts` against local POC data. Requires Node with `--experimental-strip-types` support (Node ≥ 22.6-ish); exits nonzero on failure.

There are no unit tests, no ESLint/Prettier config.

## Architecture notes
- The app must run and build **without a backend**: when `NEXT_PUBLIC_SUPABASE_URL` /
  `NEXT_PUBLIC_SUPABASE_ANON_KEY` are unset, `lib/supabase.ts` returns `null` and
  `lib/data.ts` falls back to local POC data in `lib/experiments.ts`. Preserve this
  fallback behavior when changing the data layer.
- Supabase queries target the dedicated `vitmer` schema via `{ db: { schema: 'vitmer' } }`;
  table is `vitmer.experiments`. Schema/RLS/seed live in
  `supabase/migrations/001_vitmer_schema_and_seed.sql` — treat the migration as the
  source of truth for column names and constraints.
- Shared domain types and enums (categories, mess levels, supervision levels, pantry
  staples) are in `lib/types.ts`; keep DB row shape and `Experiment` type in sync with
  the migration.
- Path alias: `@/*` maps to the repository root (`tsconfig.json`).
- Content language: all UI text and experiment content is Norwegian Bokmål
  (PRD §1). Do not translate or "fix" Norwegian strings to English.

## Files not to edit
- `.next/`, `.npm-cache/`, `tsconfig.tsbuildinfo`, `package-lock.json` (except via npm) — build/cache artifacts.
- `.bandit/` — agent tooling checkpoints; leave alone.
- `.env.local` / `.env` — never commit or print secrets; only the `NEXT_PUBLIC_*`
  values in `.env.example` are safe to expose.

## Verification
Minimal focused check after changes: `npm run typecheck`, plus `npm run smoke`
when touching `lib/random.ts` or `lib/experiments.ts`. Run `npm run build` before
considering a change complete.

### Important:
After every file edit batch, run npm run typecheck && npm run build via bash. Do not finish your turn until the command exits with code 0.