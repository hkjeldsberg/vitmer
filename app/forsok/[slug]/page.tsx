import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { fetchExperimentBySlug, fetchExperiments } from '@/lib/data';
import { ExperimentImage } from '@/components/ExperimentImage';
import { CEL_SCENE_BY_SLUG } from '@/components/thumbnails/CelScenes';
import {
  CATEGORY_LABELS,
  MESS_LABELS,
  SUPERVISION_LABELS,
  formatAge,
  formatTime,
  type Experiment,
} from '@/lib/types';

/**
 * /forsok/[slug] — delbar, indeksérbar side per forsøk (FEATURES.md §1).
 *
 * Modalen i JournalHome forblir hurtigforhåndsvisningen; denne ruten er
 * den kanoniske siden for deling og SEO, med HowTo-JSON-LD som passer
 * trinnvis veiledning. Genereres statisk for alle slugs (ISR, samme
 * revalidate som forsiden).
 */

export const revalidate = 60;

/* Grunndomeneset for absolutte URL-er (OG, sitemap, canonical). Settes via
   NEXT_PUBLIC_SITE_URL i produksjon; uten den utelates absolutte felt. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || null;

export async function generateStaticParams() {
  const experiments = await fetchExperiments();
  return experiments.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experiment = await fetchExperimentBySlug(slug);

  if (!experiment) {
    return { title: 'Forsøket finnes ikke — VitMer' };
  }

  const title = `${experiment.title} — VitMer`;
  const description = experiment.summary;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      ...(SITE_URL ? { url: `${SITE_URL}/forsok/${experiment.slug}` } : {}),
      /* Delt bilde når experimentet har ett (vitmer-media) — ellers
       deler sidene seg på teksten alene. */
      ...(experiment.image_url ? { images: [experiment.image_url] } : {}),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    ...(SITE_URL
      ? { alternates: { canonical: `/forsok/${experiment.slug}` } }
      : {}),
  };
}

/** JSON-LD: HowTo-skjema passer trinnvis veiledning (PRD §3.4, SEO). */
function howToLd(e: Experiment) {
  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: e.title,
    description: e.summary,
    totalTime: `PT${e.prep_time_mins + e.active_time_mins}M`,
    step: e.steps.map((s) => ({
      '@type': 'HowToStep',
      position: s.step,
      name: s.text,
      text: s.text,
    })),
  };
  if (SITE_URL) ld.url = `${SITE_URL}/forsok/${e.slug}`;
  return ld;
}

export default async function ForsokPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = await fetchExperimentBySlug(slug);
  if (!experiment) notFound();

  const Scene = CEL_SCENE_BY_SLUG[experiment.slug];

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-8 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd(experiment)) }}
      />

      {/* Øverste bjelke: tilbake til katalogen */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="rounded-full border px-4 py-1.5 font-sans text-sm font-semibold text-ink transition-colors hover:opacity-75"
          style={{ borderColor: 'var(--rule)' }}
        >
          ← Alle forsøk
        </Link>
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--ink-soft)]">
          VitMer · {CATEGORY_LABELS[experiment.category]}
        </span>
      </div>

      <article>
        <h1 className="sheet__title">{experiment.title}</h1>
        <p className="sheet__summary">{experiment.summary}</p>

        {/* Hero: ekte bilde fra vitmer-media når det fins — ellers cel-
            scenen fra katalogtegneseriene. */}
        {experiment.image_url ? (
          <div
            className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] border"
            style={{ borderColor: 'var(--rule)', background: 'var(--paper-deep)' }}
          >
            <ExperimentImage
              experiment={experiment}
              sizes="(max-width: 768px) 100vw, 720px"
              priority
            />
          </div>
        ) : (
          Scene && (
            <div className="sheet__anim" role="img" aria-label={experiment.title}>
              <Scene />
            </div>
          )
        )}

        {/* Nøkkeltall */}
        <div className="meta-grid">
          <div className="meta">
            <div className="meta__k">Alder</div>
            <div className="meta__v">{formatAge(experiment)}</div>
          </div>
          <div className="meta">
            <div className="meta__k">Forberedelse</div>
            <div className="meta__v">{experiment.prep_time_mins} min</div>
          </div>
          <div className="meta">
            <div className="meta__k">Gjennomføring</div>
            <div className="meta__v">{formatTime(experiment)}</div>
          </div>
          <div className="meta">
            <div className="meta__k">Søl-nivå</div>
            <div className="meta__v">{MESS_LABELS[experiment.mess_level]}</div>
          </div>
          <div className="meta">
            <div className="meta__k">Voksenhjelp</div>
            <div className="meta__v">{SUPERVISION_LABELS[experiment.supervision]}</div>
          </div>
        </div>

        {/* Utstyr */}
        <h2 className="block-title">Du trenger</h2>
        <ul className="materials">
          {experiment.materials.map((m) => (
            <li key={m.item} className="material" style={{ cursor: 'default' }}>
              <span className="material__item">{m.item}</span>
              <span className="material__amount">· {m.amount}</span>
            </li>
          ))}
        </ul>

        {/* Steg for steg */}
        <h2 className="block-title">Slik gør du</h2>
        <ol>
          {experiment.steps.map((s) => (
            <li key={s.step} className="step" style={{ listStyle: 'none' }}>
              <span className="step__num">{s.step}</span>
              <div>
                <p className="step__text">{s.text}</p>
                {s.kid_prompt && (
                  <p className="prompt">
                    <strong>Spør barnet</strong>
                    {s.kid_prompt}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Vitenskapen */}
        <h2 className="block-title">Hvorfor fungerer det?</h2>
        <div className="science">
          <h4>Fortalt for barn</h4>
          <p>{experiment.science_simple}</p>
        </div>
        <div className="science">
          <h4>For de STORE</h4>
          <p>{experiment.science_advanced}</p>
        </div>

        {experiment.safety_note && (
          <p className="note" style={{ marginTop: 12 }}>
            <strong>Husk:</strong> {experiment.safety_note}
          </p>
        )}
      </article>
    </main>
  );
}