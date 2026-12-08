import type { MetadataRoute } from 'next';

import { fetchExperiments } from '@/lib/data';

/**
 * sitemap.xml — forsiden + én URL per publisert forsøk (FEATURES.md §1, SEO).
 * Krever NEXT_PUBLIC_SITE_URL for å bygge absolutte URL-er; uten den
 * returneres en tom sitemap slik at ingen ugyldige felt slippes ut.
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || null;

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!SITE_URL) return [];

  const experiments = await fetchExperiments();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...experiments.map((e) => ({
      url: `${SITE_URL}/forsok/${e.slug}`,
      lastModified: new Date(e.created_at),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}