import type { MetadataRoute } from 'next';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { getAllPropertySitemapEntries } from '@/lib/db';

const STATIC_ROUTES = [
  '/',
  '/properties/',
  '/plots-for-sale-citi-housing-faisalabad/',
  '/houses-for-sale-citi-housing-faisalabad/',
  '/commercial-plots-citi-housing-faisalabad/',
  '/houses-for-rent-citi-housing-faisalabad/',
  '/flash-deals/',
  '/citi-housing-faisalabad-block-rates/',
  '/phase-1-sargodha-road-plots-for-sale/',
  '/phase-2-sargodha-road-file-rates/',
  '/samundri-road-plots/',
  '/samundri-road-glow-park-block/',
  '/samundri-road-sports-arena-block/',
  '/samundri-road-executive-block/',
  '/best-housing-societies-faisalabad/',
  '/services/file-check-transfer/',
  '/services/how-to-buy-plot-citi-housing/',
  '/services/overseas-desk/',
  '/society-maps/',
  '/plotfinder/',
  '/tools/investment-calculator/',
  '/tools/construction-cost-calculator/',
  '/tools/home-loan-calculator/',
  '/tools/area-unit-converter/',
  '/tools/land-records/',
  '/faqs/',
  '/about/',
  '/contact/',
];

const STATIC_LASTMOD = new Date('2026-12-05T00:00:00.000Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = BUSINESS_IDENTITY.siteUrl;
  const entries = await getAllPropertySitemapEntries(500, 2500);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${base}${route}`,
    lastModified: STATIC_LASTMOD,
    changeFrequency: route === '/' || route.includes('plots') || route.includes('rates') ? 'daily' : 'weekly',
    priority: route === '/' ? 1.0 : route.includes('plots') || route.includes('block') ? 0.9 : 0.7,
  }));

  const propEntries: MetadataRoute.Sitemap = entries.map((p) => {
    const rawDate = p.updated_at || p.created_at;
    const parsed = rawDate ? new Date(rawDate) : STATIC_LASTMOD;
    const lastModified = Number.isNaN(parsed.getTime()) ? STATIC_LASTMOD : parsed;
    return {
      url: `${base}/property/${p.slug}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    };
  });

  return [...staticEntries, ...propEntries];
}
