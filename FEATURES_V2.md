# FEATURES_V2: Next-round ideas

A fresh ideas list, grounded in the current code (110 experiments, journal/scrapbook
design, cel-shaded animated thumbnails, kveldsmodus dark theme, localStorage badges).
Supersedes the idea backlog in `FEATURES.md`; that file documents what was already
built. Grouped by **performance**, **theme & style**, **easter eggs**, and
**a little bit of everything**. Effort: 🐣 small / 🐔 medium / 🦅 large.

Current-state notes referenced below:

- 110 cel-scene thumbnails (`components/thumbnails/batches/CelBatch1–8.tsx`),
  pure CSS animation, `prefers-reduced-motion` respected.
- All filtering/search is client-side (`hooks/useExperimentFilters.ts`) over the
  full catalog — fine at 110, worth knowing about at 1000.
- Progress (completed experiments, badges) lives in `localStorage` via
  `hooks/useCompletedExperiments.ts`; no accounts (PRD §3).
- `image_url` is `null` for all rows; the `vitmer-media` bucket exists and is empty.
- ISR `revalidate = 60`; SSG detail pages with HowTo JSON-LD.

---

## 1. Performance

### 1.1 Stop animating 110 scenes at once 🐣
Every card mounts a live cel scene; offscreen scenes still cost compositing and
battery. Wrap `ExperimentGrid` cards so scenes only animate when near the viewport:

- Cheap version: `content-visibility: auto` + `contain-intrinsic-size` on card
  wrappers — the browser skips rendering (and CSS animation ticks) offscreen.
- Nicer version: a tiny `IntersectionObserver` that toggles an
  `is-visible` class; scene CSS is already class-gated-able via the existing
  reduced-motion pattern in `cel-kit.css`.

### 1.2 Code-split the thumbnail batches 🐣
All 8 `CelBatch*` modules are in the home-page bundle. The detail modal only needs
one scene at a time. Options, in increasing order of payoff:

- `next/dynamic` the `CelScenes` registry so a scene chunk loads only when a card
  or the modal mounts.
- Split by category folder so browsing "fysikk" only pulls fysikk props.

Measure first with `next build` bundle output / `@next/bundle-analyzer`.

### 1.3 `useDeferredValue` for search and filters 🐣
`SearchCapsule` re-filters and re-renders the grid on every keystroke. At 110
items it's fine; the win is keeping typing smooth while 110 cards diff. Wrap
`filteredExperiments` derivation in `useDeferredValue(searchQuery)` — no UX change,
one-line-ish diff in `useExperimentFilters`.

### 1.4 Cache the catalog fetch by tag 🐔
`lib/data.ts` fetches from Supabase with ISR 60 s per page. Add
`next: { tags: ['experiments'] }` to the fetch and expose a tiny route handler
(`app/api/revalidate/route.ts`) that calls `revalidateTag('experiments')` with a
secret. Then publishing an experiment in Supabase can flip the site instantly
instead of waiting up to a minute (or you can drop `revalidate` and rely purely
on tag-based revalidation).

### 1.5 Real images, finally 🐔
`image_url` is `null` everywhere and the media bucket is empty. If/when photos
land (Phase 3 printables may want them):

- Upload to `vitmer-media`, use `next/image` with `sizes` derived from the grid.
- Keep the cel scenes as the default art; let `image_url` opt in per experiment.
- Blurred LQIP placeholder in the journal palette so cards don't flash white.

### 1.6 Trim the font payload 🐣
Three Google font families ship on every page. Candidates:

- `Fraunces` only needs the two weights actually used in headings; consider
  `weight: 'variable'` + `--font-serif` axes tuning, or drop `latin-ext` if no
  experiment text uses those glyphs (audit first — Norwegian `å ø æ` are latin,
  but borrowed words may not be).
- `Caveat` is decorative; make sure it's never render-blocking for above-the-fold
  text (it already is `display: 'swap'`, so mainly verify subset size).

### 1.7 Prefetch detail scenes on intent 🐣
On `pointerenter`/focus of a card (not `hover`-only), warm the modal: render the
detail sheet's static parts hidden, or at least prefetch the `/forsok/[slug]`
route data (`router.prefetch`). Makes the modal feel instant on slow connections.

---

## 2. Theme & style

### 2.1 Print stylesheet → «Forsøkark» (experiment sheet) 🐔
A `@media print` pass over the detail view turns any experiment into a clean
A4 worksheet: title, materials checklist with ☐ boxes, numbered steps, and a
ruled «Forskningsnotat» area at the bottom. This is the cheapest possible on-ramp
to PRD Phase 3 (printables) — no new pages, just CSS and a «Skriv ut forsøk»
button. Kids color it in; parents laminate it.

