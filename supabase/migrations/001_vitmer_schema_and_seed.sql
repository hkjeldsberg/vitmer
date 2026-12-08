-- VitMer — skjema og seed (PRD §3 og §4)
-- Kjør i Supabase SQL Editor eller som migrasjon.
-- Alt isoleres i det dedikerte `vitmer`-schemaet.

create extension if not exists pgcrypto;

create schema if not exists vitmer;

-- Eksponer schemaet for API-roller (PRD §3.1).
-- `anon` og `authenticated` får kun lesetilgang; `service_role` brukes til seed
-- og innholdsutvidelse og omgår uansett RLS.
grant usage on schema vitmer to anon, authenticated, service_role;

create table if not exists vitmer.experiments (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  summary       text not null,
  age_min       smallint not null check (age_min >= 2),
  age_max       smallint not null check (age_max <= 10),
  prep_time_mins   integer not null default 5,
  active_time_mins integer not null default 10,
  mess_level    text check (mess_level in ('lite', 'middels', 'mye')),
  supervision   text check (supervision in ('voksen_styrer', 'samarbeid', 'selvstendig')),
  category      text check (category in ('kjemi', 'fysikk', 'biologi', 'vaer_og_natur')),
  materials     jsonb not null default '[]'::jsonb,
  steps         jsonb not null default '[]'::jsonb,
  science_simple   text not null,
  science_advanced text not null,
  safety_note   text,
  image_url     text,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  constraint age_range_valid check (age_max >= age_min)
);

-- Indekser (PRD §3.3)
create index if not exists idx_vitmer_experiments_age
  on vitmer.experiments (age_min, age_max);
create index if not exists idx_vitmer_experiments_category
  on vitmer.experiments (category);
create index if not exists idx_vitmer_experiments_published
  on vitmer.experiments (is_published);
create index if not exists idx_vitmer_experiments_materials
  on vitmer.experiments using gin (materials jsonb_path_ops);

-- Row-Level Security (PRD §3.3)
alter table vitmer.experiments enable row level security;

drop policy if exists "Public read published experiments" on vitmer.experiments;
create policy "Public read published experiments"
  on vitmer.experiments
  for select
  to anon, authenticated
  using (is_published = true);

grant select on vitmer.experiments to anon, authenticated;

-- Skrivetilgang er begrenset til service_role (PRD §3.3).
-- service_role bypasser RLS, men eksplisitte grants gjør intensjonen tydelig.
grant select, insert, update, delete on vitmer.experiments to service_role;

-- Storage-bøtte for illustrasjoner (PRD §3.1). Kjøres én gang.
insert into storage.buckets (id, name, public)
values ('vitmer-media', 'vitmer-media', true)
on conflict (id) do nothing;

-- Offentlig lesetilgang til bildene i `vitmer-media`.
drop policy if exists "Public read vitmer-media" on storage.objects;
create policy "Public read vitmer-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'vitmer-media');

-- ----------------------------------------------------------------------------
-- Seed: de fem POC-forsøkene (PRD §4)
-- ----------------------------------------------------------------------------

insert into vitmer.experiments
  (slug, title, summary, age_min, age_max, prep_time_mins, active_time_mins,
   mess_level, supervision, category, materials, steps,
   science_simple, science_advanced, safety_note)
