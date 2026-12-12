/**
 * VitMer — Proof of Concept-data (PRD §4).
 *
 * Hele forsøkskatalogen (~100 forsøk). All tekst er på norsk (bokmål) og strukturen
 * speiler `vitmer.experiments` (PRD §3.2) slik at vi kan bytte til
 * Supabase uten å endre komponentene.
 */

import { totalTimeMins, type Experiment } from './types.ts';

export const POC_EXPERIMENTS: Experiment[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    slug: 'flyte-eller-synke',
    title: 'Flyte eller synke? Vannverksted',
    summary: 'Gjett og test hva som flyter som en båt — og hva som synker til bunns.',
    age_min: 2,
    age_max: 5,
    prep_time_mins: 2,
    active_time_mins: 13,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Stor balje eller bolle', amount: '1 stk', pantry_staple: false },
      { item: 'Kaldt vann', amount: 'ca. 5 l', pantry_staple: false },
      { item: 'Kjøkkenhåndkle', amount: '1–2 stk', pantry_staple: false },
      { item: 'Teskje i metall', amount: '1 stk', pantry_staple: false },
      { item: 'Vinkork', amount: '1 stk', pantry_staple: false },
      { item: 'Appelsin med og uten skall', amount: '2 stk', pantry_staple: false },
      { item: 'Legokloss', amount: '1 stk', pantry_staple: false },
      { item: 'Mynt', amount: '1 stk', pantry_staple: false },
      { item: 'Blad', amount: '1 stk', pantry_staple: false },
      { item: 'Svamp', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll baljen halvfull med kaldt vann og legg håndkleet ved siden av.',
        kid_prompt: 'Hva tror du skjer med vannet når vi slipper ting oppi?',
      },
      {
        step: 2,
        text: 'Legg gjenstandene på rekke ved siden av baljen.',
        kid_prompt: 'Hvilken ting tror du flyter best? Hvorfor tror du det?',
      },
      {
        step: 3,
        text: 'Slipp én ting om gangen ned i vannet og se hva som skjer.',
        kid_prompt: 'Var det som du trodde? Hva overrasket deg?',
      },
      {
        step: 4,
        text: 'Del tingene i to hauger: «flyter» og «synker».',
        kid_prompt: 'Hva har de som flyter til felles?',
      },
      {
        step: 5,
        text: 'Prøv appelsinen med skall og uten skall. Se forskjellen!',
        kid_prompt: 'Hvorfor flyter appelsinen med skall men synker uten?',
      },
    ],
    science_simple:
      'Noen ting er så lette at vannet klarer å holde dem oppe, akkurat som en båt. Andre ting er tyngre enn vannet og synker til bunns.',
    science_advanced:
      'Om noe flyter eller synker avgjøres av tetthet: masse delt på volum. Vann har tetthet ca. 1 g/cm³. Er gjenstanden lettere per volum enn vann, virker oppdriften stor nok til å holde den oppe (Arkimedes’ prinsipp). Appelsinskallets porer fanger luft, så hele appelsinen får lavere gjennomsnittlig tetthet og flyter — uten skall synker den.',
    safety_note: 'Tørk opp vann på gulvet med en gang så ingen sklir.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-01T09:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    slug: 'magisk-melk',
    title: 'Magisk melk og fargeeksplosjon',
    summary: 'Lag virvlende mønstre med melk, konditorfarge og en dråpe Zalo.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 2,
    active_time_mins: 8,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Dyp tallerken', amount: '1 stk', pantry_staple: false },
      { item: 'Helmelk', amount: '2 dl', pantry_staple: true, staple_key: 'melk' },
      { item: 'Konditorfarge', amount: '2–3 farger, noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Zalo (oppvaskmiddel)', amount: '1 ts', pantry_staple: true, staple_key: 'zalo' },
      { item: 'Q-tips', amount: '2–3 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell helmelk i tallerkenen så bunnen er dekket.',
        kid_prompt: 'Hva tror du skjer når vi drypper farge på melken?',
      },
      {
        step: 2,
        text: 'Drypp noen dråper konditorfarge i ulike farger på melken.',
        kid_prompt: 'Hvorfor tror du fargen blir liggende oppå?',
      },
      {
        step: 3,
        text: 'Dypp en Q-tips i Zalo og sett tuppen ned i melken.',
        kid_prompt: 'Hva tror du skjer når Zalo-pinnen treffer melken?',
      },
      {
        step: 4,
        text: 'Se fargene danse! Dypp på nytt med en ren Q-tips for nytt mønster.',
        kid_prompt: 'Hvorfor sprer fargene seg utover og ikke bare der pinnen er?',
      },
    ],
    science_simple:
      'Melk har et tynt «skinn» på overflaten. Zalo bryter dette skinnet, og da må fargene rømme utover for å finne roen igjen.',
    science_advanced:
      'Melk har høy overflatespenning på grunn av vannets hydrogenbindinger og fettdråper. Såpemolekyler har en vannelskende og en fettelskende ende. Når Zalo treffer melken, fester den fettenden seg til fettdråpene og senker overflatespenningen lokalt. Ubalansen som oppstår driver fett og konditorfarge utover i en virvelstrøm — en Marangoni-effekt.',
    safety_note: 'Ikke drikk melken etter at såpen er tilsatt. Konditorfarge kan sette flekker på klær — bruk gjerne et forkle.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-01T09:05:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    slug: 'regnsky-i-et-glass',
    title: 'Regnsky i et glass',
    summary: 'Se hvordan regn blir til — rett på kjøkkenbordet.',
    age_min: 3,
    age_max: 7,
    prep_time_mins: 3,
    active_time_mins: 12,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Gjennomsiktig glass eller norgesglass', amount: '1 stk', pantry_staple: false },
      { item: 'Kaldt vann', amount: 'ca. 3 dl', pantry_staple: false },
      { item: 'Barberskum (skum, ikke gel)', amount: 'en god klatt', pantry_staple: false },
      { item: 'Blå konditorfarge', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Teskje eller pipette', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll glasset nesten fullt med kaldt vann.',
        kid_prompt: 'Hva ligner vannet i glasset på ute i naturen?',
      },
      {
        step: 2,
        text: 'Legg en klatt barberskum på toppen — dette er skyen vår.',
        kid_prompt: 'Kjennes skummet lett eller tungt?',
      },
      {
        step: 3,
        text: 'Drypp blå konditorfarge forsiktig oppå skummet med en teskje.',
        kid_prompt: 'Hva tror du skjer med fargen når den forsvinner ned i skummet?',
      },
      {
        step: 4,
        text: 'Vent og se — snart faller «regnet» ned gjennom vannet.',
        kid_prompt: 'Hvorfor faller regnet først når skyen er blitt tung nok?',
      },
    ],
    science_simple:
      'Skummet er en sky. Når den får for mye vann, blir den tung, og vannet faller ned som regn.',
    science_advanced:
      'Barberskummet etterligner en sky: små luftbobler holdt sammen av væske. Konditorfargen siger ned i skummet (perkolasjon). Når væsken i skyen blir mettet, klarer den ikke lenger å holde på det blå vannet. Da bryter det gjennom som nedbør — akkurat som vanndamp som kondenserer til dråper i en mettet sky.',
    safety_note: 'Konditorfarge kan sette flekker — dekk bordet med plast eller avispapir.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-01T09:10:00.000Z',
  },
  {
    id: '44444444-4444-4444-8444-444444444444',
    slug: 'vann-i-regnbuebroer',
    title: 'Vann som går i regnbuebroer',
    summary: 'Farget vann klatrer oppover papir og blander seg til nye farger.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 90,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Gjennomsiktige glass', amount: '6 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl per glass', pantry_staple: false },
      { item: 'Konditorfarge (rød, gul, blå)', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Tørkepapir', amount: '5–6 strimler', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Sett glassene på rekke. Fyll annethvert glass med vann.',
        kid_prompt: 'Hvordan tror du vann kan komme seg fra ett glass til et annet?',
      },
      {
        step: 2,
        text: 'Bland rød, gul og blå konditorfarge i hvert sitt vannfylte glass.',
        kid_prompt: 'Hvilke nye farger tror du vi kan lage av rødt, gult og blått?',
      },
      {
        step: 3,
        text: 'Brett tørkepapir til strimler og legg en ende ned i hvert vannfylte glass og den andre i det tomme glasset ved siden av.',
        kid_prompt: 'Hva tror du skjer med papiret når det blir vått?',
      },
      {
        step: 4,
        text: 'Vent 1–2 timer og følg med. Vannet klatrer oppover og ned i de tomme glassene.',
        kid_prompt: 'Hvorfor stopper vannet ikke opp halvveis oppover papiret?',
      },
      {
        step: 5,
        text: 'Se på de tomme glassene: nå har fargene blandet seg til nye farger.',
        kid_prompt: 'Hvilke nye farger dukket opp? Var det som du trodde?',
      },
    ],
    science_simple:
      'Papiret har bittesmå rør som suger vann. Det fungerer som en tørkesvamp — vannet kryper oppover og over til glasset ved siden av.',
    science_advanced:
      'Tørkepapir er laget av cellulosefibre med små mellomrom seg imellom. Vann trekkes inn ved kapillærkrefter: kohesjon mellom vannmolekyler og adhesjon til fibrene virker sammen med overflatespenningen og drar vannet oppover mot tyngdekraften. Når de ulike fargevannene møtes i det tomme glasset, blander de primærfargene seg til sekundærfarger (subtraktiv fargeblanding).',
    safety_note: 'Konditorfarge kan sette flekker på klær og bord — bruk plast under glassene.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-01T09:15:00.000Z',
  },
  {
    id: '55555555-5555-4555-8555-555555555555',
    slug: 'selvoppblasende-ballong',
    title: 'Selvoppblåsende ballong (Natron & Eddik)',
    summary: 'Bland natron og eddik og blås opp en ballong helt uten hender.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Tom 0,5 l plastflaske', amount: '1 stk', pantry_staple: false },
      { item: 'Klar eddik 7 %', amount: '1 dl', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Natron', amount: '1 ss', pantry_staple: true, staple_key: 'natron' },
      { item: 'Tørkepapir', amount: 'et lite stykke', pantry_staple: false },
      { item: 'Ballong', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell 1 dl klar eddik i den tomme plastflasken.',
        kid_prompt: 'Hva lukter eddiken? Minner det om noe du kjenner?',
      },
      {
        step: 2,
        text: 'Legg 1 ss natron midt på et stykke tørkepapir og brett det sammen til en liten pakke.',
        kid_prompt: 'Hva tror du skjer når natron møter eddik?',
      },
      {
        step: 3,
        text: 'Dytt natron-pakken ned i flasken og sett ballongen raskt over flaskehalsen.',
        kid_prompt: 'Hvorfor tror du ballongen blåser seg opp av seg selv?',
      },
      {
        step: 4,
        text: 'Se hvordan skummet bruser og ballongen vokser. Hold ballongen godt fast rundt flaskehalsen.',
        kid_prompt: 'Hvor kommer «luften» inni ballongen fra?',
      },
    ],
    science_simple:
      'Natron og eddik er «kjemiske venner» som lager gass når de møtes. Gassen trenger seg ut i ballongen og blåser den opp.',
    science_advanced:
      'Eddiksyre (CH₃COOH) og natron (natriumhydrogenkarbonat, NaHCO₃) gjennomgår en syre-base-reaksjon: CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂. Karbondioksidgassen (CO₂) frigjøres og øker trykket i flasken. Gassen strømmer opp i ballongen fordi volumet er større der, og ballongen utvider seg til trykket er utlignet mot omgivelsene.',
    safety_note: 'Blandingen skal ikke drikkes. Hold flasken over vasken — det kan skvette litt.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-01T09:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999901',
    slug: 'super-skum-vulkan',
    title: 'Super-skum-vulkan',
    summary: 'Den røde vulkanen bruser: natron, eddik og farge i én bolle.',
    age_min: 2,
    age_max: 4,
    prep_time_mins: 2,
    active_time_mins: 8,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Plastflaske eller liten bolle', amount: '1 stk', pantry_staple: false },
      { item: 'Natron', amount: '2 ss', pantry_staple: true, staple_key: 'natron' },
      { item: 'Klar eddik 7 %', amount: '1 dl', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Konditorfarge (rød)', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Fat eller tallerken', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Sett flasken i fatet og bland natron med noen dråper rød konditorfarge.',
        kid_prompt: 'Hva tror du skjer når vi heller eddik på natronen?',
      },
      {
        step: 2,
        text: 'Hell 1 dl klar eddik i flasken og hold deg klar — da skjer det!',
        kid_prompt: 'Kan du høre vulkanen bruse før den skjer?',
      },
      {
        step: 3,
        text: 'Se hvordan det røde skummet bruser opp over kanten som fra en vulkan.',
        kid_prompt: 'Hvor tror du skummet kommer fra?',
      },
    ],
    science_simple:
      'Når eddik og natron møtes, lager de gass. Det røde skummet renner ut av flasken som lava fra en vulkan!',
    science_advanced:
      'Eddiksyre og natron (NaHCO₃) gir en syre-base-reaksjon som frigjør CO₂-gass. Skummet oppstår fordi gassen dannes i væsken og får boblene til å vokse, og den røde fargen markerer vulkanen. Trykket fra gassen skyver skummet opp og utover.',
    safety_note: 'Blandingen skal ikke drikkes. Sett fatet under — skummet kan renne på gulvet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-05T20:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999902',
    slug: 'blott-egg-i-eddik',
    title: 'Det blotte egget',
    summary: 'Legg et egg i eddik i to dager — og få et elastisk egg som kan sprette.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Herdet egg eller rått egg', amount: '1 stk', pantry_staple: false },
      { item: 'Klar eddik 7 %', amount: 'ca. 2 dl', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Norgesglass', amount: '1 stk', pantry_staple: false },
      { item: 'Tallerken', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg egget i norgesglasset og hell eddik over det så egget er dekket.',
        kid_prompt: 'Hva tror du eddiken gjør mot eggets skall?',
      },
      {
        step: 2,
        text: 'Lukk glasset og sett det på kjøkkengolvet i to døgn. Se etter bobler.',
        kid_prompt: 'Hvorfor tror du det bobler rundt skallet?',
      },
      {
        step: 3,
        text: 'Vent til skallet er blitt bløtt, løft egget forsiktig ut og legg det på tallerkenen.',
        kid_prompt: 'Kan du klemme egget trygt? Hvorfor er det bløtt?'
      },
    ],
    science_simple:
      'Eggets skall er laget av kalk. Eddiken løser opp skallet, og det som blir igjen er en myk, elastisk egg du kan få til å sprette litt.',
    science_advanced:
      'Eddiksyre (CH₃COOH) reagerer med kalket (CaCO₃) i skallet: CaCO₃ + 2CH₃COOH → Ca(CH₃COO)₂ + H₂O + CO₂. CO₂-gassen sees som bobler. Membranen inne i egget er en semipermeabel hinne, så vanninnstrømning (osmose) får egget til å vokse og bli mykt og elastisk.',
    safety_note: 'Det blotte egget skal ikke klemmes med makt — det kan sprenge. Eddik og skalvæske helles i vasken.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-05T20:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999903',
    slug: 'saltkrystaller-i-norgesglasset',
    title: 'Saltkrystaller i norgesglasset',
    summary: 'Lag din egen krystallhage ved å lage en mettet saltlake og la den tørre over natten.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Norgesglass eller bolle', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: '2 dl', pantry_staple: false },
      { item: 'Havsalt eller bordssalt', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Tråd eller liten pinne', amount: '1 stk', pantry_staple: false },
      { item: 'Tørkepapir', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Varm vannet opp (voksen hjelper) og kom salt i det litt og litt til det ikke lenger løser seg.',
        kid_prompt: 'Hva skjer når saltet ikke lenger løser seg i vannet?',
      },
      {
        step: 2,
        text: 'Hell lake ned i glasset og heng tråden eller pinnen ned i den. Sett glasset på tørkepapir.',
        kid_prompt: 'Hvorfor tror du krystallene vokser når vannet forsvinner?',
      },
      {
        step: 3,
        text: 'Glem glasset over natten og se på krystallene neste dag. Ta forsiktig fram dem.',
        kid_prompt: 'Hvorfor er saltkrystallene små og faste kuber?',
      },
    ],
    science_simple:
      'Når den mettede lausken tørker, bygger saltet seg opp igjen som små, faste krystaller — din egen krystallhage.',
    science_advanced:
      'En mettet løsning inneholder mest mulig salt løst i vannet. Når vannet fordamper, blir løsningen overmettet, og Na⁺- og Cl⁻-ionene ordner seg i saltets faste, kubiske krystallgitter — derfor blir krystallene miniature-kuber.',
    safety_note: 'Bruk kun varmt vann med voksen hjelp. Saltlake og krystallene skal ikke spises.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-05T20:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999904',
    slug: 'regnbue-i-speilet',
    title: 'Regnbue i speilet',
    summary: 'Bru speil, vann og sol til å fange en hel regnbue på veggen.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Grunnfat eller tallerken', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Lite speil', amount: '1 stk', pantry_staple: false },
      { item: 'Sterkt sollys eller lommelykt', amount: '—', pantry_staple: false },
      { item: 'Hvit vegg eller et ark papir', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell litt vann i fatet og legg speilet flatt i vannet.',
        kid_prompt: 'Hva tror du kan komme fra speilet i solsken?',
      },
      {
        step: 2,
        text: 'Vri speilet slik at solen (eller lommelykten) treffer det skrått.',
        kid_prompt: 'Kan du se ulike farger i det reflekterte lyset?',
      },
      {
        step: 3,
        text: 'Flytt speilet sakte til du ser en hel regnbue på veggen eller papiret.',
        kid_prompt: 'Hvorfor kan det finnes farger i «hvit» lys?',
      },
    ],
    science_simple:
      'Sollys ser hvitt ut, men består av alle farger. Speilet i vannet splitter lyset slik at regnbuens farger kan fanges på veggen.',
    science_advanced:
      'Når lys går fra luft til vann, endres retningen og hastigheten — brytning (refraksjon). Kortere bølgelengder (blått) brytes mer enn lange (rødt), så det hvite lyset splittes i et spekter (disperjon). Samspillet av refleksjon og brytning kaster fargespekteret opp på veggen.',
    safety_note: 'Ikke se rett inn i solen, og bruk lommelykt med forsiktighet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-05T20:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999905',
    slug: 'skyggsolarsur',
    title: 'Skyggsolur',
    summary: 'Sett en pinne i solen og merk skyggen hver time — ditt eget dagsur.',
    age_min: 4,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 120,
    mess_level: 'lite',
    supervision: 'selvstendig',
    category: 'fysikk',
    materials: [
      { item: 'Rett pinne eller kvist', amount: '1 stk', pantry_staple: false },
      { item: 'Ark papir eller kritt', amount: '1 stk', pantry_staple: false },
      { item: 'Solrik dag', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Sett pinnen loddrett i papiret ute i solen.',
        kid_prompt: 'Hvorfor er skyggen din der den er?',
      },
      {
        step: 2,
        text: 'Merk skyggens plass med kritt eller penn.',
        kid_prompt: 'Hvorfor tror du skyggen peker i den retningen?',
      },
      {
        step: 3,
        text: 'Merk skyggen igjen hver time i flere timer. Se hvordan den glider.',
        kid_prompt: 'Hvorfor «glider» skyggen over papiret?',
      },
    ],
    science_simple:
      'Når jorden snur rundt seg selv, ser det ut som om solen flytter seg over himmelen. Derfor flytter skyggen seg utover på dagen — og du kan bygge ditt eget dagsur.',
    science_advanced:
      'Jordens rotasjon (ca. 15 grader per time) gir solen en tilsynelatende bevegelse over himmelen. Solens høyde over horisonten endrer vinklen på skyggen, og dens retning og lengde endrer seg gjennom dagen. Derfor kan pinne og skygge fungere som et naturlig solur.',
    safety_note: 'Sett pinnen godt fast, slik at ingen snubler i den eller stikker seg.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-05T20:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999906',
    slug: 'maizena-og-vann',
    title: 'Maizena og vann: verken væske eller fast',
    summary: 'Lag en mirakelvæske som er fast når du slår til, men renner når du gjør det sakte.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Maizena', amount: 'ca. 2 dl', pantry_staple: true, staple_key: 'maizena' },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Bolle', amount: '1 stk', pantry_staple: false },
      { item: 'Tallerken', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell Maizena i bollen.',
        kid_prompt: 'Kjenner du Maizena fra kjøkkenet? Hva lager den av?',
      },
      {
        step: 2,
        text: 'Tilsett vann litt og litt og rør for hver gang, til blandingen blir tykk.',
        kid_prompt: 'Hva skjer med røren når du tilsetter mer vann?',
      },
      {
        step: 3,
        text: 'Slå til med fingeren — den treffer fast overflate. Rør sakte — den flyter.',
        kid_prompt: 'Hvorfor blir blandingen hard når du slår til?',
      },
      {
        step: 4,
        text: 'Form den fuktige blandingen til en klump og la den tørke på tallerkenen.',
        kid_prompt: 'Hva tror du skjer når vannet forsvinner?',
      },
    ],
    science_simple:
      'Når du slår hardt på blandingen, låser maizena-partiklene seg fast som et fast stoff. Gjør du det sakte, flyter den som vann.',
    science_advanced:
      'En blanding av stivelsepartikler og vann oppfører seg annerledes avhengig av hastigheten. Ved langsom belastning glir partiklene forbi hverandre i vanaget, og blandingen flyter som væske. Ved rask belastning presses partiklene sammen, vannet blir presset ut, og blandingen oppfører seg midlertidig som et fast stoff. Fysisk kjemi kaller dette fortykkelse ved forskyvning (shear thickening).',
    safety_note: 'Unngå å helle store mengder maizena-blanding ut i vasken — den kan stivne og tette rørene. Små rester kan kastes i søppelet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999907',
    slug: 'balsaaten',
    title: 'Balsaaten som seiler av seg selv',
    summary: 'Én dråpe Zalo og en båt av kork — og båten farer avgårde over vannet.',
    age_min: 3,
    age_max: 7,
    prep_time_mins: 3,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Grunnfat eller bolle', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 l', pantry_staple: false },
      { item: 'Liten båt av kork eller plastlokk', amount: '1 stk', pantry_staple: false },
      { item: 'Zalo (oppvaskmiddel)', amount: '1 ts', pantry_staple: true, staple_key: 'zalo' },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll fatet med vann og legg det på bordet.',
        kid_prompt: 'Har du prøvd å se båter seile på vannet?',
      },
      {
        step: 2,
        text: 'Voksen lager en liten V-formet bless i baksiden av båten.',
        kid_prompt: 'Hvorfor tror du båten trenger en bless?',
      },
      {
        step: 3,
        text: 'Legg båten på vannet med blessen bak.',
        kid_prompt: 'Hva tror du skjer når båten får kontakt med Zalo?',
      },
      {
        step: 4,
        text: 'Legg én dråpe Zalo i blessen og se båten fare avgårde.',
        kid_prompt: 'Hva driver båten fremover?',
      },
    ],
    science_simple:
      'Zalo bryter vannets hud. Bak båten blir «huden» svak, og det friske vannet foran drar båten fremover.',
    science_advanced:
      'Vann har høy overflatespenning på grunn av kohesjon mellom vannmolekylene. Zalo er et overflateaktivt stoff som senker overflatespenningen vannet bak båten. Den sterke spenningen foran båten trekker nå ubalansert — en Marangoni-effekt — og skyver båten fremover. Så lenge det renner Zalo ut fra blessen, fortsetter båten å seile.',
    safety_note: 'Vann på gulvet blir glatt. Tørk opp med en gang, og la voksen stå for å lage blessen.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999908',
    slug: 'fargeskift-med-rodkal',
    title: 'Fargeskift med rødkål',
    summary: 'Rødkål kan lage fargevæske som skifter farge med eddik og natron.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Rødkål', amount: '1/2 stk', pantry_staple: false },
      { item: 'Varmt vann (voksen)', amount: 'ca. 3 dl', pantry_staple: false },
      { item: 'Gjennomsiktige glass', amount: '2–3 stk', pantry_staple: false },
      { item: 'Klar eddik 7 %', amount: 'ca. 1 dl', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Natron', amount: '1 ss', pantry_staple: true, staple_key: 'natron' },
      { item: 'Sil', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Voksen river rødkålen i små strimler og heller varmt vann over.',
        kid_prompt: 'Hvorfor tror du det varme vannet trekker farge ut av kålen?',
      },
      {
        step: 2,
        text: 'Vent noen minutter og sil væsken over i glassene — du har nå en fiolett fargevæske.',
        kid_prompt: 'Hvilken farge har kålvæsken?',
      },
      {
        step: 3,
        text: 'Bland natron i litt lunkent vann og hell i ett glass.',
        kid_prompt: 'Hva tror du skjer når vi tilsetter natron?',
      },
      {
        step: 4,
        text: 'Hell eddik i et annet glass og se fargene skifte.',
        kid_prompt: 'Hvilken farge ble det? Kan du gjette hva som styrer fargen?',
      },
    ],
    science_simple:
      'Rødkål har fargestoffer som endrer farge alt ettersom væsken er sur eller basisk. Eddik gjør den rød, natron gjør den blå eller grønn.',
    science_advanced:
      'Rødkål inneholder antocyaner — fargestoffer hvis molekylstruktur endrer seg med pH-verdien. I surt miljø (eddiksyre) blir molekylene røde, ved nøytral pH fiolette, og i basisk miljø (natron) blå eller grønnlig. Derfor kan rødkål fungere som naturlig pH-indikator, akkurat som lakmus.',
    safety_note: 'Varmt vann kun med voksen. Fargevæsken skal ikke drikkes, og den kan flekke klær.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999909',
    slug: 'torr-duke',
    title: 'Tørr duk i et vått glass',
    summary: 'Stikk et glass med serveiett rett ned i vannet — duken blir tørr. Hvorfor?',
    age_min: 2,
    age_max: 5,
    prep_time_mins: 2,
    active_time_mins: 8,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Gjennomsiktig glass', amount: '1 stk', pantry_staple: false },
      { item: 'Kjøkkenserviett eller tørkepapir', amount: '1 stk', pantry_staple: false },
      { item: 'Balje eller bolle med vann', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Knrøll servietten og stapp den godt ned i bunnen av glasset.',
        kid_prompt: 'Er glasset tomt, eller finnes det noe annet i det?',
      },
      {
        step: 2,
        text: 'Hold glasset opp ned og press det rett ned i vannbaljen.',
        kid_prompt: 'Hva tror du som skjer med duken?',
      },
      {
        step: 3,
        text: 'Hold glasset rett og trekk det sakte opp. Føl på duken — er den tørr?',
        kid_prompt: 'Ble du overrasket? Hvorfor kom ikke vannet opp i glasset?',
      },
      {
        step: 4,
        text: 'Vipp glasset litt under vannet og se luften slippe ut som bobler.',
        kid_prompt: 'Hvor kom boblene fra?',
      },
    ],
    science_simple:
      'Luft er noe som opptar plass, selv om vi ikke kan se det. Når glasset er rett under vann, holder luften vannet ute — og duken forblir tørr.',
    science_advanced:
      'Luft er en blanding av gasser (ca. 78 % nitrogen og 21 % oksygen) med masse og volum. Når glasset presses rett ned i vannet, blir luften fanget og kan ikke strømme ut. Trykket i den fanget luften øker litt og forhindrer vannet i å trenge opp i glasset. Vipper man glasset, slipper luften ut i bobler, og vannet okkuperer plassen dens.',
    safety_note: 'Tørk opp vann på gulvet. Våte glass kan bli glatte — hold i glasset med begge hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999910',
    slug: 'cd-regnbue',
    title: 'Regnbue på veggen fra en CD',
    summary: 'Vri på en gammel CD i sollyset — og fang opp en hel regnbue på veggen.',
    age_min: 4,
    age_max: 10,
    prep_time_mins: 2,
    active_time_mins: 10,
    mess_level: 'lite',
    supervision: 'selvstendig',
    category: 'fysikk',
    materials: [
      { item: 'CD eller DVD', amount: '1 stk', pantry_staple: false },
      { item: 'Solfylt sted eller lommelykt', amount: '—', pantry_staple: false },
      { item: 'Hvit vegg eller ark papir', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Mørk ned rommet, eller still glasset i sollyket.',
        kid_prompt: 'Hvorfor tror du CD-en skifter farge når du vrir den?',
      },
      {
        step: 2,
        text: 'Vri forsiktig på CD-en og la lyset treffe den skrått.',
        kid_prompt: 'Ser du flere farger enn i en regnbue?',
      },
      {
        step: 3,
        text: 'Flytt CD-en til regnbuen treffer veggen eller papiret.',
        kid_prompt: 'Hvorfor havner fargene i bestemt rekke?',
      },
      {
        step: 4,
        text: 'Prøv ulike vinkler og se hvordan regnbuen flytter på seg.',
        kid_prompt: 'Hva skjer med fargene når du vrir den?',
      },
    ],
    science_simple:
      'Inni CD-en er det bittesmå spor. Lyset blir delt opp i regnbuens farger, nesten som ved regn.',
    science_advanced:
      'CD-en har et tettpakket spiralspor med informasjonskanaler. Sporene virker som et refleksjonsgitter: lyusbølgene bøyes og forsterkes ulikt avhengig av bølgelengde. Det hvite lyset blir derfor splittet i et spekter (disperjon), og fargene havner i bestemt rekke avhengig av vinkelen.',
    safety_note: 'Ikke skim lys eller lommelykt rett i øynene.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999911',
    slug: 'statisk-ballong',
    title: 'Ballongen som bøyer vannet',
    summary: 'Gni ballongen på håret — og få den til å bøye vannstrålen og løfte papirbiter.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 3,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Ballong', amount: '1 stk', pantry_staple: false },
      { item: 'Vannkran eller bolle med vann', amount: '1 stk', pantry_staple: false },
      { item: 'Små papirbiter', amount: 'ca. 10 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Blås opp ballongen og gni den mot håret eller en ullgenser i 10–20 sekunder.',
        kid_prompt: 'Hvilken lyd hører du når du gni ballongen?',
      },
      {
        step: 2,
        text: 'Åpne vannkranen til en tynn stråle og hold ballongen nær — se strålen bøye seg.',
        kid_prompt: 'Hvorfor bøyer vannet seg mot ballongen?',
      },
      {
        step: 3,
        text: 'Hold ballongen over papirbitene på bordet — de kan hoppe opp og lime seg til.',
        kid_prompt: 'Hva skjer med papirene når ballongen kommer nær?',
      },
    ],
    science_simple:
      'Når du gni ballongen, får den en usynlig ladning. Ladningen kan trekke til seg vann og papir, selv uten å røre dem.',
    science_advanced:
      'Gnisning fører til elektronoverføring (triboelekisk ladning): ballongen blir negative ladet, håret positivt. Den ladede ballongen polariserer vannmolekylene — den positive siden vendes mot ballongen — og den elektriske tiltrekkingskraften er sterkere enn vannstrålens tyngdekraft, så strålen bøyer. Samme polarisasjon løfter også de små papirbitene.',
    safety_note: 'Tørk opp vann under forsøket, og pass på at ballongen ikke sprekker i ansiktet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999912',
    slug: 'egget-i-saltvann',
    title: 'Egget som flyter i saltvann',
    summary: 'Egget synker i ferskvann — men i nok saltvann flyter det som et skip.',
    age_min: 4,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Gjennomsiktige glass', amount: '2 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 3 dl per glass', pantry_staple: false },
      { item: 'Salt', amount: 'ca. 6 ss', pantry_staple: false },
      { item: 'Rått egg', amount: '1 stk', pantry_staple: false },
      { item: 'Teskje', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll begge glassene med vann.',
        kid_prompt: 'Hva tror du som skjer om egget får ligge i vannet?',
      },
      {
        step: 2,
        text: 'Senk egget forsiktig ned i glasset med ferskvann — se det synke til bunns.',
        kid_prompt: 'Var det overraskende at egget sank?',
      },
      {
        step: 3,
        text: 'Rør salt inn i det andre glasset, spiseskje for spiseskje, til alt er løst opp.',
        kid_prompt: 'Hvorfor tror du salt gjør vannet «tyngre»?',
      },
      {
        step: 4,
        text: 'Flytt egget over i saltvannet og se det flyte. Tilsett til slutt litt ferskvann og se hva som skjer.',
        kid_prompt: 'Kan du gjette hvorfor egget flyter i saltvann, men ikke i ferskvann?',
      },
    ],
    science_simple:
      'Saltvann er tyngre (tettere) enn ferskvann. Vannet kan bære egget bedre, og derfor flyter det.',
    science_advanced:
      'Om noe skal flyte, avgjøres det av tetthetsforholdet: noe flyter hvis gjenstandens tetthet er mindre enn væskens. Egg har tetthet rundt 1,03–1,05 g/cm³, mens ferskvann har 1,00 g/cm³, så egget synker. Salt løst i vann øker massen uten at volumet øker like mye; mettet saltvann har tetthet rundt 1,2 g/cm³. Når eggets tetthet blir mindre enn saltvannets, blir oppdriften (Arkimedes’ prinsipp) større enn tyngdekraften, og egget flyter.',
    safety_note: 'Vask hender etter kontakt med rått egg. Væsken skal ikke drikkes.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999913',
    slug: 'bonnespirer-i-glass',
    title: 'Bønnepille i glass (spirelaboratorium)',
    summary: 'En bønne i fuktig tørkepapir i vinduet — og du kan se røttene vokse utenfra.',
    age_min: 4,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 25,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Gjennomsiktig glass', amount: '1 stk', pantry_staple: false },
      { item: 'Tørkepapir eller kaffiltrakt', amount: '2–3 stk', pantry_staple: false },
      { item: 'Bønne (tørr, for eksempel bondebønne)', amount: '3–5 stk', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fukt tørkepapiret og trykk det mot innsiden av glasset.',
        kid_prompt: 'Har du noen gang sett en spirende bønne?',
      },
      {
        step: 2,
        text: 'Legg bønnene mellom papiret og glasset, så de er synlige.',
        kid_prompt: 'Hvorfor er det lurt at glasset er gjennomsiktig?',
      },
      {
        step: 3,
        text: 'Still glasset et lyst sted og hold papiret fuktig med litt vann.',
        kid_prompt: 'Hva tror du bønnene trenger for å vokse?',
      },
      {
        step: 4,
        text: 'Om noen dager: røttene kommer først, deretter skudd og blader. Når plantene er store, kan de plants om i en potte.',
        kid_prompt: 'Hvilken del av planten vokser først? Hvorfor tror du røttene går nedover?',
      },
    ],
    science_simple:
      'Bønnepillen er en babyplante sammenrullet med egen mat pakket i seg. Når den får vann, våkner den — røttene går ned først, og skuddet vokser opp mot lyset.',
    science_advanced:
      'Et frø er en dvaleembryo med lagret næring. Vannopptak (imbibisjon) aktiverer enzymer som bryter ned stivelse til sukker for respiration. Radikella (den første roten) vokser nedover ved gravitropisme, og skuddet vokser oppover mot lyset ved fototropisme. Frøet trenger også oksygen for å få energi til å vokse.',
    safety_note: 'Bønnene i glasset er til observasjon, ikke til mat. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999914',
    slug: 'insekt-hotell',
    title: 'Insekt hotell i hagen',
    summary: 'Bygg et hotell for biller og bier av en tom eske, kjegler og tørt gress.',
    age_min: 3,
    age_max: 10,
    prep_time_mins: 20,
    active_time_mins: 30,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'biologi',
    materials: [
      { item: 'Tom eske eller kiste med hull', amount: '1 stk', pantry_staple: false },
      { item: 'Kjegler', amount: '2–3 stk', pantry_staple: false },
      { item: 'Tørt gress, kvister og rullet kartong', amount: 'en neve av hver', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Voksen kan bore eller kutte hull i esken, eller stable materialene i en kiste.',
        kid_prompt: 'Hvem tror du bor i en skog uten et sted å skjule seg?',
      },
      {
        step: 2,
        text: 'Pakk esken med kjegler, gress og kartong, så det blir mange små rom og ganger.',
        kid_prompt: 'Hvorfor trenger insektene hull og sprekker?',
      },
      {
        step: 3,
        text: 'Plasser «hotellet» et delvis solrikt sted i hagen, lett skrått fremover så regnet renner av.',
        kid_prompt: 'Hvor i hagen tror du hotellet trives best?',
      },
      {
        step: 4,
        text: 'Sjekk hotellet ukentlig sammen med voksen og tell besøkende: bier, biller og marihønser.',
        kid_prompt: 'Hvilke insekter har besøkt hotellet? Hva gjør de der?',
      },
    ],
    science_simple:
      'Mange insekter trenger et trygt sted å tilbringe sommeren og vinteren. I insekthotellet kan de legge egg, skjule seg og overvintre — og du får være nabo med dem.',
    science_advanced:
      'Et insekt hotell etterligner naturlige levesteder: hule stengler, boret tre og tørt gress gir overvintringsplasser for solitære bier, marihønser og svirrefluer. Mange nyttige insekter pollinerer planter og spiser skadedyr, og et hotell plassert solrikt og lett skrått beskytter mot regn og fukt, som ellers kan gi mugg og drepe insektene om vinteren.',
    safety_note: 'Voksen håndterer verktøy. Ikke stikk hånden inn i hotellet uten tilsyn — det kan være vepser inni.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999915',
    slug: 'isen-som-flyter',
    title: 'Is som flyter (og kan fanges med snor)',
    summary: 'Frys en kopp vann over natten — og opplev at isen flyter og kan løftes med salt snor.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Plastkopp eller liten beholder', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 2 dl', pantry_staple: false },
      { item: 'Snor eller garn', amount: 'ca. 20 cm', pantry_staple: false },
      { item: 'Salt', amount: 'noen ss', pantry_staple: false },
      { item: 'Bolle', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Kveldsen før: fyll koppen med vann og legg snoren på overflaten, slik at enden stikker opp. Still den flatt i fryseren.',
        kid_prompt: 'Hva tror du skjer med vann når det fryser?',
      },
      {
        step: 2,
        text: 'Neste dag: var koppen i varmt vann i noen sekunder og få isblokken ut i bollen.',
        kid_prompt: 'Er isen tung eller lett?',
      },
      {
        step: 3,
        text: 'Hell litt vann i bollen og se hvor isen legger seg — nede eller oppe?',
        kid_prompt: 'Ble du overrasket over at isen flyter?',
      },
      {
        step: 4,
        text: 'Legg snoren på isen, strø litt salt og vent 30 sekunder. Prøv så å løfte isen med snoren!',
        kid_prompt: 'Hvorfor blir snoren sittende fast i isen når du strør salt?',
      },
    ],
    science_simple:
      'Is er lettere enn vann, derfor flyter den på toppen — slik flyter isbjørner og isfjell. Salt smelter isen, og så fryser den igjen og griper tak i snoren.',
    science_advanced:
      'Vann er unikt: det utvides med ca. 9 % når det fryser, fordi hydrogenbindingene danner en stiv, sekskantet struktur i is. Da blir tettheten lavere (ca. 0,92 g/cm³) enn for vann (1,00 g/cm³), så isen får oppdrift i vann (Arkimedes’ prinsipp). Salt senker frysepunktet: saltet smelter overflaten av isen, og etter hvert som saltet fortyttes, fryser vannet på nytt rundt snoren og binder den til isen.',
    safety_note: 'Bruk voksen til fryseren og varmt vann. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999916',
    slug: 'usynlig-blekk',
    title: 'Usynlig blekk (sitronhemmeligheter)',
    summary: 'Skriv med sitronvæske — og få beskjeden din til å dukke opp når du varmer den.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Sitron', amount: '1 stk', pantry_staple: false },
      { item: 'Q-tips eller tannpirker', amount: '1 stk', pantry_staple: false },
      { item: 'Hvitt ark', amount: '1 stk', pantry_staple: false },
      { item: 'Bakeplate eller panne (voksen)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Klem sitronen og rør saften litt med vann i en bolle.',
        kid_prompt: 'Hvorfor tror du saften kan brukes som blekk?',
      },
      {
        step: 2,
        text: 'Dyp Q-tipsen i saften og skriv en beskjed på det hvite arket. Se hva du kan se.',
        kid_prompt: 'Kan du se beskjeden din? Hvorfor er den usynlig?',
      },
      {
        step: 3,
        text: 'Vent til arket er tørt. Voksen varmer det forsiktig på bakeplate eller panne.',
        kid_prompt: 'Hva tror du som skjer når varmen møter saften?',
      },
      {
        step: 4,
        text: 'Beskjeden blir brun og lesbar! Sammenlign med beskjeder skrevet med blyant.',
        kid_prompt: 'Hvorfor ble teksten brun?',
      },
    ],
    science_simple:
      'Sitronsaft inneholder stoffer som blir brune når de varmes opp — men bare når du varmer dem. Før er de usynlige.',
    science_advanced:
      'Sitronsaft er rik på organiske syrer (for eksempel askorbinsyre) og sukkerstoffer. Ved oksidasjon i luft, og særlig ved oppvarming, brytes molekylene opp og danner brune forbindelser (karamellisering og oksidasjon). Stoffene er usynlige ved romtemperatur, men varmen øker reaksjonsfarten, så teksten «blir blekk».',
    safety_note: 'Bruk kun voksen til varmingen. Hold avstand fra ovn og panne.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999917',
    slug: 'slim-med-lim',
    title: 'Egen slime fra skolelim',
    summary: 'Lim, natron og linsevæske — og du har laget den klassiske slime-en som kan strekkes og kneades.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Skolelim (hvit lim)', amount: '1 dl', pantry_staple: false },
      { item: 'Natron', amount: '1/2 ts', pantry_staple: true, staple_key: 'natron' },
      { item: 'Linsevæske (med borsyre)', amount: 'ca. 1 ts', pantry_staple: false },
      { item: 'Bolle og teskje', amount: '1 sett', pantry_staple: false },
      { item: 'Konditorfarge (valgfritt)', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell limmet i bollen og rør inn natronen (og farge hvis du vil).',
        kid_prompt: 'Hva tror du som skjer når vi blander lim med noe annet?',
      },
      {
        step: 2,
        text: 'Tilsett linsevæske litt og litt — bare noen dråper om gangen — og rør raskt.',
        kid_prompt: 'Når blir limmet tykt nok til å bli slime?',
      },
      {
        step: 3,
        text: 'Knå slime-en med hendene til den er fin og elastisk.',
        kid_prompt: 'Kjenner du forskjell på slime og lim?',
      },
      {
        step: 4,
        text: 'La slime-en «hvile» i en lukket eske i noen timer og test den igjen.',
        kid_prompt: 'Hva tror du skjer med slime-en etter å ha hvilet?',
      },
    ],
    science_simple:
      'Limmet består av lange kjeder av stoffer. Linsevæsken får kjedene til å krysse hverandre, og limet blir til en elastisk slime.',
    science_advanced:
      'Hvitt lim er polyvinylalkohol (PVA) løst i vann — lange molekylkjeder som glir fritt. Borsyre fra linsevæsken danner tverrbindinger (kryssbindinger) mellom kjedene. Resultatet er en polymernetverk: stoffet er ikke lenger en væske, men en viskoelastisk gelé som kan strekkes, men ikke renne. Jo mer linsevæske, jo flere tverrbindinger og jo fastere blir slime-en.',
    safety_note: 'Linsevæske med borsyre skal ikke spises eller komme i øynene. Vask hender etterpå. Slime skal ikke kastes ut i vasken.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T09:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999918',
    slug: 'fargede-blomster',
    title: 'Blomster som endrer farge',
    summary: 'Hvide blomster i farget vann — og se plantene endre farge.',
    age_min: 4,
    age_max: 8,
    prep_time_mins: 10,
    active_time_mins: 60,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Hvide blomster (for eksempel nellik eller aster)', amount: '3–5 stk', pantry_staple: false },
      { item: 'Glass', amount: '3 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 2 dl per glass', pantry_staple: false },
      { item: 'Konditorfarge (ulike farger)', amount: 'noen dråper per glass', pantry_staple: true, staple_key: 'konditorfarge' },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll glassene med vann og drypp litt konditorfarge i hvert glass — gjerne ulik farge.',
        kid_prompt: 'Hvilken farge tror du blomsten får?',
      },
      {
        step: 2,
        text: 'Del stilkene i enden (voksen kan hjelpe) og legg blomstene i glassene.',
        kid_prompt: 'Hvordan drikker planter?',
      },
      {
        step: 3,
        text: 'Sett glassene i et lyst sted og vent noen timer — eller natten over.',
        kid_prompt: 'Hva tror du som kommer til å skje?',
      },
      {
        step: 4,
        text: 'Se på kronbladenes kanter og på tvers av stilkene når du skjærer dem — fargen har vandret!',
        kid_prompt: 'Hvorfor ble ikke hele blomsten farget?',
      },
    ],
    science_simple:
      'Planter har bittesmå «rør» i stilkene som suger vann opp til bladene. Fargevannet følger med, derfor farges kronbladenes kanter.',
    science_advanced:
      'Vann transporteres i plantens xylemvev — rørformede celler med tykke cellulosevegger. Transpirasjon (fordamping fra bladene) skaper suget som trekker vannsøyler oppover, og kapillærkrefter i de små rørene jobber sammen med den. Fargestoffet følger vannstrømmen og farger vevet rundt ledningene — derfor blir det tydeligst på kronbladene, der vannet til slutt samles.',
    safety_note: 'Ikke drikk vannet fra glassene. Noen planter kan irritere huden — vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999919',
    slug: 'gurkemeie-fargeskift',
    title: 'Gurkemeie som fargevarslingsmaskin',
    summary: 'Gul gurkemeievæske blir rødlig når den møter natron — og gul igjen når eddik kommer.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Gurkemeie (malt eller fersk)', amount: '1 ts', pantry_staple: false },
      { item: 'Varmt vann (voksen)', amount: 'ca. 2 dl', pantry_staple: false },
      { item: 'Gjennomsiktige glass', amount: '3 stk', pantry_staple: false },
      { item: 'Natron', amount: '1 ts', pantry_staple: true, staple_key: 'natron' },
      { item: 'Klar eddik 7 %', amount: 'ca. 1 dl', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Sil', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Voksen heller varmt vann over gurkemeien og lar det stå seg i noen minutter.',
        kid_prompt: 'Hvilken farge har gurkemeie-vannet?',
      },
      {
        step: 2,
        text: 'Sil væsken over i glassene — du har en gul «detektor».',
        kid_prompt: 'Hva tror du kan skje med den gule væsken?',
      },
      {
        step: 3,
        text: 'Rør natron ut i ett glass og se fargen snur til oransje eller rød.',
        kid_prompt: 'Hvilken farge ble den? Kan du gjette hva som styrer fargen?',
      },
      {
        step: 4,
        text: 'Hell eddik i et tredje glass og se fargen bli gul igjen.',
        kid_prompt: 'Hvorfor snur fargen tilbake?',
      },
    ],
    science_simple:
      'Gurkemeie har et stoff som endrer farge i basisk væske. Natron er basisk — det gjør gurkemeien rød. Eddik er sur — den gjør den gul igjen.',
    science_advanced:
      'Gurkemeie inneholder curcuminoider, fargestoffer som er gule i surt og nøytralt miljø, men rødlige i basisk miljø. Curcuminoidene danner fenolater i basiske løsninger, noe som endrer elektronstrukturen og dermed absorpsjon og reflektans av lys. Derfor kan gurkemeie fungere som naturlig pH-indikator.',
    safety_note: 'Varmt vann kun med voksen. Gurkemeie flekker klær og bord — bruk forkle og tørk av med en gang.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999920',
    slug: 'lava-lampe',
    title: 'Egen lava-lampe',
    summary: 'Olje, vann og en brusetablett — og du har laget en magisk lava-lampe som bobler.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Gjennomsiktig plastflaske eller glass', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Matolje (eller speisolje)', amount: 'ca. 2 dl', pantry_staple: false },
      { item: 'Konditorfarge', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Effervescent-tablett (for eksempel en vitamin C-brusetablett)', amount: '1/2 stk', pantry_staple: false },
      { item: 'Lommelykt under (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll flasken ca. en fjerdedel med vann og fyll resten med olje.',
        kid_prompt: 'Hvorfor tror du oljen legger seg oppå vannet?',
      },
      {
        step: 2,
        text: 'Drypp i noen dråper konditorfarge og se fargen synke ned gjennom oljen.',
        kid_prompt: 'Hva skjer med fargedråpene?',
      },
      {
        step: 3,
        text: 'Bryt effervescent-tabletten i små biter og kast den i flasken.',
        kid_prompt: 'Hva tror du som skjer når tableten treffer vannet?',
      },
      {
        step: 4,
        text: 'Se «lavaboblene» boble opp og ned. Fortsett med mer tablett for ekstra-show.',
        kid_prompt: 'Hvorfor synker fargeboblene igjen?',
      },
    ],
    science_simple:
      'Olje og vann blander seg ikke, og oljen flyter på vannet. Tablettene lager gassbobler som løfter farget vann opp — og så synker det igjen.',
    science_advanced:
      'Vann og olje er immiscible: vannmolekyler er polare og danner hydrogenbindinger, mens oljemolekyler er upolare. Konditorfarge er vannbasert, og derfor synker den gjennom oljen. Effervescent-tabletten inneholder natron og en syre (for eksempel sitronsyre) som ved kontakt med vann gir CO₂. Gassboblene fester seg til vanndråpene og reduserer deres tetthet til under oljens, så «lavaen» løftes. Når gassen slipper, synker vannet igjen.',
    safety_note: 'Lava-væsken skal ikke drikkes. Lukk ikke flasken tett — gass kan bygge opp trykk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999921',
    slug: 'vaesker-i-lag',
    title: 'Væsker i lag: regnbue i glasset',
    summary: 'Honning, vann, olje og farget vann i samme glass — hver væske legger seg i sitt lag.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Gjennomsiktig glass', amount: '1 stk', pantry_staple: false },
      { item: 'Honning', amount: 'ca. 3 ss', pantry_staple: false },
      { item: 'Konditorfarge', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Matolje', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Teskje', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell honning i glasset som det første laget.',
        kid_prompt: 'Hva tror du som skjer om du heller vann oppå honning?',
      },
      {
        step: 2,
        text: 'Bland vann med litt konditorfarge og hell det sakte oppå honningen med teskje.',
        kid_prompt: 'Blander farget vann seg med honningen?',
      },
      {
        step: 3,
        text: 'Hell matolje forsiktig på toppen til slutt.',
        kid_prompt: 'Hvorfor legger oljen seg øverst?',
      },
      {
        step: 4,
        text: 'Tilsett mer farget vann med en pipette og se dråpene synke ned gjennom oljen.',
        kid_prompt: 'Hva skjer med vannet som kommer sist?',
      },
    ],
    science_simple:
      'Hver væske har sin egen tetthet. Den tyngste legger seg nederst, den letteste øverst — og de som ikke blander seg, holdes adskilt.',
    science_advanced:
      'Tetthet (masse per volum) avgjør rekkefølgen: honning (ca. 1,4 g/cm³) synker til bunns, vann (1,0 g/cm³) midt på, olje (ca. 0,9 g/cm³) øverst. Polare vannmolekyler og upolare oljemolekyler blander seg ikke (immiscible). Farget vann som dryppes gjennom oljen, synker ned til vannsøylen, der det blander seg — en visuell demonstrasjon av tetthetsstrømning.',
    safety_note: 'Ikke drikk innholdet. Væske i øynene: skyll straks med rent vann.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999922',
    slug: 'gigant-bobleballonger',
    title: 'Gigantiske bobleballonger',
    summary: 'Lag din egen boblevæske og blås bobler i gigantiske størrelser.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Zalo (oppvaskmiddel)', amount: '1 dl', pantry_staple: true, staple_key: 'zalo' },
      { item: 'Vann', amount: '4 dl', pantry_staple: false },
      { item: 'Sukker eller maizena', amount: '1 ss', pantry_staple: true, staple_key: 'maizena' },
      { item: 'Tre-staver eller wire (bøyd i en løkke)', amount: '2 stk', pantry_staple: false },
      { item: 'Bolle', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Bland vann, Zalo og sukker (eller maizena) forsiktig i bollen — ikke rør for hardt.',
        kid_prompt: 'Hvorfor skal vi ikke røre for hardt?',
      },
      {
        step: 2,
        text: 'La blandingen hvile i 30 minutter eller natten over.',
        kid_prompt: 'Hva tror du som skjer når blandingen får hvile?',
      },
      {
        step: 3,
        text: 'Dipp boblestaven i blandingen og blås langsomt — se boblen vokse!',
        kid_prompt: 'Hvorfor ble boblen så stor?',
      },
      {
        step: 4,
        text: 'Prøv to staver i hver hånd og lag en gigantisk boble mellom stavene.',
        kid_prompt: 'Hva skjer når boblen blir for stor?',
      },
    ],
    science_simple:
      'Vann har en tynn hud som sprekker lett. Zalo og sukker gjør huden sterkere og seigere, derfor kan boblene bli så store uten å sprekke.',
    science_advanced:
      'En boble er en tynn vannfilm holdt sammen av overflatespenning. Rene vannfilmer er for svake — de spraker fort. Overflateaktive stoffer (Zalo) senker overflatespenningen, og sukker/maizena gir viskositet som gjør at vannet fordamper saktere. Resultatet er en seig, stabil film som kan utvides til enorm diameter før tyngdekraften og fordamping gjør den ustabil.',
    safety_note: 'Ikke drikk boblevæsken. Unngå at væske kommer i øynene — skyll med vann hvis det skjer.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999923',
    slug: 'sukrystaller-pa-snor',
    title: 'Sukrystaller på snor',
    summary: 'Lag mettet sukkeroppløsning av sukker og vann — og få krystaller som vokser på snoren i løpet av et par døgn.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Sukker', amount: 'ca. 2 dl', pantry_staple: false },
      { item: 'Vann', amount: '1 dl', pantry_staple: false },
      { item: 'Gjennomsiktig glass', amount: '1 stk', pantry_staple: false },
      { item: 'Snor eller tannpirker', amount: '1 stk', pantry_staple: false },
      { item: 'Trestykke (for å henge snoren)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Voksen varmer vannet og tilsetter sukker om gangen til ikke mer løser seg.',
        kid_prompt: 'Hva skjer når sukkeret ikke lenger vil løse seg?',
      },
      {
        step: 2,
        text: 'Bind snoren på trestykket og heng den i glasset — snoren skal ikke røre bunnen.',
        kid_prompt: 'Hvorfor må snoren ikke røre glassbunnen?',
      },
      {
        step: 3,
        text: 'La glasset stå i fred i et døgn eller to. Se etter krystaller på snoren.',
        kid_prompt: 'Hvorfor vokser krystallene på snoren?',
      },
      {
        step: 4,
        text: 'Ta forsiktig fram krystallene og sammenlign med saltkrystaller.',
        kid_prompt: 'Hvilken krystall er størst? Hvorfor tror du sukkerkrystallene er større?',
      },
    ],
    science_simple:
      'Når den mettede sukkerløsningen avkjøles, vil sukkeret ikke være igjen i vannet. Det bygger seg opp på snoren som krystaller, lag for lag.',
    science_advanced:
      'Ved oppvarming løser seg mer sukker i vannet enn ved romtemperatur — en mettet løsning. Når løsningen avkjøles, blir den overmettet: sukkeret kan ikke forbli løst og krystalliserer i stedet. Snoren gir krystallene overflater å bygge på (kjerner). Sukrosekrystaller vokser i regulære geometriske former fordi molekylene pakker seg i et fast krystallgitter.',
    safety_note: 'Varmt vann og sukker er varmt — kun voksen håndterer varmen. Sukrystallene skal ikke spises etter eksperimentet (glasset kan være tilsølt).',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999924',
    slug: 'iscreme-i-posse',
    title: 'Iskrem i pose (salt og is)',
    summary: 'Rist melk og fløte i en pose inne i is — og få iskrem på fem minutter.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Helmelk eller lettmelk', amount: '1 dl', pantry_staple: true, staple_key: 'melk' },
      { item: 'Fløte', amount: '1 dl', pantry_staple: false },
      { item: 'Sukker', amount: '1 ts', pantry_staple: false },
      { item: 'Liten pose (helst ziplås)', amount: '1 stk', pantry_staple: false },
      { item: 'Stor pose', amount: '1 stk', pantry_staple: false },
      { item: 'Isbiter', amount: 'ca. 4 dl', pantry_staple: false },
      { item: 'Salt', amount: 'ca. 1 dl', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell melk, fløte og sukker i den lille posen og press luften ut — lukk den godt.',
        kid_prompt: 'Hvorfor må posen være helt lukket?',
      },
      {
        step: 2,
        text: 'Legg den lille posen inni den store posen sammen med isbiter og salt.',
        kid_prompt: 'Hvorfor tror du saltet er med?',
      },
      {
        step: 3,
        text: 'Rist og elt posene i 5–10 minutter — hold hanskene på hvis det blir for kaldt.',
        kid_prompt: 'Hva skjer med flyten i posen?',
      },
      {
        step: 4,
        text: 'Ta fram iskremen, tørk av posen og nyte — eller frost den for senere.',
        kid_prompt: 'Hvorfor ble iskremen fast?',
      },
    ],
    science_simple:
      'Isen alene er ikke nok til å få flytende til å fryse. Saltet tvinger isen til å smelte — og det suger varmen ut av melken, som blir til iskrem.',
    science_advanced:
      'Når salt strøs på is, synker frysepunktet: isen smelter selv om temperaturen er under 0 °C. Smelteprosessen krever energi (smeltevarme), og varmen tas fra omgivelsene — altså melkblandingen i den lille posen. Dermed kan melken bli til is selv om badet bare er ca. −5 °C. Salt-vann-blandingen har dessuten lavere varmekapasitet, så temperaturen synker raskere.',
    safety_note: 'Vask hender etterpå. Bruk ikke for mye salt — det kan smake. Iskremen skal spises med en gang eller oppbevares i fryseren.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999925',
    slug: 'ballongrakett',
    title: 'Ballongrakett på snor',
    summary: 'En ballong på en snor blir til rakett — trykket bak driver den avgårde.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Ballong', amount: '1 stk', pantry_staple: false },
      { item: 'Snor eller garn (2–3 m)', amount: '1 stk', pantry_staple: false },
      { item: 'Strohalm (eller et tynt rør)', amount: '2 stk', pantry_staple: false },
      { item: 'Teip', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Kled snoren gjennom strohalmene og stram snoren mellom to stoler eller dører.',
        kid_prompt: 'Hva tror du som skjer når luften slipper ut?',
      },
      {
        step: 2,
        text: 'Blås opp ballongen (ikke for stor) og klem halsen igjen.',
        kid_prompt: 'Hvorfor må du klemme halsen?',
      },
      {
        step: 3,
        text: 'Tra ballongen på strohalmene og teip den lett fast.',
        kid_prompt: 'Hva tror du som skjer når du slipper halsen?',
      },
      {
        step: 4,
        text: 'Slipp halsen — rakett! Test ulike former på halene og se forskjell.',
        kid_prompt: 'Hva driver ballongen fremover?',
      },
    ],
    science_simple:
      'Luften inne i ballongen presses ut bakover, og da skyves ballongen fremover — akkurat som en rakett. Newtons tredje lov!',
    science_advanced:
      'Når ballongen slippes, utvides gassen inni på grunn av trykket inne i ballongen. Luften strømmer ut med høy hastighet bakover, og iht. Newtons tredje lov (aksjons-reaksjonsprinsippet) virker en like stor og motsatt rettet kraft på ballongen: krefter er lik massen til den utstrømmende gassen ganget med hastighetsendringen. Jo mindre masse ballongen har, jo sterkere akselerasjon.',
    safety_note: 'Sky ikke ballongen mot ansiktet. Pass på at snoren er spent nok — ellers faller raketten.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999926',
    slug: 'papirfly-konkurranse',
    title: 'Papirfly-konkurranse',
    summary: 'Bygg tre ulike papirfly og se hva som seiler lengst — og hvorfor.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 20,
    mess_level: 'lite',
    supervision: 'selvstendig',
    category: 'fysikk',
    materials: [
      { item: 'Ark papir', amount: '3 stk', pantry_staple: false },
      { item: 'Maskeringsteip (valgfritt)', amount: 'litt', pantry_staple: false },
      { item: 'Målebånd eller meterstokk', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Lag tre ulike papirfly: ett spisst, ett bredt og ett med vinger som kan bøyes opp.',
        kid_prompt: 'Hvilket fly tror du som seiler lengst?',
      },
      {
        step: 2,
        text: 'Test hvert fly tre ganger og mål hvor langt det seiler.',
        kid_prompt: 'Hvilket fly kom lengst hver gang?',
      },
      {
        step: 3,
        text: 'Endre vingene på vinneren: brett vingene litt opp og test igjen.',
        kid_prompt: 'Hva skjer når du bøyer vingene?',
      },
      {
        step: 4,
        text: 'Diskuter: Hva betyr form for flyveevne? Kan du lage et fly som slår vinneren?',
        kid_prompt: 'Hvilken form tror du seiler best, og hvorfor?',
      },
    ],
    science_simple:
      'Luften former seg rundt vingene. Spisse og jevne vinger skjærer seg bedre gjennom luften, og tyngdepunktet må sitte rett for å fly rett.',
    science_advanced:
      'Når flyet beveger seg, må luften deles: over vingene går luftstrømmen raskere (lavere trykk), under vingen saktere (høyere trykk). Trykkforskjellen skaper løft. Spisse, strømlinjeformede vinger reduserer luftmotstanden (drag), og tyngdepunktet plasseres foran sentrum av trykket slik at momentet blir stabilt. Små vinkelfeil i vingene gir sidekrefter som får flyet til å svaie.',
    safety_note: 'Sky ikke flyene mot ansikt eller øyne.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999927',
    slug: 'fallskjerm',
    title: 'Fallskjerm fra eske ogposer',
    summary: 'En pose som fallskjerm — og et leketøy som lander sakte. Hvorfor bremser luften?',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Pose (lettest mulig, for eks. plastpose)', amount: '1 stk', pantry_staple: false },
      { item: 'Snor', amount: '4 like lange stykker', pantry_staple: false },
      { item: 'Liten leketøy (for eks. legokloss)', amount: '1 stk', pantry_staple: false },
      { item: 'Teip', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fest snorene i hjørnene av posen og knapp dem til leketøyet.',
        kid_prompt: 'Hva tror du som skjer når posen er stor?',
      },
      {
        step: 2,
        text: 'La leketøyet falle uten pose — hvor fort lander det?',
        kid_prompt: 'Hvor lang tid tok det?',
      },
      {
        step: 3,
        text: 'La leketøyet falle med fallskjermen — sammenlign.',
        kid_prompt: 'Hvorfor lander det sakte?',
      },
      {
        step: 4,
        text: 'Test en stor pose mot en liten pose. Hva betyr posens størrelse?',
        kid_prompt: 'Hvilken pose var best? Hvorfor tror du det?',
      },
    ],
    science_simple:
      'Når posen er stor, må luften presses ut under den. Luften bremser fallet — derfor lander fallskjermen sakte.',
    science_advanced:
      'Når gjenstanden faller, må den dytte luft vekk. Den store posen samler mye luft under seg, og luftens motstand (drag) øker med tverrsnittet og hastigheten i kvadrat. Farten øker til luftmotstanden blir like stor som tyngdekraften — da er farten konstant (terminalhastighet). En større pose gir større motstand og lavere terminalhastighet, altså et saktere fall.',
    safety_note: 'Ikke kast fallskjermen fra høyden — kun fra en stol eller benk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999928',
    slug: 'spaghettitorn',
    title: 'Spaghettitornet',
    summary: 'Høyt tårn av usynt spaghettimi og marshmallows — hvilken form bærer mest?',
    age_min: 4,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Usynt spaghettimi', amount: 'ca. 1 pakke', pantry_staple: false },
      { item: 'Marshmallows eller druer', amount: 'en pose', pantry_staple: false },
      { item: 'Målebånd', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Byg et tårn av spaghettimi og marshmallows — marshmallowne er limet.',
        kid_prompt: 'Hvilken form tror du som bærer mest?',
      },
      {
        step: 2,
        text: 'Mål hvor høyt tårnet blir før det velter.',
        kid_prompt: 'Hvor høyt ble tårnet? Hvorfor veltet det?',
      },
      {
        step: 3,
        text: 'Bygg et nytt tårn med bred bunn og spiss topp.',
        kid_prompt: 'Ble det stående høyere?',
      },
      {
        step: 4,
        text: 'Diskuter tyngdepunkt: hvor må tyngden være for at tårnet skal stå støtt?',
        kid_prompt: 'Hvorfor er bred bunn best?',
      },
    ],
    science_simple:
      'Et tårn med bred bunn og tyngde lavt nede står støtt. Når tyngdepunktet kommer utenfor bunnen, velter tårnet.',
    science_advanced:
      'Stabilitet avgjøres av tyngdepunktets (sentroidens) høyde og avstanden til støtteflatens kant. Et tårn velter når tyngdepunktet ikke lenger ligger over støtteflaten. Bred bunn senker tyngdepunktet og øker støtteflaten, så tårnet tåler mer i sidevind. Spaghettistråene tåler trykk langs aksen, men bøyer seg lett på tvers — derfor er rene vertikale stolper best.',
    safety_note: 'Usynt spaghettimi kan knekke — ikke bruk tenner. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999929',
    slug: 'papirbro',
    title: 'Papirbroen som kan bære',
    summary: 'Én ark papir mellom to bøker — hvor mye kan broen bære før den kollapser?',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Ark papir', amount: '2 stk', pantry_staple: false },
      { item: 'To bøker eller stoler', amount: '2 stk', pantry_staple: false },
      { item: 'Små vekter (for eks. mynter eller steiner)', amount: 'noen stk', pantry_staple: false },
      { item: 'Saks', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg et ark papir flat over gapet mellom bøkene — en enkel bro.',
        kid_prompt: 'Hvor mye tror du broen kan bære?',
      },
      {
        step: 2,
        text: 'Plasser små vekter forsiktig på midten av broen, og se når den gir.',
        kid_prompt: 'Hvor mye tålte broen før den ga?',
      },
      {
        step: 3,
        text: 'Brett papiret til en bølge- eller Z-form og legg det som bro igjen.',
        kid_prompt: 'Hva skjer med bæreevnen når papiret er bøyd?',
      },
      {
        step: 4,
        text: 'Test ruller, trakter og skarpe former. Hva er den beste broen?',
        kid_prompt: 'Hvorfor bærer den bøyde broen mer?',
      },
    ],
    science_simple:
      'Et flatt ark er svakt på tvers. Men når du bøyer papiret, blir formen selv en støtte — og broen kan bære mye mer.',
    science_advanced:
      'Et flatt ark har lite motstand mot bøyning: spenningen konsentreres i midten og arket bøyer lett. Når papiret brettes til en bølge eller sirkulær form, fordeles tyngden utover langs kurven, og stivheten øker dramatisk (svingingsmomentet øker med kvadratet av høyden på tverrsnittet). Bruer av stål og betong bruker samme prinsipp: form gir bæreevne.',
    safety_note: 'Vær forsiktig når broen kollapser — vektene kan falle ned.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T10:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999930',
    slug: 'kopp-telefon',
    title: 'Telefon av kopper og snor',
    summary: 'To kopper, en snor — og du kan høre vennene dine helt tvers over stua.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Papirkopper eller beger', amount: '2 stk', pantry_staple: false },
      { item: 'Snor eller garn (3–5 m)', amount: '1 stk', pantry_staple: false },
      { item: 'Tannpirker eller tennstift', amount: '2 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Lag et lite hull i bunnen av hver kopp med tannpirkeren.',
        kid_prompt: 'Hva tror du som skjer når du snør kopper sammen?',
      },
      {
        step: 2,
        text: 'Tre snoren gjennom hullene og knyt den til tannpirkerne slik at den ikke trekker ut.',
        kid_prompt: 'Hvorfor må snoren være stram?',
      },
      {
        step: 3,
        text: 'Gå så langt fra vennenen din at snoren er stram, og snakk inn i koppen.',
        kid_prompt: 'Kan du høre vennenen din? Hva skjer hvis snoren slakner?',
      },
      {
        step: 4,
        text: 'Test ulike snorer og materialer. Hvilken fører lyden best?',
        kid_prompt: 'Hvorfor tror du snoren fører lyden?',
      },
    ],
    science_simple:
      'Når du snakker, vibrerer lufta. Koppene fanger vibrasjonene og sender dem gjennom den stramme snoren — som en bølgeleder.',
    science_advanced:
      'Lydkrefter (lydbølger) er trykkbølger i luft. Når snoren er stram, fungerer den som en bølgeleder: vibrasjonene fra koppen overføres som mekaniske bølger gjennom snoren til den andre koppen, som igjen svinger lufta. Faste stoffer leder lyd raskere og bedre enn luft, fordi molekylene sitter tettere. En slakk snor demper bølgene fordi energien absorberes.',
    safety_note: 'Ikke BIND snoren rundt halsen eller fingrene.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999931',
    slug: 'kompass-i-vann',
    title: 'Kompass av nål og blad',
    summary: 'Magnetiser en nål, legg den på et blad i vann — og få den til å peke nord.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Syningål', amount: '1 stk', pantry_staple: false },
      { item: 'Magnete', amount: '1 stk', pantry_staple: false },
      { item: 'Liten bolle eller tallerken', amount: '1 stk', pantry_staple: false },
      { item: 'Blad av papir eller kork', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Magnetiser nålen: dra magneten i samme retning langs nålen 20–30 ganger.',
        kid_prompt: 'Hva tror du magneten gjør med nålen?',
      },
      {
        step: 2,
        text: 'Fyll bollen med vann og legg nålen på et lite blad eller korkbit.',
        kid_prompt: 'Hvorfor må nålen flyte?',
      },
      {
        step: 3,
        text: 'Sett bollen forsiktig et sted uten magneter eller jerngjenstander nær, og se etter hvert hvilken retning nålen legger seg i.',
        kid_prompt: 'Hvilken retning peker nålen?',
      },
      {
        step: 4,
        text: 'Sammenlign med et ekte kompass: Var nålen rett?',
        kid_prompt: 'Hvorfor peker kompasset mot nord?',
      },
    ],
    science_simple:
      'Jorden er som en enorm magnet. Når en magnetisert nål får flyte fritt, legger den seg inn langs Jordens magnetfelt — og peker omtrent mot nord.',
    science_advanced:
      'Jordens magnetfelt oppstår av bevegelsen i den ytre, flytende jernkjernen (dynamosammenheng). En magnetisert nål er en liten magnet med eget nord- og sørpole. Når nålen får flyte nesten fritt, virker det svake momentet fra Jordens felt (ca. 25–65 µT) og vrir den inn langs feltets retning. Lav friksjon (vann og oppdrift) er nødvendig, for tyngdekraften og friksjon ellers overvinner det svake momentet.',
    safety_note: 'Håndter nålen varsomt — den er skarp. Voksen holder i nålen når den føres ut av vannet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999932',
    slug: 'magnet-jakt',
    title: 'Magnetjakt: hva kleber?',
    summary: 'Ta med magneten rundt i huset — hva kleber, og hva gjør ikke det?',
    age_min: 2,
    age_max: 6,
    prep_time_mins: 2,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Magnete', amount: '1 stk', pantry_staple: false },
      { item: 'Små gjenstander i huset (skje, gaffel, mynt, papir, tre, plast)', amount: '6–8 stk', pantry_staple: false },
      { item: 'Papir og penn', amount: '1 sett', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg gjenstandene på rekke og gjett hvilken som kleber.',
        kid_prompt: 'Hvilken gjenstand tror du kleber best?',
      },
      {
        step: 2,
        text: 'Test magneten på hver gjenstand og sett dem i to hauger: kleber / kleber ikke.',
        kid_prompt: 'Hva har gjenstandene som kleber til felles?',
      },
      {
        step: 3,
        text: 'Tegn et magnetkart: tegn av gjenstandene som kleber.',
        kid_prompt: 'Hvorfor tror du bare metall kleber?',
      },
      {
        step: 4,
        text: 'Test magneten gjennom papir, bordplaten og hånden — kleber den like sterkt?',
        kid_prompt: 'Kan magneten «snike» seg gjennom ting?',
      },
    ],
    science_simple:
      'Magnetens kraft virker bare på visse metaller, for eks. jern og nikkel. Andre materialer kleber ikke — og kraften kan gå gjennom papir og bordplater.',
    science_advanced:
      'Magnetfeltet virker på materialer med uparede elektroner i atomene — jern, nikkel og kobolt kalles ferromagnetiske. I disse materialene kan magnetiske domener rettes inn av et ytre felt, og stoffet blir selv en magnet. Kraften avtar raskt med avstanden (ca. 1/r³ for en dipol), men den kan gå gjennom ikke-magnetiske materialer som papir og tre, som derfor ikke blokkerer feltet.',
    safety_note: 'Hold magneten unna elektronikk (skjermer, kort) og unna små barn som kan svelge den.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999933',
    slug: 'vindmolle',
    title: 'Vindmolle av papir',
    summary: 'En papirmolle som snurrer i all slags vær — og forteller deg hva vinden heter.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Kvadratisk papir (for eks. 15×15 cm)', amount: '1 stk', pantry_staple: false },
      { item: 'Trekvist eller pinne', amount: '1 stk', pantry_staple: false },
      { item: 'Tegnepinne eller tannpirker', amount: '1 stk', pantry_staple: false },
      { item: 'Teip', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Klipp i papiret langs diagonalene, men ikke helt inn — la midten være hel.',
        kid_prompt: 'Hvorfor skal ikke papiret klippes helt gjennom?',
      },
      {
        step: 2,
        text: 'Brett hver fane inn mot midten og fest dem med teip eller en nål (voksen).',
        kid_prompt: 'Hvorfor skal alle fanene bøyes likeså?',
      },
      {
        step: 3,
        text: 'Fest pinnen gjennom midten og la molleen snurre fritt.',
        kid_prompt: 'Hvorfor snurrer molleen?',
      },
      {
        step: 4,
        text: 'Test i ulik vær: Hvor fort snurrer molleen? Bruk en vindskala fra 1–5.',
        kid_prompt: 'Kan du gjette vindens styrke fra hvor fort molleen snurrer?',
      },
    ],
    science_simple:
      'Vinden skyver på de bøyde fanene. Siden fanen ikke kan dytte luften like mye tilbake, oppstår en kraft som får molleen til å snurre.',
    science_advanced:
      'Når luften treffer den bøyde fanen, blir den delvis avbøyd: ifølge Newtons tredje lov gir avbøyningen en like stor reaksjonskraft på fanen. Kraften virker skrått, og bare komposanten i dreieretningen bidrar til momentet rundt pinnen. Jo sterkere vind, jo større kraft og høyere omdreiningshastighet — derfor kan en vindmolle brukes som enkel vindmåler.',
    safety_note: 'Voksen står for nål/teip. Ikke pek molleen mot ansiktet til noen.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999934',
    slug: 'kule-pa-rullebratt',
    title: 'Kula og rullebratten',
    summary: 'Rull kuler ned et skråplan — hvordan påvirker overflaten og høyden farten?',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Lenke eller lang planke (rullebratt)', amount: '1 stk', pantry_staple: false },
      { item: 'Kuler eller lekebiler', amount: '2–3 stk', pantry_staple: false },
      { item: 'Ulike materialer (teppe, papir, alufolie)', amount: '3 stk', pantry_staple: false },
      { item: 'Målebånd eller meterstokk', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Still rullebratten skrått mot en stol og mål høyden på den øverste enden.',
        kid_prompt: 'Hva tror du som skjer når du slipper kula?',
      },
      {
        step: 2,
        text: 'Rull kula ned den nakne rullebratten og mål hvor lang tid den bruker.',
        kid_prompt: 'Hvor rask var kula?',
      },
      {
        step: 3,
        text: 'Legg et teppe eller papir på rullebratten og rull igjen.',
        kid_prompt: 'Ble kula tregere? Hvorfor?',
      },
      {
        step: 4,
        text: 'Endre høyden på rullebratten: høyere helling — hva skjer?',
        kid_prompt: 'Hva skjer med farten når hellingen blir brattere?',
      },
    ],
    science_simple:
      'Tyngdekraften drar kula nedover. Brattere helling gir sterkere kraft langs planet, og ru underlag bremser opp.',
    science_advanced:
      'Komposanten av tyngdekraften langs skråplanet er g·sin(θ), altså øker med hellingen. Friksjonskraften mellom kule og underlag virker motsatt bevegelsesretningen; ru overflater har høyere koeffisient og bremser mer. Under fritt fall uten friksjon ville alle kropper falle likt, men på et skrått plan med ulik friksjon ser vi forskjell — en enkel demonstrasjon av Newtons andre lov (F = ma).',
    safety_note: 'Ikke kast kuler mot hverandre. Pass på at rullebratten ikke glir.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999935',
    slug: 'tyngdepunkt-fugl',
    title: 'Den som kan balansere seg på nebbet',
    summary: 'En fugl av tre som kan balansere på nebbet — hemmeligheten er tyngdepunktet.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Papir eller kartong', amount: '1 ark', pantry_staple: false },
      { item: 'Saks', amount: '1 stk', pantry_staple: false },
      { item: 'Trikkepinne eller tannpirker', amount: '1 stk', pantry_staple: false },
      { item: 'Små vekter (for eks. mynter eller clays)', amount: '2 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Tegn og klipp ut en enkel fugl med vinger og haler.',
        kid_prompt: 'Hvorfor tror du fuglen har lange vinger?',
      },
      {
        step: 2,
        text: 'Fest trikkepinne tvers gjennom fuglen, litt bak midten.',
        kid_prompt: 'Hvor tror du pinne bør sitte?',
      },
      {
        step: 3,
        text: 'Prøv å balansere pinnen på fingeren — hvor må tyngden være?',
        kid_prompt: 'Hvorfor faller fuglen fremover?',
      },
      {
        step: 4,
        text: 'Flytt vektene på vingene til fuglen balanserer. Skriv ned hvor vekta satt.',
        kid_prompt: 'Hva kalles punktet der all tyngden kan samles?',
      },
    ],
    science_simple:
      'Alle gjenstander har et punkt der tyngden kan virke — tyngdepunktet. Ligger det rett over fingeren, blir fuglen balansert.',
    science_advanced:
      'Tyngdepunktet (sentroiden) er det punktet der massen kan anses å være samlet. For å balansere, må tyngdepunktet ligge rett over støttepunktet, slik at tyngdekraften ikke skaper noe dreiemoment. Ved å plassere vektene lenger ut på vingene, øker treghetsmomentet og demper svingningene; fuglen blir stabil som en vippe. Mange fugler har tyngdepunkt foran vingen, noe som gir passiv stabilitet i flykten.',
    safety_note: 'Voksen står for saks og trikkepinne.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999936',
    slug: 'vannsyklus-i-posen',
    title: 'Vannsyklus i en pose',
    summary: 'Vann, en plastpose og sol — og du får se regn, damper og elver i miniatyr.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Gjennomsiktig plastpose (med lokk)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Grønne planter eller gress (valgfritt)', amount: 'litt', pantry_staple: false },
      { item: 'Teip', amount: 'litt', pantry_staple: false },
      { item: 'Solfylt rute', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell vann i posen og legg den flatt på en solrik rute.',
        kid_prompt: 'Har du noen gang lagt merke til at vann forsvinner fra en pøl?',
      },
      {
        step: 2,
        text: 'Teip posen kantene slik at den sitter mot glasset, og legg den lett skrå.',
        kid_prompt: 'Hvorfor legger vi posen skrå?',
      },
      {
        step: 3,
        text: 'Se på posen utover dagen: vann kan fordampe, danne skyer og bli til regn.',
        kid_prompt: 'Ser du vanndråper danne seg på innsiden?',
      },
      {
        step: 4,
        text: 'Sammenlign med virkeligheten: hav, skyer og regn — hele syklusen i én pose.',
        kid_prompt: 'Hvilken del av vannsyklusen så du først?',
      },
    ],
    science_simple:
      'Solen varmer vannet, det blir til damp som stiger opp. Dampen kjøles og blir til vanndråper — og til slutt regn inne i posen.',
    science_advanced:
      'Posen gjenskap en vannsyklus: fordamping (solens energi omdanner flytende vann til vanndamp), kondensasjon (dampen kjøles mot plasten og blir til vanndråper), presipitasjon (dråpene vokser, tynger og faller) og innstrømning (vannet renner tilbake mot «havet»). Dette er de samme fire prosessene som driver jordens hydrologiske kretslop.',
    safety_note: 'Hold posen utilgjengelig for små barn — plastposer kan være farlige.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999937',
    slug: 'dugg-pa-glasset',
    title: 'Dugg på glasset (vann kommer ingenstedsfra)',
    summary: 'Et kaldt glass i var luft — og plutselig regner det på utsiden. Hvor kom vannet fra?',
    age_min: 3,
    age_max: 7,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Gjennomsiktig glass', amount: '1 stk', pantry_staple: false },
      { item: 'Kaldt vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Isbiter', amount: 'noen stk', pantry_staple: false },
      { item: 'Tørkepapir', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll glasset med kaldt vann og litt isbiter.',
        kid_prompt: 'Hvorfor tror du vi setter is i vannet?',
      },
      {
        step: 2,
        text: 'Sett glasset på bordet og se på det etter hvert som det står.',
        kid_prompt: 'Hva skjer med utsiden av glasset?',
      },
      {
        step: 3,
        text: 'Tørk glasset med tørkepapir — kommer vannet tilbake?',
        kid_prompt: 'Hvorfor kom vannet tilbake?',
      },
      {
        step: 4,
        text: 'Sammenlign med dugg om formiddagen: lufta om kvelden inneholder alltid vann.',
        kid_prompt: 'Hvor tror du all denne fuktigheten kommer fra?',
      },
    ],
    science_simple:
      'Luften inneholder alltid vann som usynlig damp. Når luften møter det kalde glasset, kjøles den — og vannet setter seg som dugg.',
    science_advanced:
      'Luften kan inneholde ulik mengde vanndamp avhengig av temperaturen. Når luften kjøles av det kalde glasset og når duggpunktet — temperaturen der luften blir mettet — kondenserer vanndampen til flytende vann på glassets overflate. Dette er samme prosess som danner dugg om natten og skyer: luft som kjøles under duggpunktet, mister vann i flytende form.',
    safety_note: 'Våt glass kan bli glatt. Tørk opp vann på bordet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999938',
    slug: 'regnvannsmaler',
    title: 'Regnvannsmåler i et plastbeger',
    summary: 'Bygg din egen regnvannsmåler og registrer hvor mye regn som faller ukedag for ukedag.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Gjennomsiktig beholder (rettvegget)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 cm', pantry_staple: false },
      { item: 'Tusj eller penn', amount: '1 stk', pantry_staple: false },
      { item: 'Linjal', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell litt vann i beholderen (ca. 1 cm) for å få den til å ligge stille.',
        kid_prompt: 'Hvorfor heller vi vann i beholderen først?',
      },
      {
        step: 2,
        text: 'Sett beholderen på et flatt, åpent sted ute — unna takrender og trær.',
        kid_prompt: 'Hvor tror du regnet fanges opp best?',
      },
      {
        step: 3,
        text: 'Når det regner: mål vannstanden med linjalen og skriv ned datoen.',
        kid_prompt: 'Hvor mye regn falt i dag?',
      },
      {
        step: 4,
        text: 'Lag en graf: hvilken dag regnet mest? Sammenlign med været i avisen.',
        kid_prompt: 'Var det våteste eller tørreste i weekenden?',
      },
    ],
    science_simple:
      'Regn faller jevnt over flaten — en rettvegget beholder fanger opp nøyaktig hvor mye som kom ned. Ved å måle høyden på vannet, kan du regne ut millimeter regn.',
    science_advanced:
      'Nedbør måles i millimeter per kvadratmeter: 1 mm regn betyr 1 liter vann per kvadratmeter. En rettvegget beholder med konstant tverrsnitt gir en lineær sammenheng mellom vannvolum og vannhøyde, slik at høyden kan konverteres direkte til nedbørsmengde. Ulike former på beholderen ville gitt feil, fordi arealet endrer seg med høyden.',
    safety_note: 'Stil ikke måleren der den kan velte. Tøm og tørk beholderen etter bruk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999939',
    slug: 'lyn-og-torden',
    title: 'Hvor langt er lynet?',
    summary: 'Se lynet — tell sekunder til torden — og regn ut hvor langt unna lynet slo ned.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'lite',
    supervision: 'voksen_styrer',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Ur eller klokke med sekundviser', amount: '1 stk', pantry_staple: false },
      { item: 'Blyant og papir', amount: '1 sett', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Neste storm: hold øye med himmelen fra et trygt sted innendørs.',
        kid_prompt: 'Hvorfor er det farlig å være ute i tordenvær?'
      },
      {
        step: 2,
        text: 'Når du ser lyn, tell sekunder før du hører torden.',
        kid_prompt: 'Hvor lang tid var det mellom lyn og torden?',
      },
      {
        step: 3,
        text: 'Del antall sekunder på 3 — da har du omtrent hvor mange kilometer unna lynet var.',
        kid_prompt: 'Hvorfor deler vi på 3?',
      },
      {
        step: 4,
        text: 'Hvis tordenen kommer under 30 sekunder: gå innendørs — lynet er mindre enn 10 kilometer unna.',
        kid_prompt: 'Hvorfor skal vi gå inn når torden er nær?',
      },
    ],
    science_simple:
      'Lyset når øynene dine nesten med en gang — mens lyden bruker lang tid på seg. Forskjellen i tid forteller deg hvor langt unna lynet er.',
    science_advanced:
      'Lysets hastighet er ca. 300 000 km/s — så lyset nesten når frem på øyeblikket. Lydens hastighet er ca. 340 m/s, altså ca. 1 km per 3 sekunder. Ved å måle tidsdifferansen mellom lyn og torden, kan avstanden beregnes: avstand (km) ≈ tid (s) / 3. Tordenen er lydbølgen fra lynet, som varmer luften brått opp til over 20 000 °C og får den til å utvide seg som en sjokkbølge.',
    safety_note: 'Hold avstand fra vinduer under torden. Voksen avgjør når været er farlig.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999940',
    slug: 'manens-faser',
    title: 'Manens faser — månedlang observasjon',
    summary: 'Se på månen hvert kveld i en måned — og tegn fasene som endrer seg.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 60,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Notatbok eller kartong', amount: '1 stk', pantry_staple: false },
      { item: 'Blyant', amount: '1 stk', pantry_staple: false },
      { item: 'Lommelykt (for å gjenskape fasene)', amount: '1 stk', pantry_staple: false },
      { item: 'Kuler eller ballong (for å vise Jorden og Månen)', amount: '2 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Bestem dere et fast klokkeslett hver kveld — for eks. klokka 20.',
        kid_prompt: 'Hvorfor er det lurt å se på månen på samme tid?',
      },
      {
        step: 2,
        text: 'Tegn månens form i notatboken hver kveld i en måned.',
        kid_prompt: 'Hvilken form har månen i dag?',
      },
      {
        step: 3,
        text: 'Bruk lommelykt og kuler for å vise hvordan Jorden, Månen og Solen står i rommet.',
        kid_prompt: 'Hvorfor ser vi ulike deler av månen?',
      },
      {
        step: 4,
        text: 'Når måneden er omme: hvilken fase kom først? Hva heter det når Jorden kaster skygge på månen?',
        kid_prompt: 'Kan du gjette når fullmåne kommer?',
      },
    ],
    science_simple:
      'Månen har ingen lys av seg selv — den reflekterer sollys. Avhengig av hvor månen står i banen rundt Jorden, ser vi ulike deler av den opplyste halvkulen.',
    science_advanced:
      'Månen kretser rundt Jorden på ca. 27,3 dager (siderisk måned), mens perioden fra fullmåne til fullmåne (den synodiske) er ca. 29,5 dager fordi Jorden også beveger seg rundt Solen. Faseendringene skyldes geometrien: Solen lyser alltid halvparten av månen, og vi ser ulike deler av den opplyste halvkulen avhengig av vinkelen mellom Jorden, månen og Solen. Måneformørkelse oppstår når Solen, Jorden og månen står i en linje, slik at Jorden kaster skygge på månen.',
    safety_note: 'Se aldri månen gjennom solbriller eller linser uten filter. Aldri skim Solen.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999941',
    slug: 'lav-og-mose',
    title: 'Lav og mose — naturens steinkonger',
    summary: 'Samle lav og mose i hagen — og oppdag at de kan leve på stein og bart tre.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 30,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Papirpose eller eske', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Gå med lupen i hagen og se etter lav og mose på steiner, gjerder og trær.',
        kid_prompt: 'Hvor vokser lav og mose? Er de overalt?',
      },
      {
        step: 2,
        text: 'Ta forsiktige prøver (bare noen få) og legg dem i posen.',
        kid_prompt: 'Hvorfor tar vi bare få prøver?',
      },
      {
        step: 3,
        text: 'Se på dem med lupen: har de blader? Røtter? Eller er de flate og myke?',
        kid_prompt: 'Hva ligner mosen mest?',
      },
      {
        step: 4,
        text: 'Undersøk: vokser mosen bare på et bestemt sted, eller overalt? Er det mer mose på nordside?',
        kid_prompt: 'Hvorfor tror du mosen trives best et bestemt sted?',
      },
    ],
    science_simple:
      'Mose og lav er enkle vekster. De har ingen ekte røtter og suger vann rett opp gjennom «huden» — derfor vokser de på steiner og bart tre.',
    science_advanced:
      'Mose tilhører mosene (Bryophyta) — planter uten ledningsvev, som formerer seg med sporer og trenger fukt for befruktning. Lav er ikke en plante i det hele tatt, men en symbiose mellom en sopp og en alg: soppen gir struktur og vann, algen lager næring med fotosyntese. Begge trives på fuktige, skyggefulle steder og kan leve på næringsfattig substrat som stein, fordi de ikke trenger jord.',
    safety_note: 'Ikke smak på lav eller mose. Vask hender etter hagebesøk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T11:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999942',
    slug: 'soppage',
    title: 'Soppage — soppenes hemmelige liv',
    summary: 'Oppdag sopp i skogen eller hagen — og lær hvorfor sopp ikke er planter.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 30,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'biologi',
    materials: [
      { item: 'Kurv eller pose', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok og blyant', amount: '1 sett', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Gå i skogen eller hagen med voksen — se etter sopp på bakken, på trær og ved vedstapler.',
        kid_prompt: 'Hvor vokser sopp? Er det bare på jord?',
      },
      {
        step: 2,
        text: 'Ta bilder eller tegn soppen — ikke plukk den før du er sikker på hva det er.',
        kid_prompt: 'Hvorfor er det farlig å spise vill sopp?',
      },
      {
        step: 3,
        text: 'Snakk om: sopp er ikke planter — den kan ikke lage egen næring av sollys.',
        kid_prompt: 'Hvordan tror du sopp får næring?',
      },
      {
        step: 4,
        text: 'Lær om sopp som naturens gjenvinnere: den bryter ned døde planter og dyr.',
        kid_prompt: 'Hva ville skjedd uten sopp?',
      },
    ],
    science_simple:
      'Sopp er nedbrytere. Den stikker trådene sine (hyfene) inn i dødt materiale og suger næring — og gjør naturen ren.',
    science_advanced:
      'Sopperiket (Fungi) er ikke planter: de mangler klorofyll og kan ikke foreta fotosyntese. I stedet lever de som saprofyter eller parasitter ved å utskille enzymer som bryter ned organisk materiale udefra, og deretter ta opp næringen gjennom det tette nettverket av hyfer (mycel). Dette resirkulerer karbon og nitrogen tilbake til økosystemet — uten sopp ville død ved og løv stablet seg opp uten slutt.',
    safety_note: 'Voksen beslutter hva som plukkes. Aldri spis vill sopp — mange sopper er giftige. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999943',
    slug: 'fuglekikk',
    title: 'Fuglekikk — hva spiser fuglene?',
    summary: 'Legg ut fuglefrø og observer — hvilke fugler kommer, og hva liker de?',
    age_min: 4,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 30,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Fuglefôr eller peanøtter (usaltede)', amount: 'en neve', pantry_staple: false },
      { item: 'Brett eller plate', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
      { item: 'Kikkert (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg ut litt fuglefrø på et brett ute — gjerne nær busker, men ikke under dem.',
        kid_prompt: 'Hvor tror du fuglene liker å ete?',
      },
      {
        step: 2,
        text: 'Finn et rolig sted å sitte og observer — hvilke fugler kommer?',
        kid_prompt: 'Hvilken fugl kom først?',
      },
      {
        step: 3,
        text: 'Tegn eller skriv ned fuglene: farge, størrelse og hva de spiste.',
        kid_prompt: 'Liker alle fuglene samme mat?',
      },
      {
        step: 4,
        text: 'Gjenta flere dager — endrer fuglene atferd når de vet du ligger der?',
        kid_prompt: 'Blir fuglene mer eller mindre redde?',
      },
    ],
    science_simple:
      'Fugler har ulike nebb tilpasset kosten: finker har klovnformede nebb for å knuse frø, mens insektetende fugler har spisse nebb. Ved å bytte mat, kan du se hvem som kommer.',
    science_advanced:
      'Nebbmorfologi reflekterer diett: finker har klovnformede nebb for å knuse frø, meiser har spisse nebb for insekter, og ender har flatt nebb for å silte vann. Atferdsmessig er fugler redde for rørelser — ved rolig observasjon kan de venne seg til nærheten. Fôring bør skje jevnlig om høsten, siden fuglene må bygge opp fettreserver før trekket.',
    safety_note: 'Bruk usaltede peanøtter (salt er farlig for fugler). Vask hender etter uteforsøk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999944',
    slug: 'myreplassen',
    title: 'Myreplassen — bygget under jorden',
    summary: 'Finn et myredunge og observer — hva gjør myrene, og hvordan bor de?',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Syltetøysglass med hull i lokket (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Se etter en myiehaug i hagen — ikke tråkk på den.',
        kid_prompt: 'Hvor bor myrene? Ser du hull rundt haugen?',
      },
      {
        step: 2,
        text: 'Hold lupen over haugen og se på myrene: hva bærer de?',
        kid_prompt: 'Hva tror du myrene bærer — mat eller egg?',
      },
      {
        step: 3,
        text: 'Legg noen frø eller brødkrumer nær haugen — hva skjer om en time?',
        kid_prompt: 'Kom myrene når du la ut mat?',
      },
      {
        step: 4,
        text: 'Snakk om myiekolonien: dronningen, arbeiderne og hva de gjør hele døgnet.',
        kid_prompt: 'Hvem er sjefen i myrikolonien?',
      },
    ],
    science_simple:
      'Myrer lever i store samfunn med egne oppgaver. De kommuniserer med lukt (feromoner) og kan bære ting mange ganger større enn seg selv.',
    science_advanced:
      'Myrekolonier er eusosiale samfunn med oppdelte kaster: dronningen legger egg, arbeiderne samler mat og bygger, og hannene parer seg. Kommunikasjonen skjer kjemisk via feromoner — spor av luktveier som andre myrer følger. Myrene har også en «crop» — et mellomlager der de lagrer væske å gi til andre myrer — og de kan bære opptil 10–50 ganger kroppsvekten takket være det sterke ytre skjelettet.',
    safety_note: 'Ikke tråkk på eller ødelegg haugen. Unngå å bli bitt av maurer — vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999945',
    slug: 'is-og-sno',
    title: 'Is mot snø — hva smelter først?',
    summary: 'Ta med isbiter og snø hjem — og sammenlign hvor fort de smelter.',
    age_min: 3,
    age_max: 7,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Isbiter', amount: '3 stk', pantry_staple: false },
      { item: 'Snø (ren, fra bakken)', amount: '3 never', pantry_staple: false },
      { item: 'To tallerkener', amount: '2 stk', pantry_staple: false },
      { item: 'Ur eller klokke', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg isbiter på den ene tallerkenen og snø på den andre.',
        kid_prompt: 'Hva tror du som smelter først?',
      },
      {
        step: 2,
        text: 'Sett begge på et bord i stua og mål hvert 5. minutt.',
        kid_prompt: 'Hva skjer med isbiten? Og snøen?',
      },
      {
        step: 3,
        text: 'Sammenlign: hvilken ble væske først? Hvorfor tror du det?',
        kid_prompt: 'Hvorfor smelter isen raskere enn snøen?',
      },
      {
        step: 4,
        text: 'Test også: legg isbit i varmt vann — hva skjer?',
        kid_prompt: 'Hvorfor smelter isen ekstra fort i varmt vann?',
      },
    ],
    science_simple:
      'Is er frosset vann — varmt nok til at molekylene rister, men kald nok til at de holder sammen. Snø er luftig is, derfor smelter den tregere.',
    science_advanced:
      'Smeltepunktet for is er 0 °C. Isbiter har høy tetthet og stor kontaktflate mot bordet, så varmeoverføringen er rask. Snø er mesteparten luft (opptil 90 %), og luft er dårlig varmeleder — derfor isolerer snøen seg selv og smelter tregere. I varmt vann blir varmen overført raskere ved konveksjon, og isbiten smelter raskt. For øvrig: vann utvides når det fryser, derfor flyter is.',
    safety_note: 'Ikke spis snøen fra bakken — den kan være forurenset. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999946',
    slug: 'resonans-glas',
    title: 'Resonans: de syngende vin glassene',
    summary: 'Gni kanten på et vin glass — og få det til å synge. Legg til vann for å endre tonen.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Vin glass (eller andre glass)', amount: '3–4 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ulike mengder', pantry_staple: false },
      { item: 'Fuktig finger (for å gni kanten)', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll ett glass helt uten vann og ett glass halvfullt.',
        kid_prompt: 'Hvilket glass tror du som synger dypest?',
      },
      {
        step: 2,
        text: 'Gni forsiktig med fuktig finger langs kanten på glasset — lytt!',
        kid_prompt: 'Hørte du glasset synge?',
      },
      {
        step: 3,
        text: 'Gni kantene på alle glassene — finner du et dypere og et høyere toneleie?',
        kid_prompt: 'Hvilket glass har dypest lyd?',
      },
      {
        step: 4,
        text: 'Trykk fingeren i vannet i det fulle glasset — hva skjer med tonen?',
        kid_prompt: 'Hvorfor endret tonen seg?',
      },
    ],
    science_simple:
      'Når du gni kanten, får glasset til å vibrere. Luften inne i glasset synger med — og mengden vann avgjør hvor dyp lyden blir.',
    science_advanced:
      'Gnisning med fuktig finger fører til stick-slip: fingeren fester og glir igjen i høye frekvenser, noe som får glassveggen til å vibrere i sin egenfrekvens. Vannet i glasset endrer den mekaniske massen og demper vibrasjonen — jo mer vann, jo lavere frekvens (dypere tone). Når vibrasjonen treffer lufta i glasset, forplanter den seg som lydbølger vi kan høre. Fenomenet kalles resonans.',
    safety_note: 'Håndter glass varsomt — knuste glass er farlige. Bare voksen flytter fullt glass.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999947',
    slug: 'ekko',
    title: 'Ekko — når lyd spretter tilbake',
    summary: 'Rop i skogkanten eller trappeoppgangen — og lytt til ekkoet. Hvor langt er veggen?',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Høy vegg eller fjellvegg', amount: '—', pantry_staple: false },
      { item: 'Ur eller klokke', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Stå ca. 50 meter fra en høy vegg eller fjellvegg.',
        kid_prompt: 'Har du hørt ekko før?',
      },
      {
        step: 2,
        text: 'Rop høyt og tell sekunder til du horer ekkoet.',
        kid_prompt: 'Hvor lang tid tok det?',
      },
      {
        step: 3,
        text: 'Gang antall sekunder med 340 — da har du hvor lang lydvegen var (to veier).',
        kid_prompt: 'Hvorfor må vi dele på 2?',
      },
      {
        step: 4,
        text: 'Prøv på ulike avstander — hvordan endrer ekkoet seg?',
        kid_prompt: 'Hvorfor horer vi ekko tydeligere nær en vegg?',
      },
    ],
    science_simple:
      'Lyd er en bølge. Når den treffer en hard vegg, spretter den tilbake — som en ball som kastes mot en vegg. Forsinkelsen viser hvor langt unna veggen er.',
    science_advanced:
      'Lydhastigheten i luft er ca. 340 m/s ved 20 °C. Når lydbølgen når veggen, reflekteres den (innfallsvinkelen er lik refleksjonsvinkelen). Tidsdifferansen mellom rop og ekko gir lydens totallengde: 2 × avstand. For å få avstanden, deler man på 2. Ekko er tydelig når avstanden er over ca. 17 meter, fordi øret må kunne skille de to lydene fra hverandre (ca. 0,1 s).',
    safety_note: 'Rop ikke for nær veien — hold deg i trygg avstand. Ikke rop mot veier med trafikk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999948',
    slug: 'tromme-med-ris',
    title: 'Trommen som «ser» lyden',
    summary: 'Strø ris over en trommehinne — og se kornene danne mønstre når du slår.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Tromme eller bolle med hinne (plastposer funker)', amount: '1 stk', pantry_staple: false },
      { item: 'Ris eller sand', amount: 'noen ss', pantry_staple: false },
      { item: 'Gaffel (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Strø et tynt lag ris over trommehinnen.',
        kid_prompt: 'Hva tror du som skjer når du slår på trommen?',
      },
      {
        step: 2,
        text: 'Slå på trommen — se kornene hoppe!',
        kid_prompt: 'Hvorfor hopper risene?',
      },
      {
        step: 3,
        text: 'Slår du hardt — hva skjer med risene? Slår du forsiktig?',
        kid_prompt: 'Hva skjer med høyden når du slår hardere?',
      },
      {
        step: 4,
        text: 'Snurr trommen sakte — kan du få risene til å danne mønstre?',
        kid_prompt: 'Hvorfor danner risene mønstre?',
      },
    ],
    science_simple:
      'Når du slår på trommen, vibrerer hinnen — og vibrasjonene sparker risene i været. Større vibrasjon = større spenst.',
    science_advanced:
      'En trommetone er standingbølger i hinnen og luften inne i trommen. Slag gir energi som får hinnen til å svinge opp og ned med en bestemt frekvens. Kornene på hinnen får kinetisk energi fra vibrasjonene og kastes opp — høyere amplitude (hardere slag) gir større spenst. Ved rotasjon virker centrifugalkraften, og kornene kan danne mønstre langs nodelinjer — et enkelt Chladni-mønster.',
    safety_note: 'Slå ikke for hardt — ørene tåler ikke høy lyd. Ikke bruk trommen som leketøy for mindre barn.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999949',
    slug: 'vann-xylofon',
    title: 'Vann-xylofon — spill låten din',
    summary: 'Glass med ulike vannmengder — bank på dem, og du har et helt instrument.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Gjennomsiktige glass', amount: '5–6 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ulike mengder', pantry_staple: false },
      { item: 'Metalskje eller teskje', amount: '1 stk', pantry_staple: false },
      { item: 'Matfarge (valgfritt)', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll glassene med vann — ett nesten tomt, ett helt fullt.',
        kid_prompt: 'Hvilket glass tror du lager dypest lyd?',
      },
      {
        step: 2,
        text: 'Bank på glassene med skjeen — lytt til tonene.',
        kid_prompt: 'Hvilket glass har høyest lyd?',
      },
      {
        step: 3,
        text: 'Sorter glassene etter tonehøyde — fra dyp til høy.',
        kid_prompt: 'Kan du høre forskjell på nabotonnene?',
      },
      {
        step: 4,
        text: 'Spill en enkel melodi — kan du kjenne igjen sangen din?',
        kid_prompt: 'Hvorfor endret lyden seg når vannet endret seg?',
      },
    ],
    science_simple:
      'Når du banker på glasset, vibrerer glasset og vannet. Jo mer vann, jo tyngre blir vibrasjonen — og jo dypere blir lyden.',
    science_advanced:
      'Når glasset bankes, settes dets egenfrekvens i svingning. Vannet øker den effektive massen som glassveggen må bevege, og frekvensen synker: f ≈ √(k/m). Et fullt glass har derfor lavere tonehøyde enn et tomt. Lyden produseres av vibrasjonene som overføres til lufta og reflekteres i glasset — enkle former for standingbølger. Ved å banke på glass med ulikt vannnivå, får man en pentatonisk skala.',
    safety_note: 'Ikke kast glass. Bare voksne flytter fullt vann.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999950',
    slug: 'tippelek',
    title: 'Tippelek — hvem kan vippe?',
    summary: 'En lineal på en blyant — og vekter som avgjør hvem som vinner av tippeleken.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Lineal eller trekloss', amount: '1 stk', pantry_staple: false },
      { item: 'Blyant eller penn (som støttepunkt)', amount: '1 stk', pantry_staple: false },
      { item: 'Små vekter (mynter, klosser)', amount: 'noen stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Plasser linealen på blyanten slik at den balancerer — hvor er tyngdepunktet?',
        kid_prompt: 'Hvor må blyanten sitte for at linealen skal balansere?',
      },
      {
        step: 2,
        text: 'Legg en mynt i den ene enden — hva skjer?',
        kid_prompt: 'Hvor mye tålte linealen før den veltet?',
      },
      {
        step: 3,
        text: 'Flytt mynten utover — hvor langt ut kan den sitte før tippeleken velter?',
        kid_prompt: 'Hvorfor er det lettere å velte med mynten langt ut?',
      },
      {
        step: 4,
        text: 'Bygg din egen vekt: linjalen + mynt + kloss — kan du få den til å balansere?',
        kid_prompt: 'Hva kalles leken når tyngden er i balanse?',
      },
    ],
    science_simple:
      'Linealen vipper fordi tyngden på hver side av støttepunktet ikke er lik. Jo lenger ut tyngden sitter, jo sterkere vriekraft.',
    science_advanced:
      'Dette er vektstangens prinsipp (Arkimedes): momentet er kraft ganget med armens lengde (M = F·r). Linealen balancerer når momentene på begge sider av støttepunktet er like store. Dermed kan en liten kraft lang unna støttepunktet løfte en stor kraft nær støttepunktet — prinsippet i vektstenger, kraner og heiser. Tyngdepunktet til linealen ligger i midten, derfor tipper den først når mynten utenfor midtpunktet gir større moment.',
    safety_note: 'Ikke kast vekter. Hold fingrene unna støttepunktet når linealen velter.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999951',
    slug: 'heise-hjul',
    title: 'Heise-hjul — løft med liten kraft',
    summary: 'En snor, en trakt og en tyngde — og du kan heise tunge gjenstander med liten kraft.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Trakt eller hjul av kork', amount: '1 stk', pantry_staple: false },
      { item: 'Snor', amount: 'ca. 1 m', pantry_staple: false },
      { item: 'Trikkepinne (spole)', amount: '1 stk', pantry_staple: false },
      { item: 'Tyngde (noe du skal heise)', amount: '1 stk', pantry_staple: false },
      { item: 'Små vekter til å heise', amount: 'noen stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fest snoren til tyngden og vikle den rundt pinnen.',
        kid_prompt: 'Hva tror du som skjer når du snur pinnen?',
      },
      {
        step: 2,
        text: 'Hold pinnen i to fingre og snurr — se tyngden stige!',
        kid_prompt: 'Hvorfor steg tyngden?',
      },
      {
        step: 3,
        text: 'Bytt til en tyngre tyngde — hva skjer med kraften du må bruke?',
        kid_prompt: 'Ble det tyngre å snurre?',
      },
      {
        step: 4,
        text: 'Sammenlign med å løfte tyngden direkte i hånden.',
        kid_prompt: 'Var det lettere med spolen? Hvorfor?',
      },
    ],
    science_simple:
      'Spolen (hjul med aksel) gir deg en mekanisk fordel: du bruker kraft over en lengre vei, og kan heise tyngre lass.',
    science_advanced:
      'Et hjul og aksel er en enkel maskin som bevarer arbeid: innsatsen (kraft × vei på akselradien) må tilsvare utbyttet (tyngde × radius). Ved å vikle snoren rundt en tynn aksel og dra i et stort hjul, får man en momentarm som gjør det mulig å løfte tunge laster med liten kraft — men veien blir lengre. Dette er prinsippet i vinsjer, kraner og heiser.',
    safety_note: 'Voksen hjelper med snorendring og kroker. Ikke heise tunge gjenstander over hodehøyde.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999952',
    slug: 'sort-og-hvit-varme',
    title: 'Hvilken farge blir varrest?',
    summary: 'Sort og hvitt papir i sola — føl på hvilket som blir varrest, og lær hvorfor.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 20,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'fysikk',
    materials: [
      { item: 'Sort ark papir', amount: '1 stk', pantry_staple: false },
      { item: 'Hvit ark papir', amount: '1 stk', pantry_staple: false },
      { item: 'Termometer (valgfritt)', amount: '2 stk', pantry_staple: false },
      { item: 'Ur', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg sort og hvitt papir ved siden av hverandre i sollyset.',
        kid_prompt: 'Hvilket papir tror du som blir varrest?',
      },
      {
        step: 2,
        text: 'Vent 10–15 minutter og føl forsiktig på hvert ark.',
        kid_prompt: 'Hvilket var varrest? Kan du måle forskjellen?',
      },
      {
        step: 3,
        text: 'Gjenta med termometerne — hvilken temperatur viser hvert ark?',
        kid_prompt: 'Hvor mange grader var forskjellen?',
      },
      {
        step: 4,
        text: 'Snakk om: derfor bruker vi lyse klær om sommeren og mørke om vinteren.',
        kid_prompt: 'Hvorfor tror du mørke klær holder varmen bedre om vinteren?',
      },
    ],
    science_simple:
      'Sort farge absorberer nesten alt lys — og lys blir til varme. Hvit farge kaster lyset tilbake, derfor forbliver papiret kjøligere.',
    science_advanced:
      'Når lys treffer et stoff, kan det absorberes, reflekteres eller transmitteres. Svarte overflater har lav reflectevne og absorberer det meste av det synlige spekteret; energien omdannes til bevegelsesenergi i molekylene — altså varme. Hvide overflater reflekterer det meste av lyset og blir dermed kjøligere. Samme prinsipp forklarer hvorfor asfalt blir varmere enn en grønn plen, og hvorfor hvite biler er kjøligere i sola.',
    safety_note: 'Forsiktig: sorte papir kan bli meget varmt i sterk sol. Bruk termometer eller hansker.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999953',
    slug: 'regnbue-i-taka',
    title: 'Regnbue i tåken',
    summary: 'Sprut vann mot sola med en sprayflaske — og lag din egen regnbue i hagen.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 2,
    active_time_mins: 10,
    mess_level: 'mye',
    supervision: 'selvstendig',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Sprayflaske med vann', amount: '1 stk', pantry_staple: false },
      { item: 'Solfylt sted', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Still deg med ryggen til sola.',
        kid_prompt: 'Hvorfor må sola være bak deg?',
      },
      {
        step: 2,
        text: 'Sprut fint vann mot sola — se regnbuen danne seg!',
        kid_prompt: 'Ser du regnbuen? Hvilke farger ser du?',
      },
      {
        step: 3,
        text: 'Endre vinklen på sprayen — hva skjer med regnbuen?',
        kid_prompt: 'Hvorfor forsvant regnbuen når du endret vinklen?',
      },
      {
        step: 4,
        text: 'Sammenlign med virkelige regnbuer: når ser du dem i sola?',
        kid_prompt: 'Hvorfor regnbuer i regn og sol samtidig?',
      },
    ],
    science_simple:
      'Hver vanndråpe virker som et lite prisme: lyset brytes, blir delt i farger og kastes tilbake mot deg — men bare fra bestemte retninger.',
    science_advanced:
      'Når sollys treffer en sfærisk vanndråpe, brytes det (refraksjon), reflekteres innvendig og brytes igjen ut. Brytningsvinkelen avhenger av bølgelengden — fiolett brytes mest, rødt minst (disperjon). Bare dråper i bestemt vinkel (ca. 42° for rødt) sender lyset til øyet, derfor ser vi en buet regnbue. Regnbuer forekommer når sola er bak observatøren og det regner foran.',
    safety_note: 'Ikke sprut vann i ansiktet eller øynene. Unngå å sprute på elektrisk utstyr.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T12:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999954',
    slug: 'hull-i-kameraet',
    title: 'Hull-i-kameraet — solens bilde',
    summary: 'Et kort ark med et lite hull — og du får se et bilde av sola på et ark bak.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Kort ark papir eller kartong', amount: '2 stk', pantry_staple: false },
      { item: 'Nål (for å lage hullet)', amount: '1 stk', pantry_staple: false },
      { item: 'Alufolie (til å forsterke hullet)', amount: 'litt', pantry_staple: false },
      { item: 'Teip', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Voksen lager et lite, rent hull i det ene arket med nålen.',
        kid_prompt: 'Hvorfor må hullet være lite?',
      },
      {
        step: 2,
        text: 'Hold arket mot sola og plasser et hvitt ark bak — se etter.',
        kid_prompt: 'Ser du noe på det hvite arket?',
      },
      {
        step: 3,
        text: 'Trekk arket sakte bakover — hva skjer med det lille bildet?',
        kid_prompt: 'Ble bildet større eller mindre?',
      },
      {
        step: 4,
        text: 'Se på bildet av sola under en partial solformørkelse — billedet viser formen!',
        kid_prompt: 'Hvorfor fikk solen form som en sigd?',
      },
    ],
    science_simple:
      'Lyset fra sola går rett gjennom det lille hullet — og danner et oppned bilde på arket bak. Dette er prinsippet i et kamera.',
    science_advanced:
      'Et hull-i-kamera (camera obscura) utnytter at lys går i rette linjer. Hvert punkt på solen sender lys i alle retninger, men bare én stråle passerer gjennom hullet og treffer et bestemt punkt på skjermen — derfor dannes et oppned bilde. Jo mindre hullet, jo skarpere bildet (men svakere lys); jo større hullet, jo mer uskarpt. Under partial solformørkelse blir bildet av solen som en sigd, fordi solens skive er delvis dekket.',
    safety_note: 'Aldri se rett inn i sola. Bruk aldri kameraet med øyet mot sola — projiser bare bildet på en skjerm.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999955',
    slug: 'varme-og-kulde-fornemmelse',
    title: 'Varme og kulde — kan stoffet lure?',
    summary: 'To boller: varmt og kaldt vann — men følelsen lyver. Oppdag hvorfor.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'fysikk',
    materials: [
      { item: 'Tre boller', amount: '3 stk', pantry_staple: false },
      { item: 'Varmt vann (voksen)', amount: 'ca. 1 l', pantry_staple: false },
      { item: 'Kaldt vann med is', amount: 'ca. 1 l', pantry_staple: false },
      { item: 'Romtemperatur vann', amount: 'ca. 1 l', pantry_staple: false },
      { item: 'Termometer (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll bollene med varmt, kaldt og romtemperert vann.',
        kid_prompt: 'Hvilken bolle tror du som er varmest?',
      },
      {
        step: 2,
        text: 'Stikk venstre hånd i varmt vann og høyre hånd i kaldt vann — tell til 30.',
        kid_prompt: 'Hva kjenner du?',
      },
      {
        step: 3,
        text: 'Ta begge hendene opp i den midterste bollen (romtemperert vann) — hva kjenner du?',
        kid_prompt: 'Hvorfor føltes det varmere vann kaldere?',
      },
      {
        step: 4,
        text: 'Snakk om: nervene i huden måler ikke temperatur — de måler endring.',
        kid_prompt: 'Hvorfor lurede fingrene dine?',
      },
    ],
    science_simple:
      'Hudens nerveender registrerer ikke temperatur direkte — de reagerer på endring. Derfor føltes det samme vannet varmt i den ene hånden og kaldt i den andre.',
    science_advanced:
      'Termoreseptorene i huden (kalde- og varmereceptorer) tilpasses raske endringer i temperaturen, ikke absolutte verdier. Når kalde reseptorer stimuleres, signaliserer det «kulde»; når de slutter å stimuleres og overgår til romtemperatur, registreres det som «varmt». Dette skyldes reseptorenes tilpasning og den relative differansen — et klassisk eksempel på at sanseinntrykk er relative, ikke absolutte. Termometeret måler derimot den faktiske kinetiske energien til molekylene.',
    safety_note: 'Varmt vann kun med voksen — maksimal 50 °C. Test alltid vannet med albuen først.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999956',
    slug: 'smak-og-nese',
    title: 'Smak og nese — hvorfor mat smaker annerledes når du er forkjølet',
    summary: 'Lukk nesen og tygg eple mot potet — og oppdag at det meste av «smak» er lukt.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Eple og potet (rå, i biter)', amount: '1 stk av hver', pantry_staple: false },
      { item: 'Neseplate eller klut (til å lukke nesen)', amount: '1 stk', pantry_staple: false },
      { item: 'Blindfold (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Lukk nesen din helt (klem den mellom fingrene) — og tygg en eplebit.',
        kid_prompt: 'Hva kjenner du? Smaker det eple?',
      },
      {
        step: 2,
        text: 'Slipp nesen — plutselig smaker det mye mer!',
        kid_prompt: 'Hva skjedde da du slapp nesen?',
      },
      {
        step: 3,
        text: 'Gjett tre ulike matvarer med nesen lukket — er det vanskelig?',
        kid_prompt: 'Hvorfor er det vanskelig med lukket nese?',
      },
      {
        step: 4,
        text: 'Snakk om: tunga kjenner bare søtt, surt, salt og bittert — lukt lager resten.',
        kid_prompt: 'Hvorfor smaker mat annerledes når du er forkjølet?',
      },
    ],
    science_simple:
      'Tungen kjenner bare fem grunnsmaker. Det meste av det vi kaller «smak», er egentlig lukt — derfor blir mat smakløs når nesen er tildekket.',
    science_advanced:
      'Smaksblomster (papiller) på tungens overflate inneholder reseptorer for søtt, surt, salt, bittert og umami. Luktesansennene (olfaktorreseptorene) i neshulen registrerer tusenvis av luktstoffer. Når vi spiser, passerer flyktige luktstoffer fra munnhulen opp til nesen (retronasal olfaction) — og hjernen kombinerer lukt og smak til én helhetlig «smak». Med tildekket nese forsvinner den retronasale lukten, og maten blir nesten smakløs.',
    safety_note: 'Allergi-sjekk: bruk matvarer som ikke er allergener. Ikke stikk nesen for hardt.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999957',
    slug: 'fingeravtrykk',
    title: 'Fingeravtrykk — ingen har de samme',
    summary: 'Teip og pulver (eller kritt) — og du kan løfte fingeravtrykkene dine. Unikt for deg!',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Gjennomsiktig teip', amount: 'litt', pantry_staple: false },
      { item: 'Kritt eller mel (finpullet)', amount: 'litt', pantry_staple: false },
      { item: 'Mørkt papir', amount: '1 ark', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Trykk fingeren din fast på et ark papir — du har nå ditt fingeravtrykk.',
        kid_prompt: 'Har du sett et fingeravtrykk før?',
      },
      {
        step: 2,
        text: 'Strø litt kritt eller mel over arket og puss forsiktig.',
        kid_prompt: 'Hva skjer når du puss over arket?',
      },
      {
        step: 3,
        text: 'Legg teip over, trykk forsiktig, og løft den langsomt — se fingeravtrykket!',
        kid_prompt: 'Ser du mønstrene i fingeravtrykket?',
      },
      {
        step: 4,
        text: 'Sammenlign med en venn: er fingeravtrykkene like? Er de unike?',
        kid_prompt: 'Hvorfor er alle fingeravtrykk forskjellige?',
      },
    ],
    science_simple:
      'Fingerspissene har rygger og furuer som gir grep. Mønsteret dannes allerede i magen — og ingen to mennesker har det samme.',
    science_advanced:
      'Fingeravtrykk (dermatoglyffer) dannes i fosterutviklingen mellom uke 10 og 24, påvirket av trykk og vekst i livmoren. Selv eneggede tvillinger har ulike fingeravtrykk. Mønsteret består av buer, sløyfer og virvler, og hvert mønster er unikt — derfor brukes fingeravtrykk som identifikasjon. Talken og fuktigheten på huden etterlater et synlig avtrykk som kan løftes med teip og pulver.',
    safety_note: 'Bruk ikke kritt eller mel ved matallergi. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999958',
    slug: 'puls-og-bevegelse',
    title: 'Puls og bevegelse — hjertet i arbeid',
    summary: 'Mål pulsen før og etter trappetrinn — og oppdag hvor raskt hjertet kan jobbe.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Ur eller klokke med sekundviser', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Sitt stille i ett minutt, og finn pulsen din (halsen eller håndleddet).',
        kid_prompt: 'Hvor raskt slo hjertet ditt i ro?',
      },
      {
        step: 2,
        text: 'Gå eller løp på place i ett minutt — mål pulsen med en gang.',
        kid_prompt: 'Hvor mange slag tok hjertet nå?',
      },
      {
        step: 3,
        text: 'Vent 2 minutter — er pulsen nede igjen?',
        kid_prompt: 'Hvor lang tid tok det før pulsen var normal?',
      },
      {
        step: 4,
        text: 'Gjenta med annen aktivitet — hva krever mest av hjertet?',
        kid_prompt: 'Hvorfor blir hjertet raskere når du beveger deg?',
      },
    ],
    science_simple:
      'Når musklene jobber, trenger de mer oksygen og næring. Hjertet pumper derfor raskere for å få ut mer blod.',
    science_advanced:
      'Hjertets frekvens styres av autonomt nervesystem: det sympatiske nervesystemet øker hjertefrekvensen via adrenalin og noradrenalin ved anstrengelse, mens det parasympatiske senker den i hvile. Blodtrykket og oksygenopptaket øker også — musklene produserer CO₂ og varme, som signaleres til hjernen via nervesystemet. Trening utover tid gir lavere hvilepuls, fordi hjertemuskelen blir sterkere og kan pumpe mer blod per slag (større slagvolum).',
    safety_note: 'Ikke anstreng deg hvis du syk. Voksen overvåker. Stopp ved svimmelhet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999959',
    slug: 'refleksi-linjal',
    title: 'Reaksjonstest med linjal — hvor rask er du?',
    summary: 'En venn slipper en linjal — hvor raskt kan du fange den? Mål reaksjonstiden din!',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Linjal (30 cm)', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hold tommelfinger og pekefinger rundt linjalen, i ca. 15 cm høyde.',
        kid_prompt: 'Hvor raskt tror du du kan fange linjalen?',
      },
      {
        step: 2,
        text: 'En venn slipper linjalen uten varsel — fang den så fort du kan.',
        kid_prompt: 'Hvor mange centimeter kom linjalen ned?',
      },
      {
        step: 3,
        text: 'Gjenta 5 ganger og noter gjennomsnittet.',
        kid_prompt: 'Ble du raskere etter hvert?',
      },
      {
        step: 4,
        text: 'Regn om: ca. 5 cm tilsvarer ca. 0,1 sekund. Hvor lang er din reaksjonstid?',
        kid_prompt: 'Hvorfor kan vi trene reaksjonstiden?',
      },
    ],
    science_simple:
      'Øyet ser, hjernen behandler, og hånden beveger seg — men signalet bruker tid. Hvor langt linjalen faller, forteller hvor lang tid reaksjonen tok.',
    science_advanced:
      'Reaksjonstid måles fra stimulus til bevegelse: lyset registreres i netthinne, signalet går via synsnerven til hjernen (ca. 0,1 s), behandles i motorsenteret og sendes til musklene via ryggmargen og nervebaner. Fritt fall gir s = ½gt², så fra den falte distansen kan man beregne tiden: t = √(2s/g). For 5 cm er t ≈ 0,1 s. Regelmessig aktivitet (sport, spill) kan trene banen og gi kortere reaksjonstid.',
    safety_note: 'Hold linjalen over bordet — ikke over føttene. En venn slipper kun når du er klar.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999960',
    slug: 'synsilljusjon',
    title: 'Synsillusjoner — øynene kan lure',
    summary: 'Tegn illusjoner på kartong — og opplev hvordan hjernen din lager bilder.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Kartong (hvit og sort)', amount: '2 ark', pantry_staple: false },
      { item: 'Sort og hvit penn', amount: '1 sett', pantry_staple: false },
      { item: 'Saks', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Tegn et mønster av svarte og hvite ruter eller spiraler på kartongen.',
        kid_prompt: 'Hva ser du når du stirrer på mønsteret?',
      },
      {
        step: 2,
        text: 'Stirr på midten i 20 sekunder — ser mønsteret ut til å bevege seg?',
        kid_prompt: 'Så mønsteret ut til å bevege seg? Hvorfor tror du det?',
      },
      {
        step: 3,
        text: 'Se på et mønster, og se så på en hvit vegg — hva skjer?',
        kid_prompt: 'Hvorfor så du et «spøkelse»-bilde etter mønsteret?',
      },
      {
        step: 4,
        text: 'Snakk om: hjernen tolker øyene — og noen ganger tolker den feil.',
        kid_prompt: 'Hva kalles det når hjernen lager et bilde som ikke finnes?',
      },
    ],
    science_simple:
      'Øynene sender signaler til hjernen, og hjernen lager et bilde. Ved visse mønstre «lurer» signalene — og du ser bevegelser eller farger som ikke er der.',
    science_advanced:
      'Visuelle illusjoner oppstår fordi hjernen tolker bilder basert på erfaring og forventning. Mønstre med sterk kontrast og gjentagelse aktiverer bevegelsessensitive nevroner (V1-areaet) på en måte som skaper opplevd bevegelse — «fasinasjon». Etterbilde (negative afterimages) skyldes at stavene i netthinne blir mettet av sterkt lys og slutter å signalisere inntil de gjenvinner fargestoff. Hjernen «fyller inn» manglende informasjon med kontrastfarge.',
    safety_note: 'Ikke stirre for lenge på mønstre — ta pause hvis du får hodepine.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999961',
    slug: 'lukt-identitet',
    title: 'Lukt-identitet — kan du kjenne igjen lukter uten å se?',
    summary: 'Bind for øynene — og gjett lukten av eple, kaffe, sitron og sjokolade.',
    age_min: 5,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Blindfold eller tørkle', amount: '1 stk', pantry_staple: false },
      { item: 'Kjente lukter (eple, kaffe, sitron, sjokolade, såpe)', amount: '4–5 stk', pantry_staple: false },
      { item: 'Små skiver eller tallerkener', amount: '4–5 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'En venn binder øynene dine — de andre plasserer ulike lukter for nesen.',
        kid_prompt: 'Hvilken lukt kjenner du igjen?',
      },
      {
        step: 2,
        text: 'Gjett hver lukt — og forklar hvorfor du tror det.',
        kid_prompt: 'Hvorfor er det vanskelig å gjette uten å se?',
      },
      {
        step: 3,
        text: 'Bytt rolle — la venninen din gjette.',
        kid_prompt: 'Klarte venninnen din?',
      },
      {
        step: 4,
        text: 'Snakk om: luktesansennene er koblet til hukommelsen — derfor kjenner vi igjen lukter.',
        kid_prompt: 'Hvorfor husker vi lukter så godt?',
      },
    ],
    science_simple:
      'Luktstoffer binder seg til reseptorer i nesen, og signalene går direkte til hjernens lukksenter — som er nært hukommelsessenteret. Derfor kjenner vi igjen lukter med en gang.',
    science_advanced:
      'Olfaktorreseptorene i nseslimhinnen gjenkjenner tusenvis av luktstoffer via unike reseptorkombinasjoner. Signalene går via nerver til bulbus olfactorius, derfra til piriformkortex, amygdala og hippocampus — områder knyttet til emosjon og hukommelse. Det forklarer hvorfor lukter kan minne oss om scener med en gang (Proust-effekten). Luktesansen er sterkest hos barn, og svekkes med alderen.',
    safety_note: 'Allergi-sjekk før lukting. Ikke bland sterke kjemikalier. Bruk milde, kjente lukter.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999962',
    slug: 'blindflekk',
    title: 'Blindflekk — der synet ikke finnes',
    summary: 'To enkle figurer på et ark — og den ene forsvinner når du ser rett på den andre.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 10,
    mess_level: 'lite',
    supervision: 'selvstendig',
    category: 'biologi',
    materials: [
      { item: 'Ark papir', amount: '1 stk', pantry_staple: false },
      { item: 'Sort penn', amount: '1 stk', pantry_staple: false },
      { item: 'Linjal', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Tegn en stor prikk og en mindre prikk med ca. 8 cm mellomrom på arket.',
        kid_prompt: 'Hva ser du?',
      },
      {
        step: 2,
        text: 'Hold arket på armlengde, dekk den ene prikken med fingeren, og stirr bare på den andre.',
        kid_prompt: 'Hvilken prikk forsvant?',
      },
      {
        step: 3,
        text: 'Flytt arket sakte nærmere og lenger bort — når «forsvant» prikken?',
        kid_prompt: 'Hvorfor forsvant prikken på et bestemt sted?',
      },
      {
        step: 4,
        text: 'Snakk om: der synsnerven forlater øyet, er det ingen stavgger — en blindflekk.',
        kid_prompt: 'Hvorfor har vi en blindflekk i øyet?',
      },
    ],
    science_simple:
      'Hvor synsnerven går ut av øyet, finnes ingen lysfølsomme celler — der ser du ingenting. Hjernen «fyller ut» hullet med det den tror skal være der.',
    science_advanced:
      'Der synsnervens aksoner forlater øyet (nervehodet/papillen), er det ingen staver eller kogler — derfor blindflekk. Størrelsen på blindflekkens projeksjon i synsfeltet er omtrent 5–7 grader. Hjernen utfyller ikke bare hullet, men «konfabulerer» det med omgivende mønster (filling-in), slik at vi vanligvis ikke legger merke til den. Du har to blindflekker — én i hvert øye — men hjernen slår dem sammen til ett bilde.',
    safety_note: 'Ikke stirre for lenge. Ta pause ved øyeplage.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999963',
    slug: 'morketiltonning',
    title: 'Mørketilpasning — øynene i natten',
    summary: 'Gå fra lys til mørkt rom — og opplev hvor fort øynene dine tilpasser seg.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'voksen_styrer',
    category: 'biologi',
    materials: [
      { item: 'Mørkt rom (eller lukket skap)', amount: '—', pantry_staple: false },
      { item: 'Lommelykt (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Ur', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Vær i et sterkt opplyst rom i ett minutt — øynene er vant til lyset.',
        kid_prompt: 'Hvor lang tid tror du tar det å venne seg til mørket?',
      },
      {
        step: 2,
        text: 'Slukk lyset — hva kan du se de første 10 sekundene?',
        kid_prompt: 'Var det helt mørkt i starten?',
      },
      {
        step: 3,
        text: 'Hold ut i 2–3 minutter — hva kan du se nå som du ikke kunne før?',
        kid_prompt: 'Hva ble synlig etter hvert?',
      },
      {
        step: 4,
        text: 'Snakk om: stavene i øynene tar lang tid å «lades opp» i mørket.',
        kid_prompt: 'Hvorfor ser vi bedre om natten etter hvert?',
      },
    ],
    science_simple:
      'I mørket lages det et stoff (rhodopsin) som gjør øynene lysfølsomme. Jo lengre tid i mørket, jo flere stoffer — og jo bedre syn.',
    science_advanced:
      'Stavenes fargepigment rhodopsin består av proteinet opsin og retinal (vitamin A-derivat). I lys brytes rhodopsin og signalene stopper; i mørket gjenoppbygges det etter hvert — en prosess som tar 20–40 minutter for full mørketilpasning. Koglene (fargesyn) tilpasser seg raskere, men er mye mindre følsomme. Derfor ser vi best farger i dagslys, men former og bevegelser i svakt lys med stavene.',
    safety_note: 'Voksen sørger for trygt rom. Ikke bruk åpen ild. Gå sakte i mørket.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999964',
    slug: 'tyngdesans',
    title: 'Tyngdesans — kan du stå støtt etter snurringer?',
    summary: 'Snurr rundt til du er svimmel — og prøv så å stå rett. Balansen kommer fra ørene!',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'voksen_styrer',
    category: 'biologi',
    materials: [
      { item: 'Åpent, trygt område', amount: '—', pantry_staple: false },
      { item: 'Stol eller vegg (til å holde seg i)', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Stå rett og lukk øynene — kjenner du hvordan du balancerer?',
        kid_prompt: 'Hva kjenner du når øynene er lukket?',
      },
      {
        step: 2,
        text: 'Snurr forsiktig rundt i 10 sekunder — hold deg i stolen om du må.',
        kid_prompt: 'Hva skjedde da du sluttet å snurre?',
      },
      {
        step: 3,
        text: 'Prøv å stå rett med øynene lukket — hva kjenner du?',
        kid_prompt: 'Hvorfor ble du svimmel?',
      },
      {
        step: 4,
        text: 'Snakk om: balansen kommer fra det indre øret — vestibularapparatet.',
        kid_prompt: 'Hvor sitter sansen for balanse?',
      },
    ],
    science_simple:
      'I det indre øret finnes tre halvbuede kanaler fylt med væske. Når du snurrer, følger væsken med — og forteller hjernen at du beveger deg, lenge etter at du har sluttet.',
    science_advanced:
      'Vestibularapparatet i indre øre består av tre halvbuede kanaler (for rotasjon) og to otolittorganer (utrappus og saccus, for lineær akselerasjon og tyngde). Tregheten i endolymfen i kanalenene gir signal om rotasjon; etter å ha sluttet, fortsetter væsken å bevege seg og gir et feilaktig signal om fortsatt rotasjon — hjernen tolker dette som svimmelhet. Øynene, propriocepsjon (musklers stillingsfornemmelse) og vestibularapparatet arbeider sammen om balansen; uten visuell info blir vi mer avhengig av de andre sansene.',
    safety_note: 'Hold i stolen eller veggen. Ikke snurr nær hjørner eller møbler. Ikke egnet for barn med øreproblemer.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999965',
    slug: 'hud-fornemmelser',
    title: 'Hudfornemmelser — hva kjenner fingrene?',
    summary: 'Forskjellige teksturer med øynene lukket — hvor mye kan huden fortelle?',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Blindfold eller tørkle', amount: '1 stk', pantry_staple: false },
      { item: 'Gjenstander med ulik tekstur (ull, sandpapir, silke, skumgummi)', amount: '4–5 stk', pantry_staple: false },
      { item: 'Boks eller pose', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'En venn binder øynene dine — du stikker hånden inn i boksen.',
        kid_prompt: 'Hva kjenner du på?',
      },
      {
        step: 2,
        text: 'Beskriv teksturen: myk, ru, kald, varm, glatt?',
        kid_prompt: 'Kan du gjette hva gjenstanden er?',
      },
      {
        step: 3,
        text: 'Gjenta med ulike materialer — hvilken tekstur var vanskeligst?',
        kid_prompt: 'Hvorfor var noen tekster vanskeligere?',
      },
      {
        step: 4,
        text: 'Snakk om: fingrene har millioner av følenaver — huden er et sanseorgan.',
        kid_prompt: 'Hvorfor er fingerspissene ekstra følsomme?',
      },
    ],
    science_simple:
      'Huden er full av sensorer: trykk, vibrasjon, temperatur og smerte. Fingerspissene har flest sensorer — derfor er de så følsomme.',
    science_advanced:
      'Huden inneholder fire hovedtyper sensoriske reseptorer: Merkel-cellene (vedholdende trykk), Meissner-korpusklene (lettt berøring og lavfrekvent vibrasjon), Ruffini-korpusklene (stretch og varme) og nociseptorene (smerte), samt kalde- og varmereceptorer. Tettheten av reseptorer varierer: fingerspissene har opptil 2 400 reseptorer per cm², mens ryggens hud har langt færre. Hjernens somatosensoriske kort har et «sansekart» der store områder er viet fingrene — derfor kjenner vi forskjell der.',
    safety_note: 'Allergi-sjekk. Ikke bruk skarpe eller giftige gjenstander. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T13:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999966',
    slug: 'jern-i-cornflakes',
    title: 'Jern i cornflakes — magnetisk mat?',
    summary: 'Knus cornflakes og før magneten gjennom posen — se jernpartiklene bevege seg som svarte prikker.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Cornflakes (jernberiket)', amount: 'ca. 1 pose', pantry_staple: false },
      { item: 'Sterk magnet', amount: '1 stk', pantry_staple: false },
      { item: 'Tørr pose eller plastpose', amount: '1 stk', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Knus cornflakene fint i posen — jo finere, jo lettere.',
        kid_prompt: 'Vet du at mat kan inneholde jern?',
      },
      {
        step: 2,
        text: 'Legg magneten utenpå posen og før den sakte over cornflakene.',
        kid_prompt: 'Ser du noe svart bevege seg?',
      },
      {
        step: 3,
        text: 'Se nøye (eller med lup): kan du skille jernpartiklene fra resten?',
        kid_prompt: 'Hvor mange jernpartikler fant du?',
      },
      {
        step: 4,
        text: 'Snakk om: matvareprodusenter tilsetter faktisk jern — for helsen!',
        kid_prompt: 'Hvorfor tilsetter man jern i mat?',
      },
    ],
    science_simple:
      'Cornflakes inneholder jernpulver blandet inn. Jern er magnetisk — derfor kan du trekke det ut med en magnet, selv gjennom posen.',
    science_advanced:
      'Det tilsettes jern (ofte som elementært jernpulver eller natriumjern-EDTA) i beriket sereal for å dekke ernæringsmessige behov. Elementært jern er ferromagnetisk og tiltrekkes av magneter, mens jernforbindelser som jern(II)-sulfat ikke er det. Magnetfeltet kan gå gjennom tynne materialer som plastposer, men kraften avtar raskt med avstanden — derfor må magneten være nær. Metoden er et klassisk bevis på at mat kan inneholde metallisk jern.',
    safety_note: 'Ikke spis cornflakene etter eksperimentet. Hold magneten unna elektronikk.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999967',
    slug: 'sitron-batteri',
    title: 'Sitronbatteri — elektrisitet av frukt',
    summary: 'Kobber og sink i en sitron — og du får nok strøm til en lysdiode.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Ferske sitroner (eller poteter)', amount: '2–3 stk', pantry_staple: false },
      { item: 'Kobbemynt (eller kobbertråd)', amount: '3 stk', pantry_staple: false },
      { item: 'Sanklister (spiker med zinkbelegg)', amount: '3 stk', pantry_staple: false },
      { item: 'Multimeter (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Liten lysdiode (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Krokodilleklemmer (valgfritt)', amount: '4 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Rull sitronen forsiktig på bordet — dette gjør juicen løsne.',
        kid_prompt: 'Hvorfor ruller vi sitronen?',
      },
      {
        step: 2,
        text: 'Stikk et kobbemynt og en sinklist i hver sitron — ikke la de røre hverandre.',
        kid_prompt: 'Hva tror du som skjer når kobber og sink møtes i syre?',
      },
      {
        step: 3,
        text: 'Koble sitronene i serie med klemmer — nok til å tenne en lysdiode?',
        kid_prompt: 'Lyste lysdioderen?',
      },
      {
        step: 4,
        text: 'Mål spenningen med multimeter — hva gir en sitron, og hva gir tre?',
        kid_prompt: 'Hvorfor må vi koble sitronene i serie?',
      },
    ],
    science_simple:
      'Sitronsyren reagerer med zinket og kobberet: zink løser seg opp og avgir elektroner, som flyr via tråden — det er elektrisk strøm.',
    science_advanced:
      'I et galvanisk element fungerer zink som anode (oksidasjon: Zn → Zn²⁺ + 2e⁻) og kobber som katode, der hydrogenioner i syren reduseres. Den syrerike juicen (sitronsyre, C₆H₈O₇) fungerer som elektrolytt som tillater ioner å bevege seg. Potensialet per celle er ca. 0,9–1,0 V; for å tenne en lysdiode (ca. 1,8–2,0 V) må cellene koples i serie. Strømmen er liten (mA-området), men nok til å demonstrere elektrolyse.',
    safety_note: 'Voksen står for klemmer og kobling. Ikke spis sitronene etterpå. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999968',
    slug: 'elektrolyse',
    title: 'Elektrolyse — vann i sine deler',
    summary: 'Batterier i saltvann — og bobler av hydrogen og oksygen ved elektrodene.',
    age_min: 9,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Gjennomsiktig beholder', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 2 dl', pantry_staple: false },
      { item: 'Bakesoda (natron) — som elektrolytt', amount: '1 ts', pantry_staple: true, staple_key: 'natron' },
      { item: 'Kull-elektroder (pennkull) eller rustfri ståltråd', amount: '2 stk', pantry_staple: false },
      { item: 'Batteri (9V) eller flere celler', amount: '1 stk', pantry_staple: false },
      { item: 'Krokodilleklemmer (valgfritt)', amount: '2 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Løs natron i vannet i beholderen.',
        kid_prompt: 'Hvorfor tilsetter vi natron?',
      },
      {
        step: 2,
        text: 'Dipp elektrodene i vannet og koble dem til batteriet.',
        kid_prompt: 'Hva skjer når strømmen går?',
      },
      {
        step: 3,
        text: 'Se på elektrodene: danner det seg bobler? Hvor mange?',
        kid_prompt: 'Hvilken elektrode har flest bobler?',
      },
      {
        step: 4,
        text: 'Snakk om: vann (H₂O) spaltes til hydrogen og oksygen — 2:1 i volum.',
        kid_prompt: 'Hvorfor er det dobbelt så mange bobler på den ene siden?',
      },
    ],
    science_simple:
      'Elektrisk strøm gjennom vann splitter vannmolekylene: hydrogen ved den negative elektroden og oksygen ved den positive. Forholdet er 2:1.',
    science_advanced:
      'Ved elektrolyse reduseres vann ved katoden (2H₂O + 2e⁻ → H₂ + 2OH⁻) og oksideres ved anoden (2H₂O → O₂ + 4H⁺ + 4e⁻). Totalreaktionen: 2H₂O → 2H₂ + O₂. Natron (natriumbikarbonat) øker ledningsevnen uten å delta i reaksjonen. Volumforholdet hydrogen:oksygen er 2:1, i samsvar med formlen H₂O. Hydrogen kan bekreftes med «knall-prøven» (voksen gjør dette).',
    safety_note: 'Kun voksen kobler strøm. Bruk lav spenning (maks 9V). Aldri bruk stikkontakt. God ventilasjon — hydrogen er brenbar.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999969',
    slug: 'trad-bru',
    title: 'Trådbrua — vann som går oppover',
    summary: 'To glass med farget vann, en tråd imellom — og vannet klatrer oppover og farger begge glassene.',
    age_min: 5,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'To glass', amount: '2 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 2 dl', pantry_staple: false },
      { item: 'Matfarge', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Bomullstråd eller kjøkkenhåndkle', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll ett glass med vann og tilsett matfarge.',
        kid_prompt: 'Hvilken farge velger du?',
      },
      {
        step: 2,
        text: 'Fyll det andre glasset med vann uten farge.',
        kid_prompt: 'Hvilket glass skal være tomt for farge?',
      },
      {
        step: 3,
        text: 'Plasser tråden slik at enden står i farget vann og den andre henger i tomt glass.',
        kid_prompt: 'Hva tror du som skjer etter hvert?',
      },
      {
        step: 4,
        text: 'Kom tilbake etter timer — hva skjedde med vannet i det tomme glasset?',
        kid_prompt: 'Hvordan kom fargen oppover?',
      },
    ],
    science_simple:
      'Vann kan klatre oppover i tråden — det samme som plantene suger vann oppover mot bladerne, via kapillærkrefter.',
    science_advanced:
      'Kapillærkrefter oppstår når adhesjon (vannmolekyler som kleber til trådmaterialet) er sterkere enn kohesjon (vannmolekyler innbyrdes). I smale rør trekker vannet seg oppover til tyngdekraften balanceres av overflatespenningen. I planter skjer det samme i vedvevet (xylemet), der transpirasjon fra bladerne skaper sugekraft som trekker vann oppover fra røttene — et kontinuerlig vannsøyle som kan overstige 100 meter i store trær.',
    safety_note: 'Våt gulv kan være glatt. Tørk opp vann som renner over.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999970',
    slug: 'sprekk-flaske',
    title: 'Vann som sprekker flasken',
    summary: 'Frys en full flaske vann — og se hvordan isens utvidelse former plasten.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Plastflaske med lokk (1/2 l)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 4 dl', pantry_staple: false },
      { item: 'Fryser', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll flasken med vann — ikke helt full.',
        kid_prompt: 'Hvorfor fyller vi ikke flasken helt?',
      },
      {
        step: 2,
        text: 'Lukk lokket og legg flasken flatt i fryseren.',
        kid_prompt: 'Hvor lang tid tror du frysen bruker?',
      },
      {
        step: 3,
        text: 'Etter noen timer: se på flasken — hva skjedde med formen?',
        kid_prompt: 'Hvorfor ble flasken bøyd?',
      },
      {
        step: 4,
        text: 'Snakk om: vann utvides ca. 9 % når det fryser — derfor sprekker vannledninger om vinteren.',
        kid_prompt: 'Hvorfor er is lettere enn vann?',
      },
    ],
    science_simple:
      'Når vann fryser, dannes krystaller med luftrom — vann utvides. I en lukket flaske blir det presset utover, og flasken former seg.',
    science_advanced:
      'Vann er unik: molekylenes hydrogenbindinger danner en åpen krystallinsk struktur (is I) når temperaturen synker under 4 °C, og tettheten synker fra 1,000 til ca. 0,917 g/cm³ — en utvidelse på ca. 9 %. Derfor flyter is. I lukkede systemer (flasker, vannledninger) kan trykket ved isdannelse overstige materialets styrke — derfor sprekker flasker og rør om vinteren. Vannets maksimale tetthet ved 4 °C er også grunnen til at innsjøer fryser ovenfra og ned.',
    safety_note: 'Voksen tar flasken ut av fryseren. Ikke frost glassflasker — de kan sprekke.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999971',
    slug: 'termose-test',
    title: 'Hvilken kopper holder varmen best?',
    summary: 'Varmt vann i fire ulike innpakninger — og mål hvilket som holder varmen lengst.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 25,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Fire like glass eller boller', amount: '4 stk', pantry_staple: false },
      { item: 'Varmt vann (voksen)', amount: 'ca. 2 dl per bolle', pantry_staple: false },
      { item: 'Ull, papir, aluminumfolie, skumgummi', amount: '4 stk', pantry_staple: false },
      { item: 'Termometer', amount: '1 stk', pantry_staple: false },
      { item: 'Ur', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell varmt vann i de fire bollene — mål starttemperaturen.',
        kid_prompt: 'Hvor varm er vannet?',
      },
      {
        step: 2,
        text: 'Pakk inn bollene i ulikt material: ull, papir, folie, skumgummi.',
        kid_prompt: 'Hvilket material tror du holder varmen best?',
      },
      {
        step: 3,
        text: 'Mål temperaturen med jevne mellomrom — hva skjer?',
        kid_prompt: 'Hvilken bolle holdt på varmen lengst?',
      },
      {
        step: 4,
        text: 'Snakk om: isolasjon bremser varmen — derfor bruker vi dunjakker og termosflasker.',
        kid_prompt: 'Hvorfor holder dunjakken varmen?',
      },
    ],
    science_simple:
      'Varme strømmer fra varmt til kaldt. Materialer med luftlommer (ull, skum) er dårlige varmeledere — de isolerer og holder varmen lenge.',
    science_advanced:
      'Varmeoverføring skjer via ledning (konduksjon), konveksjon og stråling. Luften fanget i ull og skumgummi er et utmerket isolasjonsmaterial fordi luft har svært lav varmekonduktivitet (ca. 0,024 W/m·K). Aluminiumsfolie derimot reflekterer varmestråling, men leder varme lett — derfor fungerer folie best som strålingsisolering. Termosen isolerer fra alle tre retninger: vakuum mellom veggene stopper ledning og konveksjon, og sølvbelegg reflekterer stråling.',
    safety_note: 'Varmt vann kun med voksen. Maks 60 °C. Bruk hansker ved behov.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999972',
    slug: 'salt-fra-vann',
    title: 'Salt fra vann — havet i mikro',
    summary: 'Saltvann i et glass i sola — og saltet krystalliserer seg igjen når vannet fordamper.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Gjennomsiktig glass', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Bordsalt', amount: '2 ss', pantry_staple: false },
      { item: 'Solfylt sted (eller varm ovn)', amount: '—', pantry_staple: false },
      { item: 'Slynge (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Løs saltet i vannet — rør til alt er løst.',
        kid_prompt: 'Kan du se saltet når det er løst?',
      },
      {
        step: 2,
        text: 'Hell vannet i et bredt glass og sett det i sola.',
        kid_prompt: 'Hva tror du som skjer når vannet fordamper?',
      },
      {
        step: 3,
        text: 'Kom tilbake etter et par dager — hva ligger igjen i bunn?',
        kid_prompt: 'Ser du saltkrystaller?',
      },
      {
        step: 4,
        text: 'Snakk om: havet har alltid vært salt — fordi elvene fører salt ut, og sola tar vannet.',
        kid_prompt: 'Hvorfor er havet salt, men elvene ferske?',
      },
    ],
    science_simple:
      'Når saltvann damper, blir saltet igjen — det fordamper ikke. Slik oppstod saltet i havet, og slik kan du utvinne salt fra sjøvatn.',
    science_advanced:
      'Fordamping er en fysisk prosess: vannmolekyler går fra flytende til gassform, mens oppløste stoffer (salt, NaCl) blir værende. Når metningsgrensen overskrides, krystalliserer saltet ut — som regel som kubiske krystaller, på grunn av NaCl-kristallstrukturen. Havets salinitet (ca. 35 g salt per liter) skyldes at elver transporterer løste mineraler ut til havet, mens fordampningen bare tar rent vann. Prosessen kalles desalinasjon ved naturlig fordamping — brukt i saltområder fra Portugal til Australia.',
    safety_note: 'Ikke dri vannet fra forsøket. Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999973',
    slug: 'elektromagnet',
    title: 'Elektromagnet — strøm blir magnet',
    summary: 'Tråd rundt en jernsøm, koblet til et batteri — og du har lagd din egen elektromagnet.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Søm (stor, jern)', amount: '1 stk', pantry_staple: false },
      { item: 'Isolert kobbertråd (0,5–1 mm)', amount: 'ca. 1 m', pantry_staple: false },
      { item: 'Batteri (AA eller 9V)', amount: '1 stk', pantry_staple: false },
      { item: 'Små spikre eller binders (til å løfte)', amount: 'noen stk', pantry_staple: false },
      { item: 'Isolasjonsbånd (valgfritt)', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Vikle kobbertråden tett rundt sømmen — mange viklinger, men ikke for mye.',
        kid_prompt: 'Hvorfor vikler vi tråden så tett?',
      },
      {
        step: 2,
        text: 'Skrell endene av tråden og koble dem til batteriet — kun i noen sekunder!',
        kid_prompt: 'Blir sømmen varm? Hvorfor?',
      },
      {
        step: 3,
        text: 'Hold sømmen nær spikerne — løfter den dem?',
        kid_prompt: 'Hvor mange spikre klarte den å løfte?',
      },
      {
        step: 4,
        text: 'Koble fra batteriet — hva skjer med magneten?',
        kid_prompt: 'Forsvant magneten når strømmen forsvant?',
      },
    ],
    science_simple:
      'Når strøm går gjennom tråden, dannes et magnetfelt rundt den. Rundt jernkjernen forsterkes feltet — og sømmen blir en magnet så lenge strømmen går.',
    science_advanced:
      'Ifølge Ampères lov genererer elektrisk strøm et magnetfelt. I en spole forsterkes feltet proporsjonalt med antall viklinger og strømstyrken: B = μ₀·n·I. Jernkjernen magnetiseres fordi dens domener rettes inn av feltet, noe som øker feltstyrken mange ganger. Når strømmen kobles fra, forblir bare en svag restmagnetisme i jernet. Elektromagneter er grunnprinsippet i motorer, transformatorer, høyttalere og MRI-skannere.',
    safety_note: 'Voksen overvåker. Tråden og batteriet kan bli varme — koble fra mellom testene. Aldri stikkontakt.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999974',
    slug: 'saltdeig',
    title: 'Saltdeig — formbart minne',
    summary: 'Mel, salt og vann — og du får en deig som kan formes, tørkes og vare i lang tid.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 25,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Hvetemel', amount: '2 dl', pantry_staple: false },
      { item: 'Bordsalt', amount: '1 dl', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Bakeark', amount: '1 ark', pantry_staple: false },
      { item: 'Ovn (voksen)', amount: '—', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Bland mel og salt, og tilsett vann gradvis til deigen er formbar.',
        kid_prompt: 'Hvorfor er deigen klissete til slutt?',
      },
      {
        step: 2,
        text: 'Elte deigen i 5 minutter — blir den mykere?',
        kid_prompt: 'Hva skjer med deigen når du elter?',
      },
      {
        step: 3,
        text: 'Form deigen til figurer og legg den på bakeark.',
        kid_prompt: 'Hva vil du forme?',
      },
      {
        step: 4,
        text: 'Voksen steker deigen på lav ovn i 2–3 timer — se hvordan den herdes.',
        kid_prompt: 'Hvorfor blir deigen hard i ovnen?',
      },
    ],
    science_simple:
      'Saltdeig er bare mel, salt og vann — men vannet gjør melstivelse og gluten til en formbar masse. Når vannet fordamper i ovnen, stivner den og blir hard.',
    science_advanced:
      'Hvetemel inneholder proteinene glutenin og gliadin, som danner et elastisk glutenettverk når de blandes med vann og eltes. Salt forsterker glutenstrukturen og regulerer hevingen. Under steking (ca. 80–100 °C) gelatiniserer stivelsen — kornene sveller og danner et fast nettverk — mens vannet fordamper. Resultatet er en fast, porøs struktur som kan males og oppbevares i måneder. Saltdeig har blitt brukt i århundreder (fra Tyskland til Russland) nettopp fordi den tåler oppbevaring.',
    safety_note: 'Bare voksen bruker ovn. Deigen inneholder mye salt — ikke spis den. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999975',
    slug: 'stivelse-og-jod',
    title: 'Stivelse påvist med jod',
    summary: 'En dråpe jod på brød, potet og papir — og fargen avslører hvor stivelse finnes.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Jodtinktur (fra apotek)', amount: 'liten flaske', pantry_staple: false },
      { item: 'Potet, brød, ris, pasta', amount: 'hver litt', pantry_staple: false },
      { item: 'Skje eller tallerken', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg små biter av potet, brød, ris og pasta på tallerkenen.',
        kid_prompt: 'Hvilken mat tror du inneholder mest stivelse?',
      },
      {
        step: 2,
        text: 'Drypp jod på hver bit — se på fargeendringen.',
        kid_prompt: 'Hvilken mat ble svart/blå?',
      },
      {
        step: 3,
        text: 'Sammenlign med matvarer uten stivelse (for eks. eple, ost).',
        kid_prompt: 'Hvilken mat endret farge ikke?',
      },
      {
        step: 4,
        text: 'Snakk om: jod-stivelse-komplekset er blåsvart — en klassisk test for stivelse.',
        kid_prompt: 'Hvorfor blir fargen blå?'
      },
    ],
    science_simple:
      'Jod binder seg til stivelsens spiralformede molekyler og danner et blåsvart kompleks. Mat med stivelse blir blå.',
    science_advanced:
      'Stivelse består av to polysakkarider: amylose (lineær, dannet av α-1,4-bindinger) og amylopektin (greinet). Jodmolekyler (I₃⁻/I₅⁻) legger seg inni amyloses spiralformede struktur, noe som absorberer lys i det synlige spekteret — og dermed gir blåsvart farge. Fargens dypde avhenger av kjedens lengde: amylose gir dyp blå, amylopektin gir rødbrun. Testen er standard i matvareanalyse og biologi for påvisning av stivelse.',
    safety_note: 'Jodtinktur kun med voksen. Ikke dri. Jod kan gi flekker på klær — bruk gammelt tøy. Unngå kontakt med øyne.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999976',
    slug: 'barometer-i-glass',
    title: 'Barometer i glass — værvarsel av luft',
    summary: 'Et glass, en ballong og litt tråd — og du kan føle vætrykket endre seg.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Gjennomsiktig glass eller burk', amount: '1 stk', pantry_staple: false },
      { item: 'Liten ballong', amount: '1 stk', pantry_staple: false },
      { item: 'Gummiband eller teip', amount: 'litt', pantry_staple: false },
      { item: 'Trekloss eller linjal (peker)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Stram ballonghuden over glassets åpning og fest med gummiband.',
        kid_prompt: 'Tror du at hudens beveger seg?',
      },
      {
        step: 2,
        text: 'Lim en peker (trekloss) på hudens midten — den skal peke oppover og nedover.',
        kid_prompt: 'Hvorfor legger vi på en peker?',
      },
      {
        step: 3,
        text: 'Se på pekeren morgen og kveld — beveger den seg?',
        kid_prompt: 'Flyttet pekeren seg? Hvilken vei?',
      },
      {
        step: 4,
        text: 'Sammenlign med været: regn kommer når trykket synker — sol når trykket stiger.',
        kid_prompt: 'Hvorfor er lavt trykk forbundet med dårlig vær?',
      },
    ],
    science_simple:
      'Luften vi puster på, har trykk. Når luftens trykk ute endrer seg, buer ballonghuden inn eller utover — og pekeren følger med.',
    science_advanced:
      'Atmosfæretrykket (ca. 1013 hPa ved havnivå) presser mot alle overflater. I et lukket glass med stram hud viser hudens posisjon balansen mellom glassets indre og ytre trykk: synkende ytre trykk (lavtrykk, regn) får huden til å bule utover, stigende trykk (høytrykk, vær) får den til å bule inn. Et slikt barometer (fortolket via pekeren) er en relativ trykkmåler — men trenden (synkende/stigende) er den beste værvarselen.',
    safety_note: 'Ikke knus glass. Hold ballongen borte fra skarpe gjenstander.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999977',
    slug: 'termometer-pa-flaske',
    title: 'Termometer på flaske — varmen som stiger',
    summary: 'En flaske, litt farget vann og et sugerør — og du bygger et termometer.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Glasflaske med trang hals', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
      { item: 'Matfarge', amount: 'noen dråper', pantry_staple: true, staple_key: 'konditorfarge' },
      { item: 'Gjennomsiktig sugerør (eller tynn glassrør)', amount: '1 stk', pantry_staple: false },
      { item: 'Voks eller lim (til å tette)', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll flasken ca. halvfull med farget vann.',
        kid_prompt: 'Hvorfor farger vi vannet?',
      },
      {
        step: 2,
        text: 'Voksen lager hull i lokket, fører sugerøret gjennom og tetter godt.',
        kid_prompt: 'Hvorfor må vi tette godt?',
      },
      {
        step: 3,
        text: 'Sett flasken i varmt vann — se vannet stige i røret.',
        kid_prompt: 'Hva skjer med vannet i røret?',
      },
      {
        step: 4,
        text: 'Merk avstanden på røret — deretter kan du sammenligne med et ordentlig termometer.',
        kid_prompt: 'Virker termometeret ditt?',
      },
    ],
    science_simple:
      'Vann utvides når det blir varmt. I det trange røret blir den lille utvidelsen stor nok til å sees — vannet stiger.',
    science_advanced:
      'Væsker utvides ved oppvarming (termisk ekspansjon) fordi molekylene beveger seg raskere og trenger mer plass. Vannets utvidelseskoeffisient er ca. 0,00021 per °C — liten, men synlig i et svært trangt rør der tverrsnittet er minimalt. I et tradisjonelt termometer kalibreres skalaen mot faste punkter (0 °C og 100 °C). Flasken og røret fungerer som et enkel væsketermometer — samme prinsipp som på klinikken, bare mindre følsomt.',
    safety_note: 'Varmt vann kun med voksen. Glasflasker kan sprekke ved sjokk — ikke hell kokende vann direkte.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T14:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999978',
    slug: 'vindfane',
    title: 'Vindfane — hvilken vei blåser vinden?',
    summary: 'Kartong, en blyant og litt tålmodighet — og du har en vindfane som alltid peker rett.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Kartong', amount: '1 ark', pantry_staple: false },
      { item: 'Blyant eller penn', amount: '1 stk', pantry_staple: false },
      { item: 'Teip eller lim', amount: 'litt', pantry_staple: false },
      { item: 'Kork eller ballong (til å snurre)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Tegn en pil på kartongen og klipp den ut.',
        kid_prompt: 'Hvorfor tegner vi en pil?',
      },
      {
        step: 2,
        text: 'Fest pilen på blyanten slik at den kan snurre fritt.',
        kid_prompt: 'Hva tror du som får pilen til å snurre?',
      },
      {
        step: 3,
        text: 'Stikk blyanten i en potte med jord ute — og se hvilken vei pilen peker.',
        kid_prompt: 'Hvilken vei peker pilen? Blåser vinden dit?',
      },
      {
        step: 4,
        text: 'Lag en skala med åtte vindretninger rundt — og noter hvilken retning vinden kommer fra.',
        kid_prompt: 'Hvilken retning rådet i dag?',
      },
    ],
    science_simple:
      'Vinden presser mot den store halen på pilen — derfor peker spissen bort fra vinden. Vindfanen viser alltid hvor vinden kommer fra.',
    science_advanced:
      'En vindfane er likevekt: når vinden blåser, presses den store overflaten (halen) bakover, og pilens spiss vender inn i vinden. For at fanen skal fungere, må halearealet være større enn spissens areal — ellers tipper den feil. Vindretninger måles i grader eller åtte retninger (N, NE, E ...). I meteorologi sier man at vinden «blåser fra» den retningen fanen peker mot.',
    safety_note: 'Ikke stikk blyanten mot føtter eller ansikt. Voksen hjelper med kartongen.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999979',
    slug: 'rim-og-frost',
    title: 'Rim og frost — når vannet fryser på stedet',
    summary: 'En kald morgen: se på glassruter og gress — og oppdage hvit frost og rim.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Mørke hansker (til å føle)', amount: '1 par', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'En kald morgen: se på glassruter, gress og blader.',
        kid_prompt: 'Ser du noe hvitt eller krystallinsk?',
      },
      {
        step: 2,
        text: 'Bruk lupen: hvordan ser frostkrystallene ut?',
        kid_prompt: 'Hvilke former har krystallene?',
      },
      {
        step: 3,
        text: 'Forsiktig: ta på rim — kjenner du forskjell på is og frost?',
        kid_prompt: 'Hva kjennes rim annerledes enn is?',
      },
      {
        step: 4,
        text: 'Snakk om: rim dannes når vanndamp fryser direkte — uten å bli flytende først.',
        kid_prompt: 'Hvorfor blir det ikke vått først?',
      },
    ],
    science_simple:
      'Når temperaturen er under frysepunktet, kan vanndampen i lufta fryse direkte til iskrystaller — på kalde overflater. Det kalles rim eller frost.',
    science_advanced:
      'Rim dannes ved deposisjon: vanndamp går direkte fra gassform til fast form uten å gå gjennom flytende fase, når overflatetemperaturen er under 0 °C og duggpunktet. Krystallstrukturen (heksagonal, seksarmet) bestemmes av hydrogenbindingene mellom molekylene i is. Rim er usymmetrisk og hvit på grunn av lysspredning i de utallige krystallflatene, i motsetning til blank is. Danning krever vindstille, fuktig vær og klare netter — da kan bakken kjøles raskt under lufttemperaturen.',
    safety_note: 'Gå varsomt — frostete flater er glatte. Ikke spis is eller snø.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999980',
    slug: 'snokristaller',
    title: 'Snøkrystaller — naturens mikrokunst',
    summary: 'Fang en snøfnugg på mørkt papir — og se krystallens seks armer med lup.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Mørkt papir (sort eller mørkeblått)', amount: 'noen ark', pantry_staple: false },
      { item: 'Lup eller forstørrelsesglass', amount: '1 stk', pantry_staple: false },
      { item: 'Handsker (mot kalde hender)', amount: '1 par', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Når det snør: hold det mørke papiret ut i været og fang opp fnugg.',
        kid_prompt: 'Fanget du opp noen snøfnugg?',
      },
      {
        step: 2,
        text: 'Skynd deg inn — og se på papiret med lupen før fnuggene smelter.',
        kid_prompt: 'Hvor mange armer har snøfnuggen?',
      },
      {
        step: 3,
        text: 'Tegn krystallene du ser — er alle like?',
        kid_prompt: 'Er to snøfnugg like?',
      },
      {
        step: 4,
        text: 'Snakk om: formen avhenger av temperatur og fuktighet underveis.',
        kid_prompt: 'Hvorfor er snøkrystaller unike?',
      },
    ],
    science_simple:
      'Hver snøkrystall begynner som vanndamp som fryser til en seksarmet krystall. Underveis samler den på seg mer is — og former seg etter værforholdene.',
    science_advanced:
      'Snø dannes når vanndamp i skyer går direkte til fast form på iskristaller (deposisjon). Krystallens form styres av temperatur og metningsgrad: ved ca. −2 °C dannes nåler, ved −5 °C plater, ved −15 °C stjernedendritter (størst og mest komplekse) og under −25 °C kolonner. Hver krystall følger en unik bane gjennom skyen — derfor er ingen to like. Krystallstrukturen er heksagonal på grunn av vannmolekylene (H₂O) hydrogenbindinger, som danner sekskantet nettverk.',
    safety_note: 'Kle varmt — det kan bli kaldt å stå lenge ute. Ikke pust på papiret eller krystallene.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999981',
    slug: 'dagslys-maling',
    title: 'Dagslysmåling — lengre eller kortere dager?',
    summary: 'Mål solens skygge eller dagslystimer ukedag for ukedag — og se dagen endre seg.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'lite',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Pinner eller steiner (til å markere)', amount: 'noen stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
      { item: 'Ur', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Stikk en pinne i jorden i hagen og marker skyggens spiss.',
        kid_prompt: 'Hvor lang er skyggen nå?',
      },
      {
        step: 2,
        text: 'Mål skyggen samme klokkeslett hver dag — i en uke eller mer.',
        kid_prompt: 'Ble skyggen lengre eller kortere?',
      },
      {
        step: 3,
        text: 'Noter også når det blir mørkt — endrete dagslystiden seg?',
        kid_prompt: 'Ble kveldene mørkere?',
      },
      {
        step: 4,
        text: 'Snakk om: Jordens akse er skrå — derfor endrer dagen seg gjennom året.',
        kid_prompt: 'Hvorfor er sommerdagene lengre?',
      },
    ],
    science_simple:
      'Jorden er skråstilt (23,5 grader). Når Nordhalvkulen heller mot Solen, er dagene lange; når den heller bort, blir de korte.',
    science_advanced:
      'Jordens rotasjonsakse er skrått stilt 23,44° i forhold til banen rundt Solen. Vintersolverv (ca. 21. desember) har Nordhalvkulen skrått bort fra Solen — solen står lavt, skyggene er lange og dagene korte. Sommerolverv (ca. 21. juni) er det motsatt. Solens høyde over horisonten avgjør skyggens lengde. Endringen i dagslys kan beregnes fra sinushøyden: h = arcsin(sin φ·sin δ + cos φ·cos δ·cos H).',
    safety_note: 'Ikke se rett inn i sola. Marker pinnen trygt — ikke i veier.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999982',
    slug: 'vann-temp-i-tid',
    title: 'Vannets temperatur gjennom døgnet',
    summary: 'Mål temperaturen i en bolle vann morgen, middag og kveld — sola varmer, natten kjøler.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Mørk bolle (til å varme opp)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 1 l', pantry_staple: false },
      { item: 'Termometer', amount: '1 stk', pantry_staple: false },
      { item: 'Ur', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll bollen med vann og plasser den ute i hagen.',
        kid_prompt: 'Hvor varm er vannet nå?',
      },
      {
        step: 2,
        text: 'Mål temperaturen morgen, middag og kveld — og noter lesningen.',
        kid_prompt: 'Hva er varmast på døgnet?',
      },
      {
        step: 3,
        text: 'Sammenlign med lufttemperaturen — er vannet varmere eller kaldere?',
        kid_prompt: 'Hvorfor er vannet tregere enn lufta?',
      },
      {
        step: 4,
        text: 'Snakk om: vann har høy varmekapasitet — det tar lang tid å bli varmt og kaldt.',
        kid_prompt: 'Hvorfor er sjøen kald om våren?',
      },
    ],
    science_simple:
      'Vann trenger lang tid på seg å endre temperatur — det har høy varmekapasitet. Derfor er sjøen kald om våren og lunken om høsten.',
    science_advanced:
      'Vann har en høy spesifikk varmekapasitet (4,18 kJ/kg·°C) på grunn av hydrogenbindingene — mye av solenergien går med til å bryte bindinger i stedet for å øke temperaturen. Luften har derimot lav varmekapasitet og endrer seg raskt. Dette gir vann store temperaturregulerende effekter: kystklimaet er mildere enn innlandsklimaet, og sommeren på havet er kjøligere enn på land. Samme prinsipp brukes i varmeanlegg med vannbåren gulvvarme.',
    safety_note: 'Plasser bollen trygt — ikke der den kan velte. Fryservanne kan skade.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999983',
    slug: 'sky-i-et-glass',
    title: 'Sky i et glass — lag din egen sky',
    summary: 'Varmt vann, isbiter og et lokk — og du kan få en sky til å dannes i glasset.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Gjennomsiktig glass med lokk', amount: '1 stk', pantry_staple: false },
      { item: 'Varmt vann (voksen)', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Isbiter', amount: 'noen stk', pantry_staple: false },
      { item: 'Tennstikk (valgfritt, kun voksen)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Hell varmt vann i glasset — ca. 1 cm dypt.',
        kid_prompt: 'Hvorfor varmt vann?',
      },
      {
        step: 2,
        text: 'Voksen plasserer noen isbiter på lokket (eller holder dem over glasset).',
        kid_prompt: 'Hva tror du som skjer?',
      },
      {
        step: 3,
        text: 'Se inn i glasset: dannes det en «sky»?',
        kid_prompt: 'Ser du skyen danne seg?',
      },
      {
        step: 4,
        text: 'Snakk om: varm damp kjøles av isen — og kondenseres som tåke inne i glasset.',
        kid_prompt: 'Hvor kom «skyen» fra?',
      },
    ],
    science_simple:
      'Varmt vann damper. Når dampen møter den kalde luften over isen, kjøles den — og vanndampen blir til små vanndråper: en sky.',
    science_advanced:
      'Skyer dannes når luft kjøles under duggpunktet og vanndampen kondenserer på partikler (kondenskjerner). I glasset: varmt vann fordampet, og den fuktige lufta møtte det kalde luftsjiktet fra isen — temperaturen falt under duggpunktet, og vanndampen ble til små vanndråper (tåke). Uten kondenskjerner (støv, salt, røyk) ville kondensasjonen vært vanskelig — derfor hjelper det å tilsette røyk (for eksempel fra et tennstikk) som kondenskjerner. Samme prosess former jordens skyer, bare på mye større skala.',
    safety_note: 'Varmt vann kun med voksen. Tennstikk kun av voksen — og bare for å vise at røyk kan fungere som kondenskjerner.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999984',
    slug: 'arestids-hjul',
    title: 'Årstids-hjul — naturens kalender',
    summary: 'Lag et hjul med de fire årstidene — og noter hva naturen gjør i hver av dem.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 30,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Kartong eller papp', amount: '2 ark', pantry_staple: false },
      { item: 'Saks', amount: '1 stk', pantry_staple: false },
      { item: 'Farger eller tegneark', amount: '1 sett', pantry_staple: false },
      { item: 'Trekloss eller trepinne (siksak)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Tegn fire skiver i kartong — én for hver årstid.',
        kid_prompt: 'Hvilken årstid er værst? Hva kjennes den på?',
      },
      {
        step: 2,
        text: 'Fargelegg hver skive etter årstiden: vinter, vår, sommer, høst.',
        kid_prompt: 'Hva er typisk for hver årstid?',
      },
      {
        step: 3,
        text: 'Stable skivene og fest med en trekloss — snurr dem.',
        kid_prompt: 'Hvilken årstid kommer først?',
      },
      {
        step: 4,
        text: 'Bruk hjulet: noter hva du ser i naturen hver måned — og sammenlign med neste år.',
        kid_prompt: 'Gjenkjenner du naturens rytme?',
      },
    ],
    science_simple:
      'Jorden går rundt Solen på ett år, og aksen er skrå — derfor følger dagene og temperaturene en fast rytme: fire årstider.',
    science_advanced:
      'Årstidene skyldes Jordens akse på 23,44° i forhold til banen rundt Solen. Når Nordhalvkulen er vendt mot Solen (sommer), er solens høyde stor og dagene lange; når den er vendt bort (vinter), er det motsatt. Likevel er ikke sommervarmen størst ved sommerolverv — hav og land har varmekapasitet, og varmest er typisk uker etter. Årstidene er derfor både en astronomisk og en termisk prosess.',
    safety_note: 'Voksen bruker saks. Ikke bruk trekloss med spisse kanter mot barn under 3.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999985',
    slug: 'fuglemate',
    title: 'Fuglemate — lag fuglemate til vinteren',
    summary: 'Frø, frukt og talg i en pipe — og du har lagd fuglemater som fuglene kommer tilbake til.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'vaer_og_natur',
    materials: [
      { item: 'Fôr til fugler (frø, nøtter, talg)', amount: 'en neve', pantry_staple: false },
      { item: 'Ananas eller appelsin (gammel)', amount: '1 stk', pantry_staple: false },
      { item: 'Slynge eller snor', amount: '1 stk', pantry_staple: false },
      { item: 'Kniv (voksen)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Voksen lager et hull i ananasen eller frukten — til snoren.',
        kid_prompt: 'Hvorfor lager vi et hull?',
      },
      {
        step: 2,
        text: 'Fordel fuglematen på overflaten — eller stikk inn frø og nøtter.',
        kid_prompt: 'Hvilken mat liker fuglene best?',
      },
      {
        step: 3,
        text: 'Bund snoren og heng materen trygt ute — ikke for nær vinduet.',
        kid_prompt: 'Hvor henger vi materen?',
      },
      {
        step: 4,
        text: 'Observer i noen dager: hvilke fugler kommer, og når?',
        kid_prompt: 'Hvilken fugl kom først?',
      },
    ],
    science_simple:
      'Om vinteren er maten knapp. Ved å legge ut mat, kan fuglene overleve kulden — og de kommer tilbake år etter år.',
    science_advanced:
      'Fugler må forbrenne mye energi for å holde kroppstemperaturen (40–42 °C) om vinteren. Frøene og nøttene er rike på fett, som gir nesten dobbelt så mye energi per gram som protein. Fugler kan lære seg hvor mat finnes og vender tilbake — derfor blir fuglematning fast tradisjon i mange husstander. Hensyn: unngå salt, søt mat og muggen mat, og plasser materen trygt (borte fra katter og vind).',
    safety_note: 'Voksen lager hull og bruker kniv. Unngå salt og søt mat. Hold materen ren — muggen mat kan skade fugler.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999986',
    slug: 'sopeballer',
    title: 'Brødboller — avfallsfri mat',
    summary: 'Lag brødboller av brødrester — og lær at «avfall» kan bli middag.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 20,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Gammel brød eller rugbrod', amount: 'ca. 4 skiver', pantry_staple: false },
      { item: 'Melk', amount: 'ca. 1 dl', pantry_staple: true, staple_key: 'melk' },
      { item: 'Egg', amount: '1 stk', pantry_staple: false },
      { item: 'Løk og urter (rester)', amount: 'litt', pantry_staple: false },
      { item: 'Smør (til steking)', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg brødet i melk — la det trekke litt.',
        kid_prompt: 'Hvorfor bløtlegger vi brødet?',
      },
      {
        step: 2,
        text: 'Rør inn egg, hakket løk og urter.',
        kid_prompt: 'Hva kan du bruke i deigen?',
      },
      {
        step: 3,
        text: 'Form deigen til små boller og stek dem i smør til de er gylne.',
        kid_prompt: 'Hvorfor steker vi dem?',
      },
      {
        step: 4,
        text: 'Snakk om: gammelt brød er ikke avfall — det kan bli til ny mat.',
        kid_prompt: 'Hva kan du lage av rester?',
      },
    ],
    science_simple:
      'Gammelt brød er fortsatt næringsrikt. Når det mykes i melk, blir det en god base for egg og urter — og maten kan redde seg fra søppelen.',
    science_advanced:
      'Matavfall utgjør ca. en tredel av husholdningens avfall i vestlige land. Gammelt brød kan omgjøres til nye produkter: smuler, panering, brødkrummer og brødboller. Melken mykgjør brødet (stivelse gelatiniseres ved fuktighet og varme), og eggets protein koagulerer under steking — det binder deigen sammen. Reduksjon av matavfall reduserer CO₂-utslipp, fordi matavfall i deponi produserer metan (CH₄), en sterk klimagass.',
    safety_note: 'Voksen står for varm plate og stekeolje. Allergisjekk (egg, melk, glutin). Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999987',
    slug: 'kanel-og-pepper',
    title: 'Kanel og pepper — naturens frøspredere',
    summary: 'Se hvordan kanel og pepper «spyr» frøene sine — og lær at planter har listige spredemetoder.',
    age_min: 3,
    age_max: 8,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Kanelstang', amount: '1 stk', pantry_staple: false },
      { item: 'Pepperkvern (eller hel pepper)', amount: '1 stk', pantry_staple: false },
      { item: 'Hvit tallerken', amount: '1 stk', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Se nøye på kanelstangen — hva lukter den?',
        kid_prompt: 'Hvorfor lukter kanel godt?',
      },
      {
        step: 2,
        text: 'Knus en kanelstang forsiktig over tallerkenen — ser du frøene?',
        kid_prompt: 'Så du frø i kanelen?',
      },
      {
        step: 3,
        text: 'Kvern pepper over tallerkenen — sammenlign frøene.',
        kid_prompt: 'Er pepperfrøene like kanelfrø?',
      },
      {
        step: 4,
        text: 'Snakk om: planter bruker vind, dyr, vann og eksplosjon til å spre frøene sine.',
        kid_prompt: 'Hvilken spredemetode er mest listig?',
      },
    ],
    science_simple:
      'Kanel og pepper er frø fra planter. Planterne har lært seg å spre frøene sine — med vind, dyr, vann eller kraftige smell.',
    science_advanced:
      'Plantenes spredemetoder er tilpasset miljøet: vindspredning (litte, hårete frø), dyrespredning (frø som kleber til pels, eller spises og skilles ut som gjødsel), vannspredning (frø som flyter, som kokosnøtt) og eksplosjon (frø som skytes ut fra belger, for eksempel erteslekten). Kanelfrø er små og lette — ideelle for vindspredning. Pepper er tørkede, umodne frukter fra klatreplanten pipér (Piper nigrum).',
    safety_note: 'Ikke spis kanelstangen eller pepper fra eksperimentet. Hold frø unna små barn.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999988',
    slug: 'eple-modning',
    title: 'Eple-modning — gass som modner frukt',
    summary: 'Eple i en pose med et modent eple — modningen går raskere. Hvorfor?',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Modent eple', amount: '1 stk', pantry_staple: false },
      { item: 'Umodent eple eller banan', amount: '1 stk', pantry_staple: false },
      { item: 'Papirpose', amount: '1 stk', pantry_staple: false },
      { item: 'Lukket pose (til sammenligning)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg det umodente eplet (eller bananen) i posen med det modente eplet.',
        kid_prompt: 'Hva tror du som skjer?',
      },
      {
        step: 2,
        text: 'Lukk posen og plasser den romtemperert — ikke i sol.',
        kid_prompt: 'Hvorfor ikke i sol?',
      },
      {
        step: 3,
        text: 'Sjekk etter noen dager: er det umodente eplet modnet?',
        kid_prompt: 'Ble eplet mykere?',
      },
      {
        step: 4,
        text: 'Snakk om: modent frukt avgir etylen (C₂H₄) — en gass som modner andre frukter.',
        kid_prompt: 'Hvorfor modner epler andre frukter?',
      },
    ],
    science_simple:
      'Modent frukt slipper ut etylen — en usynlig gass som får frukt til å modnes. Legg et modent eple sammen med umodne, så modner de raskere.',
    science_advanced:
      'Etylen (C₂H₄) er et plantehormon som starter modningsprosessen i klimakteriske frukter. Etylen øker cellenes omsetning: stivelse omdannes til sukker, fruktens fasthet minsker (pektin brytes ned), klorofyll brytes ned (grønt blir gult) og aroma øker. Bananer, epler, avokado og tomater produserer mye etylen — derfor modner de seg raskt når de lagres sammen. Å oppbevare frukt adskilt eller i kjøleskap bremser prosessen.',
    safety_note: 'Ikke spis frukt fra eksperimentet hvis den har mugnet. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999989',
    slug: 'urter-i-vinduet',
    title: 'Urter i vinduet — din egen urtehage',
    summary: 'Noen frø i en potte — og du har din egen urtehage på vinduskarmen.',
    age_min: 3,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Potte eller gjenvunnet beholder', amount: '1 stk', pantry_staple: false },
      { item: 'Jord (plantejord eller urtejord)', amount: 'ca. 1 l', pantry_staple: false },
      { item: 'Urtefrø (gresskar, persille, basilikum)', amount: '1 pose', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll potten med jord — ikke helt til kanten.',
        kid_prompt: 'Hvorfor ikke fylle helt?',
      },
      {
        step: 2,
        text: 'Strø frøene jevnt og dekk dem med et tynt lag jord.',
        kid_prompt: 'Hvor dypt skal frøene ligge?',
      },
      {
        step: 3,
        text: 'Vann forsiktig — ikke for mye, eller frøene drukner.',
        kid_prompt: 'Hvor mye vann trengs?',
      },
      {
        step: 4,
        text: 'Plasser potten lyst (ikke direkte sol) — og vent på spiring.',
        kid_prompt: 'Hvor lang tid tar spiring?',
      },
    ],
    science_simple:
      'Frøet har alt den unge planten trenger: en ferdig plante og en matpakke. Vann, varme og luft vekker det til live — røttene går ned, skuddet opp.',
    science_advanced:
      'Spiring krever vann (imbibisjon), oksygen og riktig temperatur. Enzymer bryter ned lagrede næringsstoffer (stivelse til sukker) som gir energi til skuddet. Grunnprinsippet: radikellen vokser nedover etter tyngdekraften (geotropisme), skuddet oppover etter lys (fototropisme). Lys er også signal: fytochromer styrer når spiring skal skje — derfor spirer frø først om våren. Urtehager gir både læring og ferske urter.',
    safety_note: 'Vann ikke for mye — stående vann kan rågne frø. Bruk rene potter. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T15:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999990',
    slug: 'gjaer-i-temp',
    title: 'Gjær og temperatur — hva liker gjæren?',
    summary: 'Gjær, vann og sukker i tre glass — varmt, lunkent og kaldt — og du ser hva som bobler.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Tørkegjær', amount: '1 pk', pantry_staple: false },
      { item: 'Vann (varmt, lunkent, kaldt)', amount: '3 dl', pantry_staple: false },
      { item: 'Sukker', amount: '1 ts', pantry_staple: false },
      { item: 'Tre like glass', amount: '3 stk', pantry_staple: false },
      { item: 'Termometer', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Lag tre like blandinger: gjær, sukker og vann — ett varmt, ett lunkent, ett kaldt.',
        kid_prompt: 'Hvilket glass tror du som bobler mest?',
      },
      {
        step: 2,
        text: 'Mål temperaturen i hvert glass — noter.',
        kid_prompt: 'Hva er temperaturen i hvert glass?',
      },
      {
        step: 3,
        text: 'Vent 15–20 minutter — hvilket glass bobler mest?',
        kid_prompt: 'Hvorfor bobler gjæren?',
      },
      {
        step: 4,
        text: 'Snakk om: gjær er levende — den spiser sukker og puster ut CO₂.',
        kid_prompt: 'Hvorfor er gjær varmere enn sukker?',
      },
    ],
    science_simple:
      'Gjær er levende encellede sopp. De spiser sukker og avgir CO₂ (karbondioksid) og varme — derfor bobler glasset, og det kan bli varmt.',
    science_advanced:
      'Gjær (Saccharomyces cerevisiae) utfører anaerob respiration (fermentering): sukker omdannes til etanol og CO₂, med energi (ATP) som biprodukt. Optimal temperatur er 30–38 °C; over 50 °C dør cellene, under 10 °C går prosessen nesten i stå. CO₂-en som dannes, er grunnen til at brød hever seg. I varmen produserer gjæren også metabolsk varme — derfor kan deigen bli varmere i løpet av hevingen.',
    safety_note: 'Bruk ikke for varmt vann (dreper gjæren). Ikke dri blandingen. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999991',
    slug: 'lavendel-pose',
    title: 'Lavendel-pose — naturlig deodorant',
    summary: 'Tørket lavendel i en pose — og du har en naturlig deodorant til skapet.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Tørket lavendel', amount: 'en neve', pantry_staple: false },
      { item: 'Liten pose i bomull (eller silke)', amount: '1 stk', pantry_staple: false },
      { item: 'Snor eller strikk', amount: '1 stk', pantry_staple: false },
      { item: 'Nål (til å sy posen)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Se på lavendelen — dufter den godt?',
        kid_prompt: 'Hvorfor dufter lavendel?',
      },
      {
        step: 2,
        text: 'Voksen syr posen — ikke helt ferdig.',
        kid_prompt: 'Hvorfor ikke sy hele posen?',
      },
      {
        step: 3,
        text: 'Fyll posen med tørket lavendel og bind den igjen.',
        kid_prompt: 'Hvor skal vi legge posen?',
      },
      {
        step: 4,
        text: 'Plasser i skapet — og lukk etter en uke. Dufter det fortsatt?',
        kid_prompt: 'Hvor lenge varer duften?',
      },
    ],
    science_simple:
      'Lavendel inneholder eteriske oljer — flyktige stoffer som fordamper sakte. Duften sprer seg gjennom luften og holder insekter unna.',
    science_advanced:
      'Eteriske oljer i lavendel (hovedsakelig linalool og linalylacetat) er flyktige organiske forbindelser som fordamper ved romtemperatur. Molekylene spres i luften og bindes til luktreseptorene i nesen. Lavendelolje har også dokumentert insektavvisende effekt mot møll — derfor henger tørket lavendel i skap. Duftintensiteten avtar etter hvert som oljene fordamper; en pose kan gjenoppfriskes ved å knuse litt lavendel.',
    safety_note: 'Voksen syr posen. Unngå kontakt med øyne. Ikke spis lavendelen.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999992',
    slug: 'vannplanter',
    title: 'Vannplanter — oksygen fra undersiden',
    summary: 'Elodea i vann i sola — og du kan se oksygenboblene danne seg fra bladene.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Vannplante (elodea eller lignende)', amount: '1 stk', pantry_staple: false },
      { item: 'Glasburke med vann', amount: '1 stk', pantry_staple: false },
      { item: 'Solfylt sted', amount: '—', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Plasser vannplanten i glasset med vann.',
        kid_prompt: 'Hvorfor legger vi planten i vann?',
      },
      {
        step: 2,
        text: 'Sett glasset i sola — se nøye på bladene.',
        kid_prompt: 'Ser du noe på bladene?',
      },
      {
        step: 3,
        text: 'Bobler! Hvilken side produserer oksygen?',
        kid_prompt: 'Hvorfor produserer bladene oksygen?',
      },
      {
        step: 4,
        text: 'Snakk om: vannplanter produserer oksygen via fotosyntese — og det er luften vi puster.',
        kid_prompt: 'Hvorfor er oksygen viktig for oss?',
      },
    ],
    science_simple:
      'Planter lager egen mat av lys, vann og CO₂ — og puster ut oksygen. Undervannsplanter lever bare i vannet, derfor ser du boblene direkte.',
    science_advanced:
      'Fotosyntese: 6CO₂ + 6H₂O + lysenergi → C₆H₁₂O₆ + 6O₂. I undervannsplanter som elodea, produseres oksygen som bobler synlig på bladoverflaten (spesielt fra spalteåpningene på bladene). Lysintensitet og CO₂-tilgang styrer hastigheten — derfor ser du flest bobler i sterkt lys. Eksperimentet er et klassisk bevis på at planer produserer oksygen, og at fotosyntese krever lys.',
    safety_note: 'Vannplanter er ikke mat — ikke spis. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999993',
    slug: 'bladsnor',
    title: 'Bladårer — årene i et blad',
    summary: 'Et blad, litt vann og farge — og du kan se årenettet i bladet.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Ferske blade', amount: '3–5 stk', pantry_staple: false },
      { item: 'Bok eller tyngde (til å presse)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
      { item: 'Papir (hvit eller farget)', amount: 'noen ark', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg bladene mellom to ark papir og press med en bok.',
        kid_prompt: 'Hvorfor presser vi bladene?',
      },
      {
        step: 2,
        text: 'Vent noen dager — bladene blir flate og tørre.',
        kid_prompt: 'Hvorfor blir bladene tørre?',
      },
      {
        step: 3,
        text: 'Se på det tørre bladet mot lyset — hva ser du i årene?',
        kid_prompt: 'Hva ser du i bladårene?',
      },
      {
        step: 4,
        text: 'Snakk om: årene transporterer vann og næring — og gir bladet form.',
        kid_prompt: 'Hva gjør årene i bladet?',
      },
    ],
    science_simple:
      'Hvert blad har et nettverk av årer — «veier» som fører vann opp og næring ut. Årene er bladets transportsystem og gir støtte.',
    science_advanced:
      'Bladårene består av kar (xylem og phloem): xylem transporterer vann og mineraler fra røttene til bladet, phloem transporterer sukker fra bladene til resten av planten. Årenes nettverk gir også mekanisk støtte. Åremønsteret (nettsåre vs. paralleltsåre) er diagnostisk: tofrøbladede planter har nettsåre, enfrøbladede planter har parallelle årer. Årene er også viktige for gassutveksling — de står i forbindelse med spalteåpningene på undersiden.',
    safety_note: 'Ikke spis bladene (mange blader er giftige). Vask hender etterpå.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:15:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999994',
    slug: 'bladkromatografi',
    title: 'Bladkromatografi — gjemte farger i bladene',
    summary: 'Knus blade med sprit — og fargene i bladet skilles ad i fargestriper.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 25,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'biologi',
    materials: [
      { item: 'Ferske grønne blade', amount: '3–5 stk', pantry_staple: false },
      { item: 'Sprit (husholdningssprit)', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Kaffefilter eller silkepapir', amount: 'strimler', pantry_staple: false },
      { item: 'Glass eller kopp', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Knus bladene med sprit i glasset — la blandingen stå litt.',
        kid_prompt: 'Hvilken farge får du?',
      },
      {
        step: 2,
        text: 'Snu en strippe med kaffefilter i blandingen — spritten klatrer oppover.',
        kid_prompt: 'Ser du fargene bevege seg?',
      },
      {
        step: 3,
        text: 'Når spritten har nådd toppen: se på stripen — hva ser du?',
        kid_prompt: 'Hvor mange fargestriper ser du?',
      },
      {
        step: 4,
        text: 'Snakk om: kromatografi skiller fargestoffene etter hvor fort de følger spritten.',
        kid_prompt: 'Hvilken farge fulgte med spritten?',
      },
    ],
    science_simple:
      'Bladene inneholder flere fargestoffer — grønt (klorofyll), gult (karotenoider) og rødt (antocyaner). Spritten løser dem, og de skiller seg ad når den renner oppover filteret.',
    science_advanced:
      'Kromatografi er en separasjonsteknikk: stoffer følger den mobile fasen (spritten) ulikt avhengig av løselighet og adsorpsjon til den stasjonære fasen (papiret). Klorofyll a og b, karotenoider og xanthophyller har ulik polarisitet og følger derfor ulikt. Bladet inneholder også andre pigmenter — antocyaner (rød/fiolett) og betanin — som kan skimtes. Teknikken er standard i kjemi og biologi for analyse av fargestoffer.',
    safety_note: 'Sprit er brannfarlig — bruk ikke åpen ild. Voksen overvåker. Ikke dri blandingen.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:20:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999995',
    slug: 'barsnaal',
    title: 'Barsnål vs. løv — to måter å leve på',
    summary: 'En barsnål og et løv — hvorfor velger trærne ulike blader?',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'biologi',
    materials: [
      { item: 'Barsnål (furu, gran)', amount: 'noen stk', pantry_staple: false },
      { item: 'Løv (bjørk, lønn)', amount: 'noen stk', pantry_staple: false },
      { item: 'Lup (valgfritt)', amount: '1 stk', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Sammenlign barsnål og løv: form, størrelse, lukt.',
        kid_prompt: 'Hva er forskjell på nålene og bladene?',
      },
      {
        step: 2,
        text: 'Rull en nål forsiktig mellom fingrene — kjenner du forskjell?',
        kid_prompt: 'Hva kjenner du på nålen?',
      },
      {
        step: 3,
        text: 'Bruk lupen: se på overflaten — er den voksaktig?',
        kid_prompt: 'Hvorfor er barsnålen voksaktig?',
      },
      {
        step: 4,
        text: 'Snakk om: nålene er tilpasset kaldt og tørt vær — løvene til fuktig sommer.',
        kid_prompt: 'Hvorfor velger trærne ulike blader?',
      },
    ],
    science_simple:
      'Barsnåler er små og voksbelagte for å unngå vanntap om vinteren. Løv er store og tynne for å fange mest mulig lys om sommeren.',
    science_advanced:
      'Tilpasninger til klima former bladenes form. Barsnåler (nåletrær) er små og har voksaktig kutikula og tynne cellemurer — de minimerer fordamping og tåler frost. Løvtrær har brede blader med spalteåpninger (stomata) for gassutveksling, og feller bladene om høsten for å unngå vannstress om vinteren. Barsnåler kan foreta fotosyntese året rundt, fordi de ikke trenger å bygge nytt bladverk hvert år.',
    safety_note: 'Ikke spis nåler eller blade. Unngå nåler fra barsområder — de kan irritere huden. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:25:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999996',
    slug: 'eple-brun',
    title: 'Hvorfor blir eplet brunt?',
    summary: 'Skjær et eple — og se det brune i lufta. Sitron kan stanse det.',
    age_min: 5,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Eple', amount: '1 stk', pantry_staple: false },
      { item: 'Sitron', amount: '1 stk', pantry_staple: false },
      { item: 'Messer', amount: '2 stk', pantry_staple: false },
      { item: 'Tallerken', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Skjær eplet i to — én halvdel får sitron, den andre ikke.',
        kid_prompt: 'Hvorfor skjærer vi eplet?',
      },
      {
        step: 2,
        text: 'Drypp sitron på den ene halvdelen.',
        kid_prompt: 'Hvorfor tror du sitronen virker?',
      },
      {
        step: 3,
        text: 'Sjekk etter en halvtime: hvilken halvdel er brun?',
        kid_prompt: 'Hvilken del ble brun?',
      },
      {
        step: 4,
        text: 'Snakk om: enzymer i eplet reagerer med oksygen i lufta — det kalles enzymatisk brunming.',
        kid_prompt: 'Hvorfor blir eplet brunt?',
      },
    ],
    science_simple:
      'Når eplet skjæres, kommer cellene i kontakt med oksygen. Enzymer (polyfenoloksidaser) reagerer med stoffer i fruktkjøttet — og danner brune stoffer. Sitronsyren bremser enzymene.',
    science_advanced:
      'Enzymatisk brunming: polyfenoloksidaser (PPO) oksiderer fenolforbindelser i fruktkjøttet til kinoner, som polykondenseres til brune melaniner. Syre (sitronsyre, C₆H₈O₇) senker pH og hemmer PPOs aktivitet — derfor virker sitron. Askorsyre (vitamin C) er også en antioksidant som reduserer kinoner tilbake. Varmbehandling (pastørisering) denaturerer enzymet og stanser brunmingen helt.',
    safety_note: 'Voksen står for kniv. Ikke spis eplet fra eksperimentet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:30:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999997',
    slug: 'potet-i-ovn',
    title: 'Potet i ovn — hvor mye vann er en potet?',
    summary: 'Vei en potet, stek den, vei igjen — og mål hvor mye vann som forsvant.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Potet (ca. 200 g)', amount: '1 stk', pantry_staple: false },
      { item: 'Vekt (kjøkkenvekt)', amount: '1 stk', pantry_staple: false },
      { item: 'Ovn', amount: '—', pantry_staple: false },
      { item: 'Ur', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Vei poteten før steking — noter vekten.',
        kid_prompt: 'Hvor mye veier poteten?',
      },
      {
        step: 2,
        text: 'Voksen steker poteten i ovn i ca. 1 time.',
        kid_prompt: 'Hvorfor steker vi poteten?',
      },
      {
        step: 3,
        text: 'Vei den ferdige poteten — hva skjedde med vekten?',
        kid_prompt: 'Ble poteten lettere?',
      },
      {
        step: 4,
        text: 'Snakk om: vannet fordamper under steking — poteten består nesten av vann.',
        kid_prompt: 'Hvor mye vann inneholder en potet?',
      },
    ],
    science_simple:
      'En potet består av ca. 75–80 % vann. Under steking fordamper vannet, og poteten blir lettere — men stoffene i poteten er fortsatt der.',
    science_advanced:
      'Vannets fordamping fra potetens overflate er en avkjølingsprosess (fordampingskjøling). Vektreduksjonen gir en indikator på vanninnholdet: hvis en potet på 200 g mister 40 g, inneholdt den ca. 20 % vann — men resten av massen (stivelse, fiber, sukker) er fortsatt der. I ovnen ved ca. 180 °C fjerner den varme luften vann; stivelsen gelatiniseres og blir lettere tilgjengelig for fordøyelsen.',
    safety_note: 'Bare voksen bruker ovn. Poteten er varm — bruk hansker.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:35:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999998',
    slug: 'vann-vekt',
    title: 'Vannets vekt — 1 liter = 1 kilo?',
    summary: 'Mål vekten av 1 liter vann — og oppdag at 1 liter vann veier 1 kilo.',
    age_min: 7,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Kjøkkenvekt', amount: '1 stk', pantry_staple: false },
      { item: 'Målekopp (1 l)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: '1 l', pantry_staple: false },
      { item: 'Notatbok', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Vei en tom kopp — noter vekten.',
        kid_prompt: 'Hva veier koppen?',
      },
      {
        step: 2,
        text: 'Fyll koppen med 1 liter vann og vei igjen.',
        kid_prompt: 'Hva veier koppen med vann?',
      },
      {
        step: 3,
        text: 'Trekk koppen fra — hva veier vannet alene?',
        kid_prompt: 'Veier 1 liter vann 1 kilo?',
      },
      {
        step: 4,
        text: 'Gjenta med 1/2 liter — er forholdet alltid det samme?',
        kid_prompt: 'Hvorfor er 1 liter alltid 1 kilo?',
      },
    ],
    science_simple:
      'Vann har en tetthet på 1 kg per liter — derfor veier 1 liter vann ca. 1 kilo.',
    science_advanced:
      'Tetthet er masse per volum: ρ = m/V. For vann er ρ ≈ 1,000 kg/l ved 4 °C — nesten nøyaktig 1 kg/l, fordi kilogram opprinnelig ble definert ut fra vannets masse. Ved andre temperaturer endrer tettheten seg litt (varmt vann er litt lettere). Dette prinsippet brukes i hydrometre, i båter (Arkimedes’ prinsipp) og i kjemi for å kontrollere løsninger. Vannets høye varmekapasitet og tetthet er også grunnen til at vann har stor betydning for klima og vær.',
    safety_note: 'Tørk gulv umiddelbart — vann kan være glatt. Bruk ren beholder.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:40:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-999999999999',
    slug: 'maaling-med-kopp',
    title: 'Måling med kopp — hvor mye er en teskje?',
    summary: 'Bruk måleskjeer til å oppdage hvor mye — og lær at måling er vitenskapens grunnlag.',
    age_min: 5,
    age_max: 9,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Måleskjeer (ts, ss, dl, l)', amount: '1 sett', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
      { item: 'Ris eller mel (til fylling)', amount: 'litt', pantry_staple: false },
      { item: 'Gjennomsiktige kopper', amount: 'noen stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll en teskje med ris — hvor mye er en teskje?',
        kid_prompt: 'Hvor mye ris er en teskje?',
      },
      {
        step: 2,
        text: 'Sammenlign: 1 ss = 3 ts? 1 dl = 10 cl?',
        kid_prompt: 'Hvor mange teskjeer er en spiseskje?',
      },
      {
        step: 3,
        text: 'Mål opp 1 dl vann i en kopp — hva ser du?',
        kid_prompt: 'Hvor mye er 1 dl?',
      },
      {
        step: 4,
        text: 'Snakk om: vitenskapelige eksperimenter krever nøyaktige mål — ellers stemmer ikke resultatet.',
        kid_prompt: 'Hvorfor er måling viktig?',
      },
    ],
    science_simple:
      'Måleskjeer er vitenskapens verktøy: de gjør det mulig å gjenta et forsøk nøyaktig. Ulike skjeer gir ulike mengder — derfor bruker vi standardmål.',
    science_advanced:
      'Nøyaktig måling er grunnlaget for reproduksjon i vitenskapen. Standardmålenheter (liter, milliliter, gram) ble innført for å gjøre forsøk sammenlignbare. For væsker leses volumet i øyehøyde, ved flaten i menisken; for faste stoffer kan tettheten variere, derfor veies de oftest. I laboratoriet bruker man pipetter, buretter og måleglass med ulik nøyaktighet — et måleglass har større unøyaktighet enn en pipett.',
    safety_note: 'Tørk spill. Ikke dri blandingen fra eksperimentet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:45:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-9999999991000',
    slug: 'karamellisering',
    title: 'Karamellisering — sukker som forandres',
    summary: 'Varmt sukker endrer farge og smak — og du får se en kjemisk reaksjon i hverdagen.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Raffinert sukker', amount: 'ca. 2 ss', pantry_staple: false },
      { item: 'Stekkepanne (tykk bunn)', amount: '1 stk', pantry_staple: false },
      { item: 'Trikkepinne eller skje', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'litt', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Varm pannen på medium varme — hell sukkeret i et tynt lag.',
        kid_prompt: 'Hva skjer med sukkeret?',
      },
      {
        step: 2,
        text: 'Se på fargeendringen: fra hvitt til gyllent til brunt.',
        kid_prompt: 'Hvilken farge får sukkeret?',
      },
      {
        step: 3,
        text: 'Varsel: sukkeret er ekstremt varmt — rør ikke, og ikke lukk ansiktet over pannen.',
        kid_prompt: 'Hvorfor må vi være forsiktige?',
      },
      {
        step: 4,
        text: 'Snakk om: karamellisering er sukker som brytes ned av varme — en kjemisk reaksjon.',
        kid_prompt: 'Hva kalles prosessen?',
      },
    ],
    science_simple:
      'Når sukker varmes, brytes molekylene ned og får ny farge, ny lukt og ny smak — karamell. Prosessen kalles karamellisering.',
    science_advanced:
      'Karamellisering er en termisk nedbrytning av karbohydrater (sukrose → glukose + fruktose), fulgt av polykondensasjon og dehydrering. Ved ca. 160–180 °C dannes smaksforbindelser som diacetyl (smøraktig), maltol (karamellaktig) og brune melanoidiner (farge). En lignende reaksjon (Maillard-reaksjon) skjer mellom sukker og proteiner i mat som kaffe og brød. For lenge på varmen gir forbrenning (karbon).',
    safety_note: 'Kun voksen bruker varm panne. Sukkeret er 160 °C+ — aldri rør eller lukk over. Ha vann klart ved brannfare. Aldri la barn alene med varm panne.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:50:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-9999999991001',
    slug: 'sopeboble-lab',
    title: 'Sopeboble-lab — hvilken oppskrift gir størst?',
    summary: 'Test ulike oppskrifter for såpebobler — og finn den som gir størst og mest holdbare bobler.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 25,
    mess_level: 'mye',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Oppvaskmiddel', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Vann', amount: '4 dl', pantry_staple: false },
      { item: 'Sukker (valgfritt)', amount: '1 ss', pantry_staple: false },
      { item: 'Glycerol (valgfritt)', amount: '1 ss', pantry_staple: false },
      { item: 'Boblestaver eller tråd (til løkker)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Lag basis-oppskrift: vann og såpe — rør forsiktig (ikke skum).',
        kid_prompt: 'Hvorfor må vi røre forsiktig?',
      },
      {
        step: 2,
        text: 'Test med sukker eller glycerol — hva skjer med boblene?',
        kid_prompt: 'Ble boblene sterkere?',
      },
      {
        step: 3,
        text: 'Mål: hvor store ble boblene? Hvor lenge holdt de?',
        kid_prompt: 'Hvilken oppskrift ga størst boble?',
      },
      {
        step: 4,
        text: 'Snakk om: overflatens spenning og fortykkelse avgjør boblenes levetid.',
        kid_prompt: 'Hvorfor holder noen bobler lengre?',
      },
    ],
    science_simple:
      'Såpemolekyler senker overflatens spenning — da kan huden strekkes uten å sprekke. Sukker og glycerol fortykker huden, og boblene varer lengre.',
    science_advanced:
      'Såpemolekyler er amfifile: den hydrofile hode sitter i vannet, den hydrofobe halen peker utover mot luften. Dette senker overflatens spenning fra ca. 72 mN/m til ca. 25–30 mN/m. I såpehinnen (vann + såpe) holder overflatespenningen hinnen sammen, mens fortykkelsesmidler (sukker, glycerol) reduserer fordamping og gir huden tid til å «helbrede seg». Boblene brister når tyngden overvinner spenningen, eller huden tørker ut.',
    safety_note: 'Ikke dri såpevann. Tørk spill umiddelbart — såpe kan være glatt.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T16:55:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-9999999991002',
    slug: 'kasein-plast',
    title: 'Kasein-plast — plast av melk',
    summary: 'Melk og eddik — og du kan forme din egen plast av melkeproteinet kasein.',
    age_min: 8,
    age_max: 10,
    prep_time_mins: 15,
    active_time_mins: 30,
    mess_level: 'mye',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Melk (hel)', amount: 'ca. 2 dl', pantry_staple: true, staple_key: 'melk' },
      { item: 'Eddik', amount: 'ca. 2 ss', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Si (fra ost eller smør)', amount: '1 stk', pantry_staple: false },
      { item: 'Kjøkkenhåndkle (til å tørke)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Varm melken (voksen) til den er varm, men ikke kokende.',
        kid_prompt: 'Hvorfor varmer vi melken?',
      },
      {
        step: 2,
        text: 'Tilsett eddik under omrøring — hva skjer?',
        kid_prompt: 'Ser du klumper danne seg?',
      },
      {
        step: 3,
        text: 'Sil væsken fra klumpene (kasein) og skyll.',
        kid_prompt: 'Hva siler du bort?',
      },
      {
        step: 4,
        text: 'Form kaseinmassen til små figurer og la dem tørke i et døgn.',
        kid_prompt: 'Ble figurene harde?',
      },
    ],
    science_simple:
      'Melk inneholder proteinet kasein. Når syre (eddik) tilsettes, felles kasein ut — som kan formes og herde til en enkel plast.',
    science_advanced:
      'Kasein forekommer i melk som miceller — proteinklynger stabilisert av kalsiumfosfat. Ved senking av pH (eddik, syre) nøytraliseres micellenes ladning, og kasein felles ut som et fast stoff. Den utfelte kaseinen kan valses og formes; når vannet fordamper, herder materialet til en hornlignende plast (kaseinplast). Historisk ble kaseinplast brukt til knapper og smykker på 1800-tallet — en av de eldste plastene.',
    safety_note: 'Varm melk kun med voksen. Ikke spis kaseinmassen. Vask hender.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T17:00:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-9999999991003',
    slug: 'tann-og-eddik',
    title: 'Tennene og eddiken — hva gjør syre mot emalje?',
    summary: 'Egg i eddik og cola — og se hva syren gjør mot skall (emalje).',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 10,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: 'Kokt egg (med skall)', amount: '2 stk', pantry_staple: false },
      { item: 'Eddik', amount: 'ca. 1 dl', pantry_staple: true, staple_key: 'eddik' },
      { item: 'Cola', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Glass', amount: '2 stk', pantry_staple: false },
      { item: 'Vann (til sammenligning)', amount: 'ca. 1 dl', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Legg ett egg i eddik, ett i cola og ett i vann.',
        kid_prompt: 'Hva tror du som skjer?',
      },
      {
        step: 2,
        text: 'La eggene stå i døgnet — se an.',
        kid_prompt: 'Hvorfor står eggene så lenge?',
      },
      {
        step: 3,
        text: 'Ta opp eggene: hva skjer med skallet?',
        kid_prompt: 'Hva skjedde med skallet?',
      },
      {
        step: 4,
        text: 'Snakk om: tennenes emalje er av kalsiumkarbonat — samme som eggskal. Syre kan tære den.',
        kid_prompt: 'Hvorfor skal vi ikke drikke for mye cola?',
      },
    ],
    science_simple:
      'Eggskal og tannemalje består av kalsiumkarbonat. Syrer (eddik, cola) løser opp kalsiumkarbonatet — derfor bløtner skallet, og tennene kan tapes.',
    science_advanced:
      'Tannemalje består av hydroxyapatitt [Ca₁₀(PO₄)₆(OH)₂] — det hardeste vevet i menneskekroppen, men det løses av syre. Cola har pH ca. 2,5 (fosforsyre), eddik ca. 2,4 — begge tærer emaljen. Eggskallet (CaCO₃) reagerer med eddik: CaCO₃ + 2CH₃COOH → Ca(CH₃COO)₂ + H₂O + CO₂. Fluorid i tannpasta hjelper ved å danne fluorapatitt, som er mer syrebestandig — derfor forebygger fluorid karies.',
    safety_note: 'Ikke spis eggene fra eksperimentet. Vask hender. Ikke stikk eggene i munnen — kun observasjon.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T17:05:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-9999999991004',
    slug: 'maengde-og-volym',
    title: 'Mengde og volum — 1 liter er 1 liter',
    summary: 'Er 1 liter like mye i et høyt glass som i en flaske? Mål og oppdag at volum er uavhengig av form.',
    age_min: 6,
    age_max: 10,
    prep_time_mins: 5,
    active_time_mins: 15,
    mess_level: 'middels',
    supervision: 'samarbeid',
    category: 'kjemi',
    materials: [
      { item: '1-liters flaske (tom)', amount: '1 stk', pantry_staple: false },
      { item: 'Bøtte eller høyt glass (1 l)', amount: '1 stk', pantry_staple: false },
      { item: 'Vann', amount: 'ca. 3 l', pantry_staple: false },
      { item: 'Brett eller tallerken (til å dekke)', amount: '1 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Fyll 1 liter vann i flasken — merk nivået.',
        kid_prompt: 'Hva er 1 liter?',
      },
      {
        step: 2,
        text: 'Hell vannet over i bøtta — ser det likt ut?',
        kid_prompt: 'Er det like mye i bøtta?',
      },
      {
        step: 3,
        text: 'Gjenta med ulike former: høyt glass, krukke, lang tube.',
        kid_prompt: 'Er alle former like store?',
      },
      {
        step: 4,
        text: 'Snakk om: volum er uavhengig av form — 1 liter er 1 liter, alltid.',
        kid_prompt: 'Hvorfor er liter en fast enhet?',
      },
    ],
    science_simple:
      'Vann tar formen på beholderen, men mengden er den samme. 1 liter er 1 liter — i bøtten, flasken eller røret.',
    science_advanced:
      'Væsker tilpasser formen, men bevarer volumet. Volum er en intensiv egenskap — uavhengig av beholderens form. Enheter som liter (l) og milliliter (ml) er definerte: 1 l = 1 dm³ = 1000 ml. For gasser derimot kan volumet endres med trykk og temperatur (ideallov: pV = nRT). I vitenskapelige forsøk måles volum med kalibrerte verktøy (pipetter, måleglass, buretter) — ikke med beholdere av ulik form.',
    safety_note: 'Tørk spill — vann kan være glatt. Bruk beholderen med varsomhet.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T17:10:00.000Z',
  },
  {
    id: '99999999-9999-4999-8999-9999999991005',
    slug: 'farge-av-baer',
    title: 'Farge av bær — naturens palett',
    summary: 'Knus bær med varmt vann — og lag din egen fargevæske til malekunst.',
    age_min: 4,
    age_max: 9,
    prep_time_mins: 10,
    active_time_mins: 20,
    mess_level: 'middels',
    supervision: 'voksen_styrer',
    category: 'kjemi',
    materials: [
      { item: 'Røde eller blåbær (ferske eller frosne)', amount: 'en neve', pantry_staple: false },
      { item: 'Varmt vann', amount: 'ca. 1 dl', pantry_staple: false },
      { item: 'Si (fra ost eller smør)', amount: '1 stk', pantry_staple: false },
      { item: 'Små skåler (til fargevæsken)', amount: '2–3 stk', pantry_staple: false },
    ],
    steps: [
      {
        step: 1,
        text: 'Knus bærene i skålen med en gaffel.',
        kid_prompt: 'Hvilken farge får du?',
      },
      {
        step: 2,
        text: 'Hell varmt vann over og la det trekke i 10 minutter.',
        kid_prompt: 'Hvorfor varmt vann?',
      },
      {
        step: 3,
        text: 'Sil væsken — hva får du?',
        kid_prompt: 'Ser du forskjell på fargen?',
      },
      {
        step: 4,
        text: 'Bruk fargevæsken til å male — eller til å farge mat (valgfritt).',
        kid_prompt: 'Hvilken farge kan du lage?',
      },
    ],
    science_simple:
      'Bær inneholder fargestoffer (antocyaner) som løser seg i varmt vann. Varmen gjør at fargen slipper ut — og du får en naturlig fargevæske.',
    science_advanced:
      'Antocyaner er vannløselige pigmenter i plantenes vakuoler, og står for røde, fiolette og blå farger. Fargen avhenger av pH: sure miljøer gir rødt, nøytralt fiolett, basisk blåt (samme prinsipp som rødkål-indikatoren). Varmt vann bryter celleveggene (cellulose og pektin) og øker løseligheten — derfor trekker fargen raskere enn kaldt vann. Antocyaner er også antioksidanter og brytes ned av lang tids oppbevaring og lys.',
    safety_note: 'Varmt vann kun med voksen. Allergi-sjekk for bær. Ikke dri fargevæsken medmindre bærene er sikre matvarer.',
    image_url: null,
    is_published: true,
    created_at: '2026-12-06T17:15:00.000Z',
  },
];

