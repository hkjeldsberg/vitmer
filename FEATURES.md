# FEATURES: Ideas for further development

Baseline: 110 experiments seeded in `vitmer.experiments` (content synced with
`lib/experiments.ts`); Phase 2 requirements met (catalog, pantry filter,
slug routes + SEO, completed-experiments badges). Phase 3 (printables)
remains per the PRD.
Ideas below are grouped by **functionality**, **performance**, and
**design/style**, with rough effort/impact estimates against the current code.

Current state (references):

- `app/page.tsx` holds the catalog; the detail view is a modal
  (`components/ExperimentDetail.tsx`) with a link to the canonical
  `/forsok/[slug]` page (SSG + HowTo JSON-LD, sitemap/robots included).
- Filtering is client-side (`components/JournalHome.tsx` via
  `useExperimentFilters`) against the full catalog.
- Every experiment has an animated cel-shaded thumbnail
  (`components/thumbnails/`, 110/110 scenes) — but `image_url` is still
  `null` for all 110 rows; the `vitmer-media` bucket exists and is empty.
- ISR with `revalidate = 60`; the Supabase fallback to local POC data works.
- Content is synced: `vitmer.experiments` matches the cleaned
  `lib/experiments.ts` (migration 004).

---

## 1. Functionality

### High priority (low effort, high impact)

- **Sync Supabase content with `lib/experiments.ts`: DONE** ✅
  `scripts/generate-sync-content.ts` generates
  `supabase/migrations/004_sync_poc_content.sql` (upsert on slug for all
  110 experiments; `id`/`created_at`/`is_published` untouched on update).
  Applied via `supabase db push` — live titles now match the cleaned POC
  data ("Brødboller", "Vannets vekt", no stray English).
- **Own page per experiment `/forsok/[slug]`: DONE** ✅
  Static route (`generateStaticParams` over all slugs, ISR 60 s) with a
  server-rendered article: cel-scene hero, meta grid, materials, steps
  with «Spør barnet» prompts, science sections, safety note, and
  HowTo JSON-LD. The modal stays as quick preview; the sheet gained a
  «Delbar side ↗» link. `app/sitemap.ts` + `app/robots.ts` included —
  absolute URLs activate once `NEXT_PUBLIC_SITE_URL` is set.
- **"Completed experiments" in localStorage + badges: DONE** ✅
  Marking done («Marker som utført») persists in `localStorage`
  (`hooks/useCompletedExperiments.ts`). New: `components/header/BadgeShelf.tsx`
  adds a progress counter («X av 110 forsøk utført») plus four digital
  «vitmer-merker» — Kjemimester, Fysikkforsker, Naturveter, Værveter —
  earned when every experiment in a category is completed, with a stamp-in
  animation on the moment a badge is earned (badge logic in `lib/badges.ts`).
- **Research log / printable PDF** (M — PRD Phase 3)
  A one-page "Forskerlogg" for ages 6–10: hypothesis, drawing, result boxes.
  Can start as print-CSS (`@media print`) without a PDF library.

### Medium priority

- **Favorite lists / "My experiments"** (S–M)
  Bookmarking in localStorage + a "Favorites only" filter. Low effort,
  pairs nicely with badges and reuses the completed-experiments store.
- **Extend the "Overrask meg!" randomizer** (S)
  The randomizer exists (`lib/random.ts`); offer surprise picks with extra
  conditions (low mess only, under 10 minutes, favorites only).
- **Seasonal & occasion filters** (M)
  Categories like "New Year", "Polar night", "School end", "Vacation week".
  Requires a new column/tag in `vitmer.experiments` + seed update.
- **Content editing flow** (L)
  Today: seed SQL + `service_role`. A lightweight admin UI (Supabase Auth +
  `authenticated` policy for INSERT/UPDATE) would make extending content
  possible without migrations.
- **Multi-language ready** (L)
  The PRD says 100 % Bokmål, but the `lib/types.ts` structure can carry a
  `locale` dimension if Nynorsk or English versions ever become relevant.

### Low priority / later

- **User reviews / user photos** (L, requires auth + moderation)
- **Newsletter / "experiment of the week"** (M)

---

## 2. Performance

- **Image optimization: groundwork DONE** ✅ (waiting on content)
  `components/ExperimentImage.tsx` (next/image `fill` + responsive `sizes` +
  blur placeholder, server-only) is wired into the `/forsok/[slug]` hero and
  OG `images`; it renders nothing while `image_url` is null, so the cel scenes
  keep carrying the visual load. `next.config.mjs` sets
  `formats: ['image/avif', 'image/webp']` and allows the Supabase storage
  host (`NEXT_PUBLIC_SUPABASE_URL` → `/storage/v1/object/public/**`).
  Remaining: fill the `vitmer-media` bucket and set `image_url` per row —
  the optimization then kicks in automatically.
- **Pagination / "load more" in the grid** (S–M)
  110 client-side cards are fine now, but the catalog will grow. Consider
  `IntersectionObserver` infinite scroll or server-paged chunks (10/20 per
  page) beyond ~250 experiments.
