# Product Requirements Document (PRD): VitMer

## 1. Product Overview

* **Product Name:** VitMer *(Norwegian wordplay combining «vitenskap» [science] and «vit mer» [know more])*
* **Application Language & Localization:**
* **100% Norwegian UI & Content (Bokmål):** All interface labels, filters, experiment titles, instructions, scientific explanations, and safety notes must be written in natural, idiomatic Norwegian (Bokmål).
* **Norwegian Household Context:** Materials and measurements must use metric units (`dl`, `ss`, `ts`, `°C`, `cm`) and reference everyday Norwegian grocery staples and household items (e.g., *Zalo*, *natron*, *7% klar eddik*, *konditorfarge*, *helmelk*, *maizena*, *norgesglass*).


* **Target Audience:** Norwegian parents, caregivers, grandparents, and kindergarten/primary school educators looking for screen-free, hands-on activities for children aged **2 to 10 years**.
* **Platform:** Responsive Web Application (Desktop & Mobile-first).
* **Value Proposition:** A fast, scannable, visually engaging catalog of 100+ home science experiments (launching as a 5-experiment Proof of Concept) that eliminates the friction of finding age-appropriate activities using everyday items already in a Norwegian kitchen.
* **Design Direction:** Tactile, editorial, and playful—inspired by classic Nordic field guides, retro science lab notebooks, and physical activity cards (warm paper tones, crisp typography, and tactile card borders rather than generic SaaS/AI aesthetics).

---

## 2. Core User Flows & Functional Requirements

### 2.1 Experiment Discovery Grid (Home View)

* **Responsive Card Grid:**
* **Desktop:** 3-to-4 column grid with generous whitespace and subtle hover elevation.
* **Mobile:** 1-to-2 column card layout optimized for one-handed thumb scrolling.


* **Experiment Card Anatomy (All copy in Norwegian):**
* **Hero Visual:** High-contrast illustration or crisp photograph of the finished experiment.
* **Title & One-Line Hook:** Clear Norwegian name + curiosity-sparking subtitle (e.g., *«Regnsky i et glass — Se hvordan regn blir til på kjøkkenbordet»*).
* **Metadata Badges:**
* **Age Range:** e.g., `2–4 år`, `5–7 år`, `8–10 år`
* **Time Required:** Prep + active duration (e.g., `10 min`, `20 min`, `Over natten`)
* **Mess Level:** `Lite søl`, `Middels`, `Mye søl`
* **Category Tag:** `Kjemi`, `Fysikk`, `Biologi`, `Vær & Natur`





### 2.2 Filtering & Search

* **Instant Multi-Facet Filter Bar (Sticky top bar on Desktop, horizontal filter chips / bottom drawer on Mobile):**
* **Age Filter (`Alder`):** Filter by exact age (2 through 10) or developmental brackets (`Småbarn 2–3 år`, `Barnehage 4–5 år`, `Småskole 6–7 år`, `Mellomtrinn 8–10 år`).
* **Time Filter (`Tidsbruk`):** `Under 10 min`, `15–20 min`, `30+ min / Flere dager`.
* **Category Filter (`Kategori`):** `Kjemi`, `Fysikk`, `Biologi`, `Vær & Natur`.
* **"What's in My Kitchen?" Quick Filter (`Hva har vi i skapet?`):** Toggle common Norwegian pantry staples (e.g., *Natron, Eddik 7%, Zalo, Konditorfarge, Helmelk, Maizena*) to show only experiments possible right now.
* **Keyword Search (`Søk`):** Real-time Norwegian search across titles, materials, and scientific concepts.



### 2.3 Experiment Detail View (Modal on Desktop / Full-Screen Sheet on Mobile)

* **Header Summary:** Norwegian title, recommended age (`Alder`), total time broken into *Forberedelse* (Prep) and *Gjennomføring* (Active), mess rating (`Sølenivå`), and adult supervision level (`Krever voksenhjelp` vs. `Under oppsyn`).
* **Interactive Materials Checklist (`Utstyrsliste`):**
* Bullet list of required items in metric units with interactive checkboxes so parents can gather supplies in the kitchen before starting.


* **Step-by-Step Instructions (`Slik gjør dere det`):**
* Numbered, concise steps written in plain, encouraging Norwegian.
* **«Spør barnet» (Kid-Friendly Prompt) Callout:** Conversation starters per step (e.g., *«Spør: Hva tror du skjer når Zalo-pinnen treffer melken?»*).


