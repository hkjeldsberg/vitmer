import type { MetadataRoute } from 'next';

/**
 * robots.txt — åpen tilgang for alle; peker på sitemap.xml når
 * NEXT_PUBLIC_SITE_URL er satt (FEATURES.md §1, SEO).
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || null;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}