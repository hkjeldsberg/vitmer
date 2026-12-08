# PLAN: Adding more experiments

Status: **done.** Scope decided: B + C only (A not wanted — 110 entries is fine). Milestone 3 skipped (gated on scope A).

## Milestone 1: Fix smoke test
- [x] Replace hardcoded `all.length === 5` in `scripts/smoke-random.ts` with `all.length === POC_EXPERIMENTS.length`; reword label to "alle POC-forsøk"
- [x] Audit remaining checks in `scripts/smoke-random.ts` for other hardcoded counts (age checks reference `flyte-eller-synke` / `selvoppblasende-ballong`, both still present)
- **Verify:** `npm run smoke`

## Milestone 2: Sync full catalog to database seed
- [x] Create `supabase/migrations/002_seed_full_catalog.sql` (do NOT edit `001` — may already be applied)
- [x] Generate all 110 `insert into vitmer.experiments ... on conflict (slug) do nothing` rows from `POC_EXPERIMENTS` in `lib/experiments.ts`, matching `001`'s column list (lines 80–84)
- [x] Assert DB constraints in the generator: `2 ≤ age_min`, `age_max ≤ 10`, `age_max ≥ age_min`, enum CHECKs on `mess_level`/`supervision`/`category`; serialize `materials`/`steps` to jsonb
- [x] Hand application to the user (requires `service_role` key; writes bypass RLS) — do not run it or touch `.env.local`
- **Verify:** `npm run typecheck` (generator script is typed)

## Milestone 3: Reconcile docs (only if scope A confirmed)
- [ ] Update `README.md`: experiment count, move batch-insert/randomizer out of "ikke i denne POC-en"
- **Verify:** none (docs only)

## Final verification
- [x] `npm run typecheck && npm run smoke && npm run build` — all pass

## Scope question (blocks Milestone 2)
"Adding more experiments" can mean:
- **A. More local entries** (110 → N in `lib/experiments.ts`) — already at PRD Phase 2 target
- **B. Sync the DB seed** — migration `001` has only 5 rows vs 110 local entries
- **C. Fix the stale smoke assertion** — `scripts/smoke-random.ts:22` fails today

Recommendation: **B + C**. If A is wanted, decide target count and content source.

## Explicitly not touched
`lib/types.ts`, `lib/data.ts`, `lib/random.ts`, `components/*`, `app/*`, migration `001`, `.env*`. All components and `lib/random.ts` are data-driven — no changes needed.