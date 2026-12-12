import type { MetadataRoute } from 'next';

/**
 * Web-manifest for «offline-journal» (FEATURES_V2 §4.1). Next.js serverer
 * dette som /manifest.webmanifest og lenker det fra root layout. Ikonet
 * er SVG so alle moderne nettlesere klarer manifest-ikoner; PNG kan
 * legges til senere uten endring her.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VitMer — Hjemmeforsøk for nysgjerrige barn',
    short_name: 'VitMer',
    description:
      'Katalog med enkle, sanselige hjemmeforsøk for barn fra 2 til 10 år — med ting du allerede har på kjøkkenet.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f6f1e7',
    theme_color: '#f6f1e7',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}