import type { MetadataRoute } from 'next';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { getAllPropertySlugsBuildSafe } from '@/lib/db';

const STATIC_ROUTES = [
  '/',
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
  '/b-block-extension-new-booking/',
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
  '/privacy/',
  '/terms/',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = BUSINESS_IDENTITY.siteUrl;
  const now = new Date();
  const slugs = await getAllPropertySlugsBuildSafe(1200);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === '/' || route.includes('plots') || route.includes('rates') ? 'daily' : 'weekly',
    priority: route === '/' ? 1.0 : route.includes('plots') || route.includes('block') ? 0.9 : 0.7,
  }));

  const propEntries: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${base}/property/${slug}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticEntries, ...propEntries];
}
