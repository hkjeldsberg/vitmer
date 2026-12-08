# VitMer - Bygget med lokal AI

Norsk katalog med enkle hjemmeforsøk for barn fra 2 til 10 år — «vitenskap» + «vit mer».
Bygget med Next.js (App Router), TypeScript og Supabase. All UI og alt innhold er på norsk (bokmål).



Dette er **Fase 1 (POC)** fra PRD: 5 ferdig seedede forsøk, responsivt kortrutenett,
multi-facet-filter (alder, tidsbruk, kategori, «Hva har vi i skapet?», fritekstsøk) og
detaljvisning med utstyrsliste, «Spør barnet»-oppfordringer, to-trinns forklaring,
sikkerhetsnotat og wake-lock.

## Kom i gang

```bash
npm install
npm run dev      # http://localhost:3000
```

Appen kjører **uten backend** så lenge miljøvariablene mangler: da brukes de lokale
POC-dataene i `lib/experiments.ts`. Dette er «local POC fallback».

## Koble til Supabase

1. Kopier `.env.example` til `.env.local` og fyll inn verdiene fra
   Supabase Dashboard → Project Settings → API:

   ```bash
   cp .env.example .env.local
   # NEXT_PUBLIC_SUPABASE_URL=https://<prosjekt>.supabase.co
   # NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
   ```

2. Kjør migrasjonen `supabase/migrations/001_vitmer_schema_and_seed.sql` i
   Supabase SQL Editor (eller via Supabase CLI). Den oppretter:
   - schemaet `vitmer`, tabellen `vitmer.experiments` med constraints,
   - indekser (inkl. GIN på `materials` for pantry-oppslag),
   - RLS med offentlig lesetilgang til publiserte forsøk,
   - storage-bøtta `vitmer-media` med offentlig lesetilgang,
   - de 5 POC-forsøkene.

3. Eksponer schemaet: Project Settings → API → **Exposed schemas** → legg til `vitmer`.

4. Start appen på nytt. Klienten (`lib/supabase.ts`) peker mot `vitmer`-schemaet via
   `{ db: { schema: 'vitmer' } }`, og `lib/data.ts` henter publiserte forsøk fra
   `vitmer.experiments`. Hvis henting feiler, faller appen tilbake til POC-dataene
   og logger en advarsel.

## Skript

| Kommando | Beskrivelse |
| --- | --- |
| `npm run dev` | Utviklingsserver |
| `npm run build` | Produksjonsbygg |
| `npm run start` | Kjør produksjonsbygget |
| `npm run typecheck` | `tsc --noEmit` |

## Struktur

```
app/                 layout, forside, globale stiler
components/          HomeClient, FilterPanel, ExperimentCard, ExperimentDetail
lib/                 types, POC-data, Supabase-klient og datalag
supabase/migrations/ schema, RLS, indekser og seed
```

## Fase 2 og 3 (ikke i denne POC-en)

- Utvidelse til 25 → 100 forsøk (batch-insert i `vitmer.experiments`).
- «Utførte forsøk» med `localStorage` og digitale forskermerker.
- Printbare «Forskerlogg»-ark og «Overrask meg!»-randomizer.