* **«Hva skjer egentlig?» (Two-Tier Scientific Explanation):**
* **Enkel forklaring (Ages 2–5):** 1–2 sentences using everyday analogies.
* **Fordypning (Ages 6–10):** Accurate Norwegian scientific terminology (e.g., *overflatespenning, tetthet, syre-base-reaksjon, kapillærkrefter*).


* **Safety & Cleanup Notes (`Sikkerhet & rydding`):** Brief callout for clothing stains, eye protection, or sink disposal.
* **Screen Wake-Lock Toggle (`Hold skjermen våken`):** Prevents mobile devices from auto-locking while hands are wet or messy.

---

## 3. Database Architecture (Supabase — `vitmer` Schema)

All tables, enums, indexes, and policies live inside the dedicated **`vitmer`** PostgreSQL schema on the existing Supabase project to keep VitMer cleanly isolated from other apps.

### 3.1 Schema Setup & Client Configuration

* **Dedicated Schema:** `CREATE SCHEMA IF NOT EXISTS vitmer;`
* **Supabase Exposure:** Expose `vitmer` in Supabase Project Settings → API → *Exposed schemas* (and grant `USAGE` on schema `vitmer` + `SELECT` on tables to `anon` and `authenticated` roles).
* **Client Initialization:** Configure the Supabase JS client with `{ db: { schema: 'vitmer' } }` so queries target `vitmer.*` directly.
* **Storage Bucket:** Public Supabase Storage bucket `vitmer-media` for experiment cover illustrations and step visuals.

### 3.2 Core Table: `vitmer.experiments`

| Column | PostgreSQL Type | Constraints / Default | Description / Example (Norwegian Content) |
| --- | --- | --- | --- |
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Internal unique identifier |
| `slug` | `text` | `UNIQUE NOT NULL` | URL-friendly slug, e.g. `"magisk-melk"` |
| `title` | `text` | `NOT NULL` | `"Magisk melk og fargeeksplosjon"` |
| `summary` | `text` | `NOT NULL` | `"Lag virvlende mønstre med melk, konditorfarge og en dråpe Zalo."` |
| `age_min` | `smallint` | `NOT NULL CHECK (age_min >= 2)` | Minimum recommended age (`2`) |
| `age_max` | `smallint` | `NOT NULL CHECK (age_max <= 10)` | Maximum recommended age (`8`) |
| `prep_time_mins` | `integer` | `NOT NULL DEFAULT 5` | Preparation time in minutes (`2`) |
| `active_time_mins` | `integer` | `NOT NULL DEFAULT 10` | Active experiment duration (`10`) |
| `mess_level` | `text` | `CHECK (mess_level IN ('lite', 'middels', 'mye'))` | `"lite"` |
| `supervision` | `text` | `CHECK (supervision IN ('voksen_styrer', 'samarbeid', 'selvstendig'))` | `"samarbeid"` |
| `category` | `text` | `CHECK (category IN ('kjemi', 'fysikk', 'biologi', 'vaer_og_natur'))` | `"kjemi"` |
| `materials` | `jsonb` | `NOT NULL DEFAULT '[]'::jsonb` | `[{"item": "Helmelk", "amount": "1–2 dl", "pantry_staple": true, "staple_key": "melk"}]` |
| `steps` | `jsonb` | `NOT NULL DEFAULT '[]'::jsonb` | `[{"step": 1, "text": "...", "kid_prompt": "..."}]` |
| `science_simple` | `text` | `NOT NULL` | Norwegian explanation tailored for ages 2–5 |
| `science_advanced` | `text` | `NOT NULL` | Deeper Norwegian explanation for ages 6–10 |
| `safety_note` | `text` | `NULL` | `"Ikke drikk melken etter at såpen er tilsatt."` |
| `image_url` | `text` | `NULL` | Public URL from `vitmer-media` bucket |
| `is_published` | `boolean` | `NOT NULL DEFAULT true` | Controls visibility in production grid |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Creation timestamp |

### 3.3 Indexes & Row-Level Security (RLS)

* **Indexes:**
* `idx_vitmer_experiments_age` on `(age_min, age_max)` for fast age-range filtering.
* `idx_vitmer_experiments_category` on `(category)` and `(is_published)`.
* `GIN` index on `materials` (`jsonb_path_ops`) to power fast *"Hva har vi i skapet?"* pantry-item queries as the catalog grows to 100+ experiments.


* **RLS Policies:**
* Enable RLS on `vitmer.experiments`.
* Public read policy (`FOR SELECT TO anon, authenticated USING (is_published = true)`).
* Write/insert/update restricted to `service_role` (or authenticated admin user) for seeding and content expansion.



