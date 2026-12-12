import { ImageResponse } from 'next/og';
import { fetchExperimentBySlug } from '@/lib/data';
import { CATEGORY_LABELS, formatAge, formatTime } from '@/lib/types';

/**
 * OG-bilde per forsøk (FEATURES_V2 §4.3). Kraftpapir-ark med tittel,
 * kategoribrikke og nøkkeltall — det samme språket som korta i
 * journalen, forenklet for satori. Tar over for root-OG-bildet på
 * /forsok/[slug]-siden.
 */

export const alt = 'VitMer-forsøk';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ExperimentOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = await fetchExperimentBySlug(slug);
  if (!experiment) {
    return new Response('Not found', { status: 404 });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f6f1e7',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Masking-tape-lapper */}
        <div
          style={{
            position: 'absolute',
            top: 26,
            left: 48,
            width: 150,
            height: 34,
            backgroundColor: '#e6d5a7',
            opacity: 0.9,
            transform: 'rotate(-6deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 30,
            right: 56,
            width: 130,
            height: 32,
            backgroundColor: '#e6d5a7',
            opacity: 0.9,
            transform: 'rotate(5deg)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {/* Kategoribrikke */}
          <div
            style={{
              display: 'flex',
              alignSelf: 'flex-start',
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: '#f3d9c9',
              color: '#c2552f',
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {CATEGORY_LABELS[experiment.category]}
          </div>

          {/* Tittel */}
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              color: '#23302a',
              lineHeight: 1.12,
              maxWidth: 1000,
            }}
          >
            {experiment.title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontSize: 32,
            color: '#5c6a63',
          }}
        >
          <span>{formatAge(experiment)}</span>
          <span style={{ color: '#c2552f' }}>•</span>
          <span>{formatTime(experiment)}</span>
          <span style={{ color: '#c2552f' }}>•</span>
          <span style={{ fontWeight: 700, color: '#23302a' }}>VitMer</span>
        </div>
      </div>
    ),
    { ...size },
  );
}