/**
 * Det hemmelige forsøket (#111, FEATURES_V2 §3.1).
 *
 * Ligger bevisst utenfor POC_EXPERIMENTS og er `is_published: false`,
 * slik at røyktestene og den vanlige filtreringen aldri ser det. Det
 * låses opp i katalogen når noen skriver «heisann» i søkefeltet
 * (lib/secret.ts + useExperimentFilters). Barn som har oppdaget det,
 * forstår fort hvorfor verkstednotatene hemmeligheten.
 */
export const SECRET_EXPERIMENT: Experiment = {
  id: 'hemmelig-fjernt-lys',
  slug: 'fjernt-lys',
  title: 'Fjernt lys — stjernenatt i stua',
  summary:
    'Et speil, én stråle lys og et helt tak full av stjerner — det vanskeligste forsøket vi kjenner til, og bare for de som fant ordet.',
  age_min: 6,
  age_max: 10,
  prep_time_mins: 5,
  active_time_mins: 15,
  mess_level: 'lite',
  supervision: 'samarbeid',
  category: 'fysikk',
  materials: [
    { item: 'Et lite speil (helst stort nok til hånda)', amount: '1 stk', pantry_staple: false },
    { item: 'Lommelykt', amount: '1 stk', pantry_staple: false },
    { item: 'Hvitt ark eller et lyst tak', amount: '1 ark', pantry_staple: false },
    { item: 'Teip (til å holde speilet i ro)', amount: 'litt', pantry_staple: false },
  ],
  steps: [
    {
      step: 1,
      text: 'Gjør rommet helt mørkt — slukk lysene og trekk for gardinene.',
      kid_prompt: 'Hva merker du når det blir helt mørkt?',
    },
    {
      step: 2,
      text: 'Hold speilet foran lommelykten og pek strålen opp mot arket eller taket.',
      kid_prompt: 'Hvor ble lyset? Hva skjer om du heller speilet?',
    },
    {
      step: 3,
      text: 'Flytt speilet sakte og få lyset til å «vandre» over arket — som et stjerneshow på taket.',
      kid_prompt: 'Kan du «tegne» én stjerne med lyset? Hvor mange stjerner får du plass til?',
    },
    {
      step: 4,
      text: 'Vipp speilet i små bevegelser og se prikken hoppe som ildfluer over arket.',
      kid_prompt: 'Hvorfor hopper lyssprikken så langt når speilet beveger seg litt?',
    },
    {
      step: 5,
      text: 'Snakk til slutt om månen: den kaster ikke noe lys selv — men den bøyer solens hit opp om natten.',
      kid_prompt: 'Hvorfor kan vi se månen om natten, hvis den ikke har noe lys av seg selv?',
    },
  ],
  science_simple:
    'Et speil kaster ikke noe lys selv — det kaster det lyset det får. Når lysstrålen treffer speilet, spretter den tilbake i en bestemt vinkel. Ved å vippe speilet velger du hvor lyset skal lande, og én liten prikk kan bli til en hel stjernenatt på taket.',
  science_advanced:
    'Refleksjonsloven sier at innfallsvinkelen er lik utfallsvinkelen, målt fra speilnormalen (linjen rett ut fra speilflaten). Når speilet snur med vinkelen v, dreies den reflekterte strålen med 2v — derfor «hopper» en liten vending av speilet langt i prikkens bane. Samme fysikk brukes i periskoper i ubåter, i solkraftverk som styrer sollysets speil mot en mottaker, og i optiske mus som leser overflaten med et lite speil og en sensor.',
  safety_note:
    'Aldri pek lys eller speil mot noens øyne, og ikke rett sollyset inn i speilet mot fly eller vinduer. Be en voksen holde lommelykten mens du styrer speilet.',
  image_url: null,
  is_published: false,
  created_at: '2026-06-12T10:00:00.000Z',
};

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return POC_EXPERIMENTS.find((e) => e.slug === slug);
}