- **Move filtering to the server for large catalogs** (M)
  The current client filter is O(n) over the whole list — fine up to
  thousands. Supabase already has a GIN index on `materials`; server-side
  filters (search params → query) scale better and come with shareable URLs
  for free.
- **Slim down the payload: select only needed columns** (S)
  `fetchExperiments` fetches whole rows including big `materials`/`steps`
  JSONB for all 110. The grid doesn't need `steps`/`science_advanced` —
  split into two queries (grid projection + per-slug detail) and cut the
  initial payload dramatically.
- **Cache headers on ISR** (S)
  `revalidate = 60` is good; consider `stale-while-revalidate` + tag-based
  revalidation (`revalidateTag`) so content changes can be triggered
  manually without waiting up to 60 s.
- **Wake lock and heavy client JS** (S)
  Keep `ExperimentDetail` a minimal client component; move static markup to
  the server where possible to shrink the JS bundle — already good, so
  don't touch without reason.
- **Measure first: DONE** ✅
  `@next/bundle-analyzer` is wired in `next.config.mjs`: run
  `ANALYZE=true npm run build` for an interactive report
  (`.next/analyze/*.html`). Vercel Analytics can be added later if desired.

---

## 3. Style / design

PRD §1: "tactile, editorial, playful — Nordic field guides, retro lab
notebooks, physical activity cards". Ideas that push the design there:

- **Animated thumbnails: DONE** ✅
  110/110 experiments have cel-shaded 2,5D isometric scenes
  (`components/thumbnails/kit/` + `batches/CelBatch2–8`), slug-keyed via
  `CEL_SCENE_BY_SLUG`. Scenes share one art direction (viewBox 220×150,
  ink `#362B23`, hard cel shadow bands), animate only on GPU-friendly
  properties (`transform`/`opacity`/`stroke-dashoffset`), pause at rest and
  play on hover/focus, run continuously on touch and inside the open detail
  sheet, and freeze under `prefers-reduced-motion`. Zero dependencies,
  pure inline SVG + CSS. The PRD's "Hero Visual" requirement is now met on
  every card (though `image_url` remains null).
- **Retire dead code: DONE** ✅
  `components/ExperimentCard.tsx`, `components/HomeClient.tsx`,
  `components/FilterPanel.tsx` and the whole `components/animations/`
  directory (papercraft scenes + `ANIMATION_BY_SLUG`) are deleted; cards and
  detail sheet resolve `CEL_SCENE_BY_SLUG` directly. The `.sheet__anim`
  container styles moved to `components/thumbnails/kit/cel-kit.css`.
- **Dark mode / «kveldsmodus»: DONE** ✅
  Warm, low-contrast dark palette extending the paper tones, toggled by a
  chip in the journal header (`components/header/ThemeToggle.tsx`). Tailwind
  tokens resolve through CSS variables (`rgb(var(--c-*) / <alpha-value>)`),
  so a `[data-theme='dark']` block in `globals.css` flips the whole palette
  — no `dark:` variants needed anywhere. Persisted in `localStorage` with an
  inline pre-paint script in `app/layout.tsx` to avoid a light flash.
- **Microinteractions: DONE (first step)** ✅
  Marking an experiment done («Marker som utført» in the detail sheet)
  stamps a rotated «Utført!» badge onto the card and the sheet with a
  spring keyframe (`globals.css` `.done-stamp`; `transform`/`opacity` only,
  frozen under `prefers-reduced-motion`). State lives in
  `hooks/useCompletedExperiments.ts` (localStorage, no login) — the
  groundwork for the badges work above.
- **Print-like typographic hierarchy** (S)
  A dedicated display serif for headings (free alternatives: extend the
  existing stack with `font-display: swap` and proper `next/font`
  subsetting); indents/drop caps in the detail view like a field guide.
- **Print style for experiment cards** (S)
  A "stick it on the fridge" variant of the detail view — supports both the
  design identity and the Forskerlogg feature.
- **WCAG 2.2 audit** (S–M)
  Contrast check of badges/category colors (the new dark palette included),
  visible focus rings, filter chips as proper `aria` controls, keyboard
  navigation in the modal (focus trap). Children's safety + SEO +
  accessibility in one.
- **Empty-state illustrations** (S)
  The "no results" view is currently plain text; a friendly
  "no experiments found — try fewer filters" drawing with a suggestion to
  remove one filter would boost reuse.
- **Card density on mobile** (S)
  Test one-handed scrolling: larger touch targets, badges in a single chip
  row, possibly a horizontal swipe-grid per category as an alternative view.

---

## Suggested order

1. ~~Set `NEXT_PUBLIC_SITE_URL` in production~~ — set on Vercel; redeploy to
   activate canonical URLs, absolute OG tags, sitemap and robots
2. Fill `vitmer-media` with photos/illustrations and set `image_url` rows
   (the `next/image` pipeline is ready — first 20 experiments)
3. ~~Badges + counter~~ — done (BadgeShelf + `lib/badges.ts`)
4. Query split (grid vs. detail) for payload
5. Print-CSS / Forskerlogg (PRD Phase 3)
6. Design layer polish: WCAG audit (incl. dark palette), print card
   variant, empty-state art