### 2.2 Category paper identities 🐔
Each category already has an icon (`components/icons/CategoryIcons.tsx`) and color
token. Carry that into the cards: a subtle per-category paper texture, washi-tape
color, or stamped corner mark, so the grid reads as sorted journal sections at a
glance. Keep it inside the existing kraft/blekk palette — variation in *texture*,
not hue.

### 2.3 Seasonal skisser (Norwegian calendar) 🐔
The journal reacts to the date, quietly:

- December/January: snowflake doodles in the header margin; «Mørketid» experiments
  float to the top of «Overrask meg!».
- 17. mai: a tiny flag bunting across the journal spread (and one red-white-blue
  «17. mai-forsøk» suggestion).
- Midsummer: pressed-flower corner ornaments.
All driven by a small pure function in `lib/` (testable, no client state), and all
disabled under `prefers-reduced-motion` where animated.

### 2.4 Fulfilled-badge celebration styling 🐣
`BadgeShelf` earns merker but the moment is understated. When a badge flips to
earned: a wax-seal stamp animation (CSS only, one-shot), the shelf item gets a
tilted «utført» rubber stamp, and a single gentle confetti burst of the existing
cel props. Respect reduced motion (stamp appears, no confetti).

### 2.5 Thème: «Blyantskisse» 🐣
A third theme alongside lyst/kveldsmodus: everything renders as an uncolored
pencil sketch — grayscale, visible construction lines, cel scenes as line art
(the scenes are vector-ish already). Cheap via the existing `data-theme` CSS
variable plumbing; delightful for printing and for kids who color the site.
(Alternative third theme: «Laboratorium» — cool whites, graph-paper background.)

### 2.6 Micro-tactility pass 🐣
Small CSS wins across the journal:

- `::selection` tinted terracotta instead of OS blue.
- Cards lift 1–2 px with a softer shadow on hover; pressed state on tap.
- Slightly randomized card rotation (±0.4°, deterministic per slug) so the grid
  feels pinned to a board rather than laid out by a machine.
- Custom focus ring in `--moss` that looks like a pencil circle, not the UA outline.

---

## 3. Easter eggs

### 3.1 Det hemmeligeforsøket (#111) 🐔
One experiment exists in `lib/experiments.ts` but is `is_published: false` and
never linked. It only appears in the grid when the user has typed
*«heisann»* into the search box (or checked every pantry staple at once).
Content: a genuine experiment using… nothing but a mirror and sunlight, framed as
«Det vanskeligste forsøket vi kjenner til». The achievement system (§4.4) is what
makes hunters find it.

### 3.2 Konami-koden → kveldsmodus for pekefingeren 🐣
↑↑↓↓←→←→ B A toggles «Natteekspedisjon»: inverts to a deep-blue night palette for
10 seconds, shows a shooting star across the header, then reverts. Pure
`keydown` listener, ~40 lines, no dependencies.

### 3.3 Rist for overraskelse 🐣
On touch devices, `devicemotion` shake triggers the existing `handleRandomize`
in `JournalHome`. Ask permission once (iOS requires it) with a cute masking-tape
tooltip: «Rist meg!». Falls back silently where unsupported.

### 3.4 Klikk fem ganger på merkehyllen 🐣
Five rapid clicks/taps on the (currently mostly empty) `BadgeShelf` opens a tiny
drawer with «verkstednotater» — developer asides in Caveat handwriting about how
the badges work, plus a hint toward egg 3.1. Zero-risk, rewards the curious.

### 3.5 Konsollen hilser på voksne 🐣
A styled `console.log` in Norwegian for the parent who opened DevTools:
«Hei! 👋 Visste du at du kan skrive ut et forsøk som papirark?»
(…or whatever genuinely useful tip ships with it.) One `useEffect`, guarded to
dev *and* prod but logged once per session.

### 3.6 Datoforsøk 🐣
On 24. desember, 17. mai, or Sankt Hans, the «Overrask meg!» button briefly
becomes «Overrask meg! (særs dag i dag)» and the randomizer's pool
is biased toward the seasonal experiments from §2.3. Ties the calendar dressing
to actual behavior.

### 3.7 Skjult spor i cel-batchene 🐣
One of the batches already hides «hemmelig melding som blottlegges»
(`CelBatch2.tsx`); make that a pattern with a trail: three scenes across
batches hide fragments of a longer note. Collecting all three (auto-detected via
localStorage when the scene has been visible ≥ 2 s) earns a doodle sticker on the
journal cover. Great excuse to design tiny narrative moments into future scenes.

---

## 4. And then some

### 4.1 Offline-journal (PWA) 🦅
The whole experience is localStorage + static content — an ideal PWA. A minimal
`manifest.webmanifest` + service worker (via `@ducanh2912/next-pwa` or a hand-rolled
one) lets the catalog work at hytta without wifi. Progress already survives; you're
mostly caching the shell and the detail routes.