/**
 * Valgfrie filtre for `filterAndSortExperiments`.
 */
export interface FilterAndSortOptions {
  /** Case-insensitiv delstreng-søk i tittel, sammendrag og materialer. */
  query?: string;
  /** Beholder bare forsøk i denne kategorien (f.eks. «kjemi», «fysikk»). */
  category?: string;
  /** Øvre grense for total varighet (forberedelse + aktiv tid, i minutt). */
  maxDurationMinutes?: number;
  /**
   * Tilsynsfilter: `true` beholder bare forsøk der voksen styrer
   * (`supervision === 'voksen_styrer'`); `false` utelater slike.
   */
  adultSupervision?: boolean;
}

/** Relevansrank for sortering: 0 = tittel starter med søkeordet, 1 = tittel inneholder det, 2 = ellers. */
type TitleMatchRank = 0 | 1 | 2;

/**
 * Filtrerer og sorterer et katalogarrangement av forsøk uten å mutere inndata.
 *
 * Filtrering:
 * - `query`: case-insensitiv delstreng mot `title`, `summary` og
 *   `materials[].item`.
 * - `category`: eksakt match mot `category` når oppgitt.
 * - `maxDurationMinutes`: beholder forsøk med total varighet
 *   (`prep_time_mins + active_time_mins`) under eller lik grensen.
 * - `adultSupervision`: `true` gir bare `supervision === 'voksen_styrer'`,
 *   `false` gir bare forsøk uten voksenstyring.
 *
 * Sortering (relevans): forsøk der tittelen starter med søkeordet kommer
 * først, deretter de hvis tittel inneholder søkeordet, ellers alfabetisk
 * etter `title` (norsk lokaler rekkefølge). Uten `query` blir alt sortert
 * alfabetisk.
 *
 * @param experiments - Katalogen som skal filtreres; muteres aldri.
 * @param options - Valgfrie filtre; tom option gir en alfabetisk kopi.
 * @returns Nytt array med matchende forsøk, sortert etter relevans.
 */