---

## 4. Proof of Concept (POC) — Initial 5 Experiments

Seeded into `vitmer.experiments` via SQL migration (`supabase/migrations/001_vitmer_schema_and_seed.sql`). These 5 experiments span the full 2–10 age spectrum, require minimal prep, and use standard Norwegian household items:

1. **Flyte eller synke? (Vannverksted)** (`slug: "flyte-eller-synke"`)
* **Age Range:** `2–5 år`
* **Time:** `15 min` (`2 min` prep)
* **Category:** `fysikk` (Buoyancy & Density / *Oppdrift og tetthet*)
* **Materials:** Stor balje eller bolle med vann, kjøkkenhåndkle, 8–10 småting fra hjemmet (teskje i metall, vinkork, appelsin med og uten skall, legokloss, mynt, blad, svamp).
* **Core Hook:** Toddlers predict and test which everyday objects float like a boat and which sink to the bottom.


2. **Magisk melk og fargeeksplosjon** (`slug: "magisk-melk"`)
* **Age Range:** `3–8 år`
* **Time:** `10 min` (`2 min` prep)
* **Category:** `kjemi` (Surface Tension & Molecules / *Overflatespenning*)
* **Materials:** Dyp tallerken, helmelk, konditorfarge (2–3 farger), Zalo (oppvaskmiddel), q-tips.
* **Core Hook:** Touching a Zalo-dipped cotton swab to milk breaks surface tension and sends colors racing across the plate.


3. **Regnsky i et glass** (`slug: "regnsky-i-et-glass"`)
* **Age Range:** `3–7 år`
* **Time:** `15 min` (`3 min` prep)
* **Category:** `vaer_og_natur` (Precipitation & Saturation / *Nedbør og metning*)
* **Materials:** Gjennomsiktig glass eller norgesglass, kaldt vann, barberskum (skum, ikke gel), blå konditorfarge, teskje eller pipette.
* **Core Hook:** Visualizes how clouds hold water droplets until they become too heavy and fall as rain.


4. **Vann som går i regnbuebroer** (`slug: "vann-i-regnbuebroer"`)
* **Age Range:** `4–9 år`
* **Time:** `10 min` setup + `1–2 timer` observation
* **Category:** `biologi` (Capillary Action & Color Mixing / *Kapillærkrefter*)
* **Materials:** 6 gjennomsiktige glass, vann, rød, gul og blå konditorfarge, tørkepapir brettet i strimler.
* **Core Hook:** Colored water "climbs" up paper towel bridges into empty cups, mixing primary colors into secondary colors on its own.


5. **Selvoppblåsende ballong (Natron & Eddik)** (`slug: "selvoppblasende-ballong"`)
* **Age Range:** `6–10 år`
* **Time:** `20 min` (`5 min` prep)
* **Category:** `kjemi` (Acid-Base Reactions & Gas Expansion / *Syre-base-reaksjon*)
* **Materials:** Tom 0,5 l plastflaske, 1 dl klar eddik (7 %), 1 ss natron, et lite stykke tørkepapir, ballong.
* **Core Hook:** Mixing vinegar (acid) and baking soda (base) produces carbon dioxide ($CO_2$) gas that inflates a balloon hands-free.



---

## 5. Phased Rollout Plan

* **Phase 1: POC (5 Experiments on `vitmer` Schema)**
* Create `vitmer` schema, `vitmer.experiments` table, RLS policies, and `vitmer-media` storage bucket; seed the initial 5 Norwegian experiments.
* Build responsive card grid, Age/Time/Category filters, and Detail View with interactive material checkboxes and screen wake-lock toggle.


* **Phase 2: Content Expansion (25 → 100 Experiments)**
* Batch-insert up to 100 Norwegian experiments into `vitmer.experiments` using structured JSON/SQL seed scripts.
* Activate the *«Hva har vi i skapet?»* (What's in My Kitchen?) pantry-matching filter backed by `materials` JSONB queries.
* Add `localStorage`-based completion tracking (*«Utførte forsøk»*) with collectible digital science badges for kids (no login required).


* **Phase 3: Printables & Discovery**
* Printable 1-page *«Forskerlogg»* (Lab Field Notes) PDF sheets in Norwegian for school-aged kids (6–10 years) to sketch their hypothesis and results.
* *«Overrask meg!»* (Surprise Me) randomizer button filtered by the child's current age.