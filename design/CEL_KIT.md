We have ~100 science experiments in our app, and we are upgrading ALL of their card thumbnail illustrations into a cohesive, detailed, cel-shaded 2.5D isometric illustrated style that animates smoothly when the card is hovered over.

Do NOT write 100 inconsistent, one-off flat SVGs. Instead, build a **reusable 2.5D Cel-Shaded Illustration Kit** first, and then systematically upgrade every experiment thumbnail in batches so all 100 share the exact same art direction, lighting, line weights, and hover physics.

---

### Phase 1: Build the Shared 2.5D Cel-Shaded Illustration Kit
Create a dedicated module/folder (e.g., `src/components/thumbnails/kit/`) containing:

1. **Global Art Direction & `<ThumbnailDefs />`:**
   - **Unified Canvas & Anchoring:** Every illustration uses `viewBox="0 0 220 150"`, centered with breathing room, anchored on a soft warm cast shadow (`#D8D0C0`, `opacity="0.6"`) matching the `#F3EFE6` card background.
   - **Ink Linework:** Primary outlines in warm dark-brown ink (`#362B23`, `stroke-width="1.6"` to `"2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`), paired with thinner inner detail/meniscus strokes (`stroke-width="1"`, `opacity="0.7"`).
   - **Cel-Shaded Lighting & Glass:** Use crisp, hard-edged shading bands (base fill + darkened right/bottom crescent shadow band + sharp white specular highlight strips at `opacity="0.55"`) instead of flat single-color shapes.

2. **Reusable 2.5D Isometric Vessels & Props:**
   Build parameterized, cel-shaded SVG primitives so experiments share consistent geometry:
   - `<IsometricBeaker />` / `<IsometricGlass />` (configurable liquid color, fill level, meniscus ellipse, and internal clipPath)
   - `<IsometricJar />` (wide mason jar / *Norgesglass* with threaded rim or wire bail clasp)
   - `<IsometricFlask />` (conical Erlenmeyer flask with graduation marks)
   - `<IsometricBowl />` / `<IsometricPlate />` / `<IsometricTub />` (three-quarter top-down perspective containers with rim thickness)
   - `<CelShadedCloud />`, `<CelShadedFlame />`, `<CelShadedSparkle />`, `<CelShadedHand />` / `<Dropper />`

3. **Reusable Hover-Triggered Physics Primitives (`isHovered` / CSS `group-hover`):**
   - **Idle vs. Hover:** Calm and crisp at rest; on card hover, smoothly trigger a `60fps` (`transform`, `opacity`, `stroke-dashoffset`) looping animation showing the experiment's physical/chemical reaction, returning smoothly to rest on mouse leave.
   - **Physics Behaviours:**
     - `<EffervescentBubbles />` (5–10 staggered bubbles rising inside a vessel's liquid clipPath)
     - `<BuoyantBob />` (asynchronous vertical float + subtle `±3deg` tilt)
     - `<SwirlVortex />` (rotating/expanding marbled color paths)
     - `<CapillaryFlow />` (animated gradient/dash travel along paper, string, or tubes)
     - `<ElasticInflate />` / `<EruptingFoam />` / `<PendulumSwing />` / `<SparkleTwinkle />`

---

### Phase 2: Systematic Migration Across All ~100 Experiments
1. **Audit & Categorize:** Inspect the experiment list/registry and group all ~100 experiments by visual archetype (e.g., *Glassware & Liquids*, *Kitchen Bowls & Plates*, *Balloons & Air Pressure*, *Nature, Soil & Plants*, *Light, Mirrors & Rainbows*, *Magnets & Electricity*, *Paper, Cardboard & Mechanics*).
2. **Batch Execution:** Upgrade the thumbnails in structured batches of 10–15 experiments at a time so every single one gets rich, bespoke focal details (specific ingredients, reactions, motion lines, and cel-shaded highlights) without rushing or skipping any.
3. **Reference Standard:** Match the richness and visual density of these benchmark scenes:
   - *Vannverksted:* 3D water tub with bobbing orange & wood block + sunken key with rising bubbles.
   - *Magisk melk:* High-angle stoneware bowl with Q-tip dipping into rotating pastel rainbow swirls.
   - *Regnsky i et glass:* Tall glass topped with puffy shaving-cream cloud dripping blue dye plumes.
   - *Regnbuebroer:* Three glasses linked by arched paper-towel bridges with flowing color gradients.
   - *Selvoppblåsende ballong:* Conical flask fizzing with CO₂ bubbles inflating a coral-red balloon.
   - *Super-skum-vulkan:* Sculpted volcano on green hills erupting frothy red foam under a smiling sun.
   - *Det blotte egget:* Amber vinegar jar with translucent glowing egg shedding cling-bubbles.
   - *Saltkrystaller:* *Norgesglass* with pencil across the rim, hanging string, and sparkling faceted crystals.

Start by inspecting the existing experiment data structure and thumbnail components, then build Phase 1 (the shared 2.5D cel-shaded kit) and migrate Batch 1 (the first 12 experiments).