export function filterAndSortExperiments(
  experiments: Experiment[],
  options: FilterAndSortOptions = {},
): Experiment[] {
  const query = options.query?.trim().toLowerCase() ?? '';

  const matches = experiments.filter((e) => {
    if (options.category !== undefined && e.category !== options.category) {
      return false;
    }
    if (
      options.maxDurationMinutes !== undefined &&
      totalTimeMins(e) > options.maxDurationMinutes
    ) {
      return false;
    }
    if (
      options.adultSupervision !== undefined &&
      (e.supervision === 'voksen_styrer') !== options.adultSupervision
    ) {
      return false;
    }
    if (query !== '') {
      const haystack = [e.title, e.summary, ...e.materials.map((m) => m.item)]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const rankOf = (e: Experiment): TitleMatchRank => {
    const title = e.title.toLowerCase();
    if (query !== '' && title.startsWith(query)) return 0;
    if (query !== '' && title.includes(query)) return 1;
    return 2;
  };

  // `matches` er allerede et nytt array, så sort her muterer ikke inndata.
  return matches.sort((a, b) => {
    const rankDiff = rankOf(a) - rankOf(b);
    if (rankDiff !== 0) return rankDiff;
    const alpha = a.title.localeCompare(b.title, 'nb');
    return alpha !== 0 ? alpha : a.id.localeCompare(b.id);
  });
}
