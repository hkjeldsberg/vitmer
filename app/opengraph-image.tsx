import { ImageResponse } from 'next/og';
import { fetchExperiments } from '@/lib/data';

/**
 * OG-bilde for delinger (FEATURES_V2 §4.3). Bygges statisk under
 * `next build` via next/og (satori). Kraftpapir-bakgrunn, tittel,
 * kolbe tegnet i rene divs (ingen emoji-avhengighet) og tellingen
 * fra den faktiske katalogen.
 */

export const alt = 'VitMer — Hjemmeforsøk for nysgjerrige barn';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const experiments = await fetchExperiments();
  const count = experiments.length;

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
        {/* Masking-tape-lapper i hjørnene */}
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
            bottom: 30,
            right: 56,
            width: 150,
            height: 34,
            backgroundColor: '#e6d5a7',
            opacity: 0.9,
            transform: 'rotate(-5deg)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
          {/* Venstre: tekst */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ fontSize: 118, fontWeight: 700, color: '#2b231d', lineHeight: 1 }}>
              VitMer
            </div>
            <div style={{ fontSize: 42, color: '#5c6770', lineHeight: 1.25, maxWidth: 640 }}>
              Hjemmeforsøk for nysgjerrige barn
            </div>
          </div>

          {/* Høyre: kolbe tegnet i divs */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                width: 56,
                height: 84,
                border: '14px solid #2b231d',
                borderBottom: 'none',
                borderRadius: '10px 10px 0 0',
              }}
            />
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: '118px solid transparent',
                borderRight: '118px solid transparent',
                borderBottom: '212px solid #c2552f',
              }}
            />
            <div
              style={{
                width: 268,
                height: 16,
                backgroundColor: '#2b231d',
                borderRadius: 8,
                marginTop: -6,
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            fontSize: 36,
            color: '#8c6239',
          }}
        >
          <span>{count} forsøk i feltjournalen</span>
          <span style={{ color: '#c2552f' }}>•</span>
          <span>alder 2–10 år</span>
          <span style={{ color: '#c2552f' }}>•</span>
          <span>vitmer.no</span>
        </div>
      </div>
    ),
    { ...size },
  );
}