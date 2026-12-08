# Implementation Plan: VitMer — "Ekspedisjon & Naturjournal" Redesign

## 1. Overview & Architecture Goals
Transform the existing **VitMer** application into a tactile, interactive **"Young Scientist Field Notebook" (Ung forsker feltnotatbok)** experience without breaking existing experiment data schemas or filtering logic.

* **Core Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS.
* **Key Architectural Principles:**
  * Zero external raster assets required for UI chrome — use custom inline SVGs and CSS grain/paper patterns for fast load times and crisp scaling.
  * Modularize tactile filter widgets into dedicated, accessible components (`WoodenAgeRuler`, `PantryShelfFilter`, `NotepadFilters`).
  * Maintain full multi-filter reactivity (Search + Age Group/Exact Age + Pantry Ingredients + Time Range + Category + Randomizer).

---

## 2. Target File & Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                  # Load Google Fonts (Fraunces, Plus Jakarta Sans, Caveat)
│   └── globals.css                 # Custom paper textures, fold shadows, torn-edge utilities
├── components/
│   ├── icons/
│   │   ├── JournalChromeIcons.tsx  # BinderClip, Paperclip, MagnifyingGlass, InkCircle, InkCheckmark
│   │   ├── PantryIcons.tsx         # Natron, Eddik, Maizena, Zalo, Konditorfarge, Helmelk SVGs
│   │   └── CategoryIcons.tsx       # Kjemi, Biologi, Fysikk, Vær & Natur + card header illustrations
│   ├── layout/
│   │   └── JournalSpread.tsx       # Outer kraft desk wrapper + central archival page with center fold
│   ├── header/
│   │   └── JournalHeader.tsx       # VitMer serif wordmark, stamped badge, clipped "Overrask meg!" tag
│   ├── filters/
│   │   ├── SearchCapsule.tsx       # Charcoal search bar with overlapping magnifying glass SVG
│   │   ├── WoodenAgeRuler.tsx      # Masking-tape age group strips + wooden ruler with tokens 2–10
│   │   ├── PantryShelfFilter.tsx   # Interactive wooden kitchen shelf with clickable ingredient SVGs
│   │   └── NotepadFilters.tsx      # Paperclipped white notepad: Timeline track + 2x2 Category stamps
│   └── experiments/
│       ├── ExperimentCard.tsx      # Specimen card with illustrated header, serif title, kraft tags
│       └── ExperimentGrid.tsx      # Responsive 4-column grid + empty-state journal note
├── hooks/
│   └── useExperimentFilters.ts     # Centralized filter state, URL/state sync, and "Overrask meg!" logic
└── tailwind.config.ts              # Extended palette, font families, organic rotations & shadows

```

---

## 3. Phased Execution Plan

### Phase 1: Design Tokens, Typography & Global Paper Textures

**Goal:** Establish the visual foundation before building components.

1. **Fonts (`src/app/layout.tsx`):**
* Configure `Fraunces` (weights 600, 700, variable `--font-serif`), `Plus_Jakarta_Sans` (weights 400, 500, 600, variable `--font-sans`), and `Caveat` (weights 600, 700, variable `--font-hand`).


2. **Tailwind Configuration (`tailwind.config.ts`):**
* Add custom colors:
* `canvas`: `#C8B89D` (kraft desk)
* `page`: `#F4EFE4` (archival spread)
* `card`: `#FAF7F0` (specimen paper)
* `ink`: `{ primary: '#2B231D', muted: '#6E6256' }`
* `accent`: `{ moss: '#4A6B48', terracotta: '#9E4731', ochre: '#D9B86C', slate: '#5C6770' }`
* `wood`: `{ light: '#B68D5D', dark: '#8C6239' }`


* Map font families (`font-serif`, `font-sans`, `font-hand`).
* Add tactile shadows (`shadow-paper`, `shadow-clip`, `shadow-shelf`).


3. **CSS Utilities (`src/app/globals.css`):**
* Create `.bg-kraft-grain` and `.bg-paper-grain` using lightweight inline SVG noise filters (`feTurbulence`).
* Create `.journal-center-crease` (subtle linear-gradient vertical shadow down the center of desktop screens).
* Create `.masking-tape` styling (semi-transparent `#E6D5A7` with serrated edges).



### Phase 2: Custom Inline SVG Asset Library

**Goal:** Create cohesive, hand-inked style SVGs with consistent `2px` `#2B231D` strokes and muted fills.

1. **`JournalChromeIcons.tsx`:**
* `BinderClipSVG`: Black metal clip gripping the top edge of the "Overrask meg!" tag.
* `PaperclipSVG`: Metallic wire clip overlapping the left border of the notepad filter card.
* `MagnifyingGlassSVG`: Circular lens with wooden handle for the search bar.
* `HandDrawnCircleSVG` & `HandDrawnCheckSVG`: Organic stroke-dasharray SVG overlays for active filter selections.


2. **`PantryIcons.tsx`:**
* Create recognizable, kid-friendly illustrations for: `Natron`, `Eddik 7%`, `Maizena`, `Zalo`, `Konditorfarge`, and `Helmelk`.