values
(
  'flyte-eller-synke',
  'Flyte eller synke? Vannverksted',
  'Gjett og test hva som flyter som en båt — og hva som synker til bunns.',
  2, 5, 2, 13, 'mye', 'samarbeid', 'fysikk',
  '[
    {"item":"Stor balje eller bolle","amount":"1 stk","pantry_staple":false},
    {"item":"Kaldt vann","amount":"ca. 5 l","pantry_staple":false},
    {"item":"Kjøkkenhåndkle","amount":"1–2 stk","pantry_staple":false},
    {"item":"Teskje i metall","amount":"1 stk","pantry_staple":false},
    {"item":"Vinkork","amount":"1 stk","pantry_staple":false},
    {"item":"Appelsin med og uten skall","amount":"2 stk","pantry_staple":false},
    {"item":"Legokloss","amount":"1 stk","pantry_staple":false},
    {"item":"Mynt","amount":"1 stk","pantry_staple":false},
    {"item":"Blad","amount":"1 stk","pantry_staple":false},
    {"item":"Svamp","amount":"1 stk","pantry_staple":false}
  ]'::jsonb,
  '[
    {"step":1,"text":"Fyll baljen halvfull med kaldt vann og legg håndkleet ved siden av.","kid_prompt":"Hva tror du skjer med vannet når vi slipper ting oppi?"},
    {"step":2,"text":"Legg gjenstandene på rekke ved siden av baljen.","kid_prompt":"Hvilken ting tror du flyter best? Hvorfor tror du det?"},
    {"step":3,"text":"Slipp én ting om gangen ned i vannet og se hva som skjer.","kid_prompt":"Var det som du trodde? Hva overrasket deg?"},
    {"step":4,"text":"Del tingene i to hauger: «flyter» og «synker».","kid_prompt":"Hva har de som flyter til felles?"},
    {"step":5,"text":"Prøv appelsinen med skall og uten skall. Se forskjellen!","kid_prompt":"Hvorfor flyter appelsinen med skall men synker uten?"}
  ]'::jsonb,
  'Noen ting er så lette at vannet klarer å holde dem oppe, akkurat som en båt. Andre ting er tyngre enn vannet og synker til bunns.',
  'Om noe flyter eller synker avgjøres av tetthet: masse delt på volum. Vann har tetthet ca. 1 g/cm³. Er gjenstanden lettere per volum enn vann, virker oppdriften stor nok til å holde den oppe (Arkimedes’ prinsipp). Appelsinskallets porer fanger luft, så hele appelsinen får lavere gjennomsnittlig tetthet og flyter — uten skall synker den.',
  'Tørk opp vann på gulvet med en gang så ingen sklir.'
),
(
  'magisk-melk',
  'Magisk melk og fargeeksplosjon',
  'Lag virvlende mønstre med melk, konditorfarge og en dråpe Zalo.',
  3, 8, 2, 8, 'middels', 'samarbeid', 'kjemi',
  '[
    {"item":"Dyp tallerken","amount":"1 stk","pantry_staple":false},
    {"item":"Helmelk","amount":"2 dl","pantry_staple":true,"staple_key":"melk"},
    {"item":"Konditorfarge","amount":"2–3 farger, noen dråper","pantry_staple":true,"staple_key":"konditorfarge"},
    {"item":"Zalo (oppvaskmiddel)","amount":"1 ts","pantry_staple":true,"staple_key":"zalo"},
    {"item":"Q-tips","amount":"2–3 stk","pantry_staple":false}
  ]'::jsonb,
  '[
    {"step":1,"text":"Hell helmelk i tallerkenen så bunnen er dekket.","kid_prompt":"Hva tror du skjer når vi drypper farge på melken?"},
    {"step":2,"text":"Drypp noen dråper konditorfarge i ulike farger på melken.","kid_prompt":"Hvorfor tror du fargen blir liggende oppå?"},
    {"step":3,"text":"Dypp en Q-tips i Zalo og sett tuppen ned i melken.","kid_prompt":"Hva tror du skjer når Zalo-pinnen treffer melken?"},
    {"step":4,"text":"Se fargene danse! Dypp på nytt med en ren Q-tips for nytt mønster.","kid_prompt":"Hvorfor sprer fargene seg utover og ikke bare der pinnen er?"}
  ]'::jsonb,
  'Melk har et tynt «skinn» på overflaten. Zalo bryter dette skinnet, og da må fargene rømme utover for å finne roen igjen.',
  'Melk har høy overflatespenning på grunn av vannets hydrogenbindinger og fettdråper. Såpemolekyler har en vannelskende og en fettelskende ende. Når Zalo treffer melken, fester den fettenden seg til fettdråpene og senker overflatespenningen lokalt. Ubalansen som oppstår driver fett og konditorfarge utover i en virvelstrøm — en Marangoni-effekt.',
  'Ikke drikk melken etter at såpen er tilsatt. Konditorfarge kan sette flekker på klær — bruk gjerne et forkle.'
),
(
  'regnsky-i-et-glass',
  'Regnsky i et glass',
  'Se hvordan regn blir til — rett på kjøkkenbordet.',
  3, 7, 3, 12, 'middels', 'samarbeid', 'vaer_og_natur',
  '[
    {"item":"Gjennomsiktig glass eller norgesglass","amount":"1 stk","pantry_staple":false},
    {"item":"Kaldt vann","amount":"ca. 3 dl","pantry_staple":false},
    {"item":"Barberskum (skum, ikke gel)","amount":"en god klatt","pantry_staple":false},
    {"item":"Blå konditorfarge","amount":"noen dråper","pantry_staple":true,"staple_key":"konditorfarge"},
    {"item":"Teskje eller pipette","amount":"1 stk","pantry_staple":false}
  ]'::jsonb,
  '[
    {"step":1,"text":"Fyll glasset nesten fullt med kaldt vann.","kid_prompt":"Hva ligner vannet i glasset på ute i naturen?"},
    {"step":2,"text":"Legg en klatt barberskum på toppen — dette er skyen vår.","kid_prompt":"Kjennes skummet lett eller tungt?"},
    {"step":3,"text":"Drypp blå konditorfarge forsiktig oppå skummet med en teskje.","kid_prompt":"Hvor tror du fargen blir av når den forsvinner ned i skummet?"},
    {"step":4,"text":"Vent og se — snart faller «regnet» ned gjennom vannet.","kid_prompt":"Hvorfor faller regnet først når skyen er blitt tung nok?"}
  ]'::jsonb,
  'Skummet er en sky. Når den får for mye vann, blir den tung, og vannet faller ned som regn.',
  'Barberskummet etterligner en sky: små luftbobler holdt sammen av væske. Konditorfargen siger ned i skummet (perkolasjon). Når væsken i skyen blir mettet, klarer den ikke lenger å holde på det blå vannet. Da bryter det gjennom som nedbør — akkurat som vanndamp som kondenserer til dråper i en mettet sky.',
  'Konditorfarge kan sette flekker — dekk bordet med plast eller avispapir.'
),
(
  'vann-i-regnbuebroer',
  'Vann som går i regnbuebroer',
  'Farget vann klatrer oppover papir og blander seg til nye farger.',
  4, 9, 10, 90, 'middels', 'samarbeid', 'biologi',
  '[
    {"item":"Gjennomsiktige glass","amount":"6 stk","pantry_staple":false},
    {"item":"Vann","amount":"ca. 1 dl per glass","pantry_staple":false},
    {"item":"Konditorfarge (rød, gul, blå)","amount":"noen dråper","pantry_staple":true,"staple_key":"konditorfarge"},
    {"item":"Tørkepapir","amount":"5–6 strimler","pantry_staple":false}
  ]'::jsonb,
  '[
    {"step":1,"text":"Sett glassene på rekke. Fyll annethvert glass med vann.","kid_prompt":"Hvordan tror du vann kan komme seg fra ett glass til et annet?"},
    {"step":2,"text":"Bland rød, gul og blå konditorfarge i hvert sitt vannfylte glass.","kid_prompt":"Hvilke nye farger tror du vi kan lage av rødt, gult og blått?"},
    {"step":3,"text":"Brett tørkepapir til strimler og legg en ende ned i hvert vannfylte glass og den andre i det tomme glasset ved siden av.","kid_prompt":"Hva tror du skjer med papiret når det blir vått?"},
    {"step":4,"text":"Vent 1–2 timer og følg med. Vannet klatrer oppover og ned i de tomme glassene.","kid_prompt":"Hvorfor stopper vannet ikke opp halvveis oppover papiret?"},
    {"step":5,"text":"Se på de tomme glassene: nå har fargene blandet seg til nye farger.","kid_prompt":"Hvilke nye farger dukket opp? Var det som du trodde?"}
  ]'::jsonb,
  'Papiret har bittesmå rør som suger vann. Det fungerer som en tørkesvamp — vannet kryper oppover og over til glasset ved siden av.',
  'Tørkepapir er laget av cellulosefibre med små mellomrom mellom seg. Vann trekkes inn ved kapillærkrefter: kohesjon mellom vannmolekyler og adhesjon til fibrene virker sammen med overflatespenningen og drar vannet oppover mot tyngdekraften. Når de ulike fargevannene møtes i det tomme glasset, blandet de primærfargene seg til sekundærfarger (subtraktiv fargeblanding).',
  'Konditorfarge kan sette flekker på klær og bord — bruk plast under glassene.'
),
(
  'selvoppblasende-ballong',
  'Selvoppblåsende ballong (Natron & Eddik)',
  'Bland natron og eddik og blås opp en ballong helt uten hender.',
  6, 10, 5, 15, 'middels', 'samarbeid', 'kjemi',
  '[
    {"item":"Tom 0,5 l plastflaske","amount":"1 stk","pantry_staple":false},
    {"item":"Klar eddik 7 %","amount":"1 dl","pantry_staple":true,"staple_key":"eddik"},
    {"item":"Natron","amount":"1 ss","pantry_staple":true,"staple_key":"natron"},
    {"item":"Tørkepapir","amount":"et lite stykke","pantry_staple":false},
    {"item":"Ballong","amount":"1 stk","pantry_staple":false}
  ]'::jsonb,
  '[
    {"step":1,"text":"Hell 1 dl klar eddik i den tomme plastflasken.","kid_prompt":"Hva lukter eddiken? Minner det om noe du kjenner?"},
    {"step":2,"text":"Legg 1 ss natron midt på et stykke tørkepapir og brett det sammen til en liten pakke.","kid_prompt":"Hva tror du skjer når natron møter eddik?"},
    {"step":3,"text":"Dytt natron-pakken ned i flasken og sett ballongen raskt over flaskehalsen.","kid_prompt":"Hvorfor tror du ballongen blåser seg opp av seg selv?"},
    {"step":4,"text":"Se hvordan skummet bruser og ballongen vokser. Hold godt rundt flaskehalsen.","kid_prompt":"Hvor kommer «luften» inni ballongen fra?"}
  ]'::jsonb,
  'Natron og eddik er «kjemiske venner» som lager gass når de møtes. Gassen trenger plass og blåser ballongen opp.',
  'Eddiksyre (CH₃COOH) og natron (natriumhydrogenkarbonat, NaHCO₃) gjennomgår en syre-base-reaksjon: CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂. Karbondioksidgassen (CO₂) frigjøres og øker trykket i flasken. Gassen strømmer opp i ballongen fordi volumet er større der, og ballongen utvider seg til trykket er utlignet mot omgivelsene.',
  'Blandingen skal ikke drikkes. Hold flasken over vasken — det kan skvette litt.'
)
on conflict (slug) do nothing;