### 4.2 «Forsøkslogg» export 🐔
A button that produces a printable/shareable summary of completed experiments
(dates from `useCompletedExperiments`, merker earned) — « slik at mormor kan se
hvor flittig dere har vært ». Pairs naturally with §2.1 print styling.

### 4.3 Del-bilde (share card) 🐔
A generated OG-style image per experiment (cel scene + title on kraft paper) via
`next/og` (ImageResponse). Sharable in groupchats, and finally puts pixels in
those social unfurls. Reuses the existing scene components conceptually; the
static render can be a simplified variant.

### 4.4 Utvidet merkesystem 🐔
`lib/badges.ts` currently rewards *completing a category* — brutal at 27+ per
category. Add gentle intermediate marks: «5 forsøk i kjøkkenet» (pantry),
«Regnværshelt» (3 weather experiments on a rainy day), «Utrer» (5 outdoor ones).
Same progress plumbing, far more visible dopamine.

### 4.5 Tilgjengelighet-audit 🐔
The design is rich with texture; worth one pass to verify: contrast of
`--ink-muted` on `--paper` in both themes (AA for small text), focus order through
the filter stack, that the age ruler works with keyboard only, and screen-reader
labels for the cel scenes (`role="img"` + Norwegian `aria-label` describing the
scene — also good for SEO on the detail pages).

### 4.6 «Fant du forsøket interessant?» 🐣
A single 🙌/🤔 toggle per experiment stored in localStorage, shown as a tiny
count («34 barn samtykker») — fake-ish but honest (it's local), gives the catalog
a pulse, and is a zero-backend proxy signal for which experiments to polish first.

---

## Suggested order of attack

1. **§1.1 + §1.3** — one focused perf session, no visible change.
2. **§2.1 print sheet** — highest user value for the effort; starts Phase 3.
3. **§4.4 intermediate badges** — makes the existing progress system feel alive.
4. **§3.1 + §3.7 secret experiment & scene trail** — the Easter egg program with
   actual lore, cheap to build on top of what exists.
5. **§4.1 PWA** — the big one, when there's time for a proper pass.
---

## Implementation status (backlog pass)

All items below are implemented and verified with `npm run typecheck`,
`npm run build`, `npm run smoke` and `npm run test:filters`:

- **§1.1** `content-visibility: auto` on cards; **§1.3** `useDeferredValue` on search;
  **§1.4** `POST /api/revalidate?secret=…` (layout-wide revalidation, secret in `REVALIDATE_SECRET`).
- **§2.1** print stylesheet («Forsøkark» with checklist + ruled note area, and the
  research log); **§2.2** per-category masking-tape colors; **§2.3** seasonal dressing
  (17. mai bunting, sankthans flowers, jul snow); **§2.4** confetti burst on earned
  badges; **§2.5** «Blyantskisse» third theme; **§2.6** terracotta selection, pencil-circle
  focus rings, deterministic per-slug card tilt with hover-lift and pressed state.
- **§3.1** secret experiment #111 unlocked by «heisann»; **§3.2** Konami code →
  Natteekspedisjon; **§3.3** shake-to-randomize with iOS permission tape; **§3.4** five
  clicks on the badge shelf → verkstednotater; **§3.5** console greeting (once per session);
  **§3.6** «Overrask meg! (særs dag i dag)» with seasonal pool bias; **§3.7** hidden trail
  in three experiments → doodle sticker on the journal.
- **§4.1** PWA: `app/manifest.ts`, `public/sw.js`, `public/icon.svg`, prod-only registration;
  **§4.2** printable research log; **§4.3** OG images site-wide and per experiment
  (`app/opengraph-image.tsx`, `app/forsok/[slug]/opengraph-image.tsx`); **§4.4** milestone
  badges with progress; **§4.5** a11y pass: skip link, dialog focus management, `aria-live`
  result count, `role="img"` scene labels; **§4.6** per-experiment reaction picker.

Deliberately deferred:

- **§1.2** code-splitting the cel batches: home First Load JS measures 144 kB and the
  scenes are pure CSS; splitting the registry adds chunk complexity for marginal gain at
  110 scenes. Revisit past ~1000 experiments.
- **§1.5** real images: blocked — `image_url` is `null` for every row and the
  `vitmer-media` bucket is empty. The cel scenes remain the art.
- **§1.6** font payload: audited — experiment content uses `é É è ô`, so the `latin-ext`
  subsets stay; weights are already minimal (2 + 3 + 1).
- **§1.7** prefetch-on-intent: the modal needs no extra data (everything is client-side);
  the only route link, «Delbar side ↗», is already prefetched by Next on hover.
