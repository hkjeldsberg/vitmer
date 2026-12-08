# UI/UX Redesign Specification: VitMer ("Ekspedisjon & Naturjournal" Theme)

## 1. Role & Goal
Act as a senior frontend engineer and tactile UI designer. Redesign the **VitMer** Norwegian children's home-science web app into a **"Young Scientist Field Notebook & Expedition Journal" (Ung forsker feltnotatbok)** aesthetic. Keep the existing React/Next.js + Tailwind CSS architecture, preserve all Norwegian copy, and replace the sterile pill-based filter stack with tactile, interactive, illustrated journal controls.

## 2. Visual Aesthetic & Color Tokens
Build a warm, physical scrapbook/field-journal feel using layered paper textures, subtle rotations (`-1deg` to `1.5deg`), binder clips, masking tape, and hand-drawn ink accents. Avoid generic SaaS gradients or flat modern cards.

* **Color Palette:**
  * `bg-canvas` (Kraft outer desk/cover): `#C8B89D` with subtle recycled kraft paper grain
  * `bg-page` (Journal spread paper): `#F4EFE4` (warm archival cream) with a subtle center vertical crease/fold shadow
  * `bg-card` (Specimen cards): `#FAF7F0` with torn/organic top edge or pinned photo styling
  * `ink-primary`: `#2B231D` (warm sepia-charcoal)
  * `ink-muted`: `#6E6256`
  * `accent-moss` (Biologi / active states): `#4A6B48`
  * `accent-terracotta` (Kjemi / stamps / "Overrask meg!"): `#9E4731`
  * `accent-ochre` (Vær & Natur / masking tape): `#D9B86C`
  * `accent-slate` (Fysikk / metal clips): `#5C6770`

* **Typography:**
  * **Brand & Headings:** Warm editorial serif (`Fraunces` or `Lora`, Bold) for `VitMer` and card titles.
  * **Body & Descriptions:** Clean humanist sans (`Plus Jakarta Sans` or `Work Sans`).
  * **Handwritten Notes & Stamps:** Casual marker/handwriting font (`Caveat` or `Patrick Hand`) for age group labels and circled selections.

## 3. Header & Hero Layout (2-Column Asymmetric Spread)
* **Left Column:**
  * Wordmark `VitMer` (`text-5xl font-serif font-bold`) paired with a hand-stamped oval pill badge: `VITENSKAP · VIT MER`.
  * Subtitle: `"110 hjemmeforsøk for nysgjerrige barn fra 2 til 10 år — med ting du allerede har på kjøkkenet."`
* **Right Column:**
  * Pin a dark terracotta leather/cardstock tag (`#5C2E22` or `#9E4731`) in the top-right corner held by a black metal binder clip (`clip-path` or SVG overlay).
  * Inside the tag, render the **"Overrask meg!"** CTA button with subtle hover tilt and tactile press effect.

## 4. Redesigned Interactive Filter System (2-Column Journal Spread)
Replace the 5 stacked rows of identical pill buttons with an asymmetric 2-column layout (Left: ~62% width on the main page; Right: ~38% width on a clipped white/cream notepad insert):

### Left Column Controls:
1. **Search Input ("SØK"):**
   * Dark slate/charcoal capsule bar (`#3A3A38`) with light italic placeholder `"Søk: melk, natron, eddik..."` and an illustrated magnifying glass badge overlapping the right end.
2. **Age Selector ("ALDER" & "EKSAKT ALDER"):**
   * **Top Tier (Broad Age Groups):** Three strips of translucent masking tape (`#E6D5A7`, slightly rotated) labeled `"Småbarn 2–3 år"`, `"Barnehage 4–5 år"`, `"Småskole 6–7 år"`, `"Mellomtrinn 8–10 år"`. Clicking a tape strip highlights it with a hand-drawn ink circle/underline.
   * **Bottom Tier (Exact Age 2–10):** Render an illustrated wooden ruler (`#B68D5D` with wood grain and notches) containing circular stone/paper tokens numbered `2` through `10`. Active numbers get a hand-drawn ink circle or "X" marker overlay.
3. **Interactive Pantry Shelf ("HVA HAR VI I SKAPET?"):**
   * Render an illustrated wooden kitchen shelf (`border-b-8 border-[#8C6239]`) holding clickable, illustrated ingredient items instead of text pills:
     * `Natron` (orange/cream box)
     * `Eddik 7%` (glass bottle)
     * `Maizena` (yellow packet)
     * `Zalo` (green dish soap bottle)
     * `Konditorfarge` (small dropper bottles)
     * `Helmelk` (milk carton)
   * **State:** Unselected items sit quietly on the shelf; toggling an item stamps a bold hand-drawn checkmark (`✓`) next to it and slightly elevates the item (`-translate-y-1`).

### Right Column Controls (Clipped Notepad Card):
* Style as a slightly angled (`rotate-[1deg]`) white field-note sheet attached with a silver paperclip on the left edge.
* **1. Time Horizon ("TIDSBRUK"):**
  * An interactive horizontal timeline track (`|——+——+——>`) with three stops: `Under 10 min`, `15–20 min`, `30+ min`. Selecting a stop draws a red/brown hand-drawn ink circle around that point on the line.
* **2. Category Stamps ("KATEGORI"):**
  * A 2x2 grid of tactile square/organic stamp buttons with custom line-art icons:
    * `Kjemi` (crossed test tubes, warm ochre/brown tint)
    * `Biologi` (botanical leaf sprig, moss green tint)
    * `Fysikk` (balance scale / magnifying lens, cool grey-blue tint)
    * `Vær & Natur` (cloud & pebble, slate tint)

## 5. Experiment Cards Grid ("ALLE FORSØK")
* 4-column responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`).
* **Card Anatomy:**
  * **Header Illustration Area:** Textured cream/parchment top panel (`h-36`) featuring a large, hand-inked botanical/scientific illustration (e.g., balance scale, green test tube, rain cloud, botanical leaves) instead of small system emojis. Vary the top edge subtly (e.g., masked tape corner, paperclip, or torn-paper border).
  * **Body:** Bold serif title (e.g., *"Flyte eller synke? Vannverksted"*), 2-line description, and bottom metadata badges styled as small kraft-paper tags (`2–5 år`, `15 min`, `Mye søl` stamped in muted red, and category tag at the bottom).
  * **Micro-interactions:** Cards subtly straighten (`rotate-0`) and lift (`-translate-y-1 shadow-md`) on hover.

## 6. Deliverables
1. Provide a complete `tailwind.config.ts` extension (colors, font families, custom shadows, and subtle background patterns).
2. Build modular React components (`JournalHeader.tsx`, `WoodenAgeRuler.tsx`, `PantryShelfFilter.tsx`, `NotepadFilters.tsx`, `ExperimentCard.tsx`) with clean TypeScript state for multi-filtering (search query, age group/exact age, pantry ingredients array, time range, and category).
3. Include clean inline SVG components for the magnifying glass, binder clip, paperclip, pantry ingredients, and category icons so the UI works completely self-contained without external image dependencies.