3. **`CategoryIcons.tsx`:**
* Category stamp icons (`Kjemi`, `Biologi`, `Fysikk`, `Vær & Natur`).
* Fallback/category header illustrations for experiment cards (balance scale, test tube, rain cloud, botanical leaves).



### Phase 3: Header & Asymmetric Filter Spread

**Goal:** Replace the 5 stacked pill rows with the 2-column tactile journal interface.

1. **`JournalHeader.tsx`:**
* Render `VitMer` (`Fraunces` bold) + oval stamped pill `VITENSKAP · VIT MER`.
* Render subtitle: *"110 hjemmeforsøk for nysgjerrige barn fra 2 til 10 år — med ting du allerede har på kjøkkenet."*
* Top-right pinned tag: Dark terracotta card (`#5C2E22` / `#9E4731`) with `BinderClipSVG` and **"Overrask meg!"** action button (triggers random experiment modal or highlights a random card).


2. **`SearchCapsule.tsx`:**
* Dark charcoal pill input (`#3A3A38`) with light text, italic placeholder `"Søk: melk, natron, eddik..."`, clear button, and overlapping `MagnifyingGlassSVG`.


3. **`WoodenAgeRuler.tsx`:**
* **Row 1 (Broad Age Groups):** 4 masking-tape buttons (`Småbarn 2–3 år`, `Barnehage 4–5 år`, `Småskole 6–7 år`, `Mellomtrinn 8–10 år`) with slight alternating rotations (`-1deg`, `0.8deg`). Selecting a tape group highlights it and syncs/highlights corresponding ages.
* **Row 2 (Exact Age 2–10):** Horizontal wooden ruler bar (`bg-wood-light`, `border-wood-dark`, tick marks along top edge) containing 9 circular stone/paper tokens (`2`–`10`). Active token displays `HandDrawnCircleSVG` or ink mark.


4. **`PantryShelfFilter.tsx`:**
* Illustrated wooden shelf (`border-b-8 border-wood-dark` + wooden bracket supports).
* Clicking an ingredient toggles it in `selectedIngredients[]`, lifts the SVG (`-translate-y-1.5`), and renders `HandDrawnCheckSVG` beside it.


5. **`NotepadFilters.tsx` (Right Column):**
* White/cream angled note card (`rotate-[1deg]`) with `PaperclipSVG`.
* **Tidsbruk Timeline:** Interactive horizontal track (`|——+——+——>`) with 3 clickable nodes (`Under 10 min`, `15–20 min`, `30+ min`) encircled by `HandDrawnCircleSVG` when active.
* **Kategori 2x2 Grid:** Four tactile stamp buttons (`Kjemi`, `Biologi`, `Fysikk`, `Vær & Natur`) with category tint backgrounds and line-art icons.



### Phase 4: Experiment Cards & Grid Integration

**Goal:** Style the experiment catalog as field-journal specimen cards.

1. **`ExperimentCard.tsx`:**
* Top illustration frame (`bg-[#EFE9DC]`, `h-36`) with subtle varied top decoration (masking tape corner or paperclip) and large centered illustration.
* Content body: `Fraunces` bold title, 2-line clamped description (`Plus Jakarta Sans`).
* Metadata footer: Kraft-paper tags for age (`2–5 år`), duration (`15 min`), mess level (`Mye søl` styled as a muted red ink stamp), and bottom category badge.
* Hover state: Straightens rotation (`hover:rotate-0`), lifts (`hover:-translate-y-1`), deepens shadow.


2. **`ExperimentGrid.tsx` & `useExperimentFilters.ts`:**
* Connect all filter states (`search`, `ageGroup`, `exactAge`, `ingredients`, `duration`, `category`) with clear reset functionality ("Nullstill feltnotater") when 0 experiments match.



### Phase 5: Responsive Polish & Accessibility

1. **Mobile & Tablet Breakpoints:**
* Stack the 2-column filter spread cleanly below `lg` (`1024px`) while preserving the notepad and wooden shelf visuals.
* Ensure touch targets on ruler tokens (`2`–`10`) and pantry items are at least `40x40px`.


2. **Accessibility (a11y):**
* Use semantic `<button aria-pressed={isActive}>` for all tape strips, ruler tokens, pantry items, timeline stops, and category stamps.
* Ensure WCAG AA contrast between `#2B231D` ink and `#F4EFE4` / `#FAF7F0` paper backgrounds.



---

## 4. Verification Checklist

* [ ] All Norwegian copy matches the original app accurately (`VitMer`, `VITENSKAP · VIT MER`, filter labels, card badges).
* [ ] Selecting an age group tape strip (`Småbarn 2–3 år`, etc.) or exact age (`2`–`10`) updates the visible experiment list accurately.
* [ ] Toggling multiple pantry items (`Natron`, `Eddik 7%`, etc.) filters experiments that use those ingredients.
* [ ] Clicking **"Overrask meg!"** selects and opens/scrolls to a random experiment matching current filters (or across all 110 if none selected).
* [ ] Layout renders cleanly without horizontal overflow on mobile (`375px`), tablet (`768px`), and desktop (`1440px`).

```

```