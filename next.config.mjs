/** @type {import('next').NextConfig} */
import bundleAnalyzer from '@next/bundle-analyzer';

/* ANALYZE=true npm run build gir en interaktiv bundle-rapport
   (build/report.html) — se FEATURES.md §2, «Measure first». */
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/* Bildeoptimalisering (FEATURES.md §2): AVIF/WebP eksplisitt, og
   `vitmer-media`-bøtten i Supabase som tillatt kilde så next/image kan
   optimalisere illustrasjonene når image_url fylles. Hostnavnet leses fra
   NEXT_PUBLIC_SUPABASE_URL på byggetid; uten backend (POC) forblir listen tom. */
function supabaseRemotePatterns() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return [];
  try {
    return [
      {
        protocol: 'https',
        hostname: new URL(url).hostname,
        pathname: '/storage/v1/object/public/**',
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: supabaseRemotePatterns(),
  },
};

export default withBundleAnalyzer(nextConfig);