import type { MetadataRoute } from 'next';
import { BUSINESS_IDENTITY } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/'],
      },
      {
        userAgent: ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'],
        allow: '/',
        disallow: ['/admin/'],
      },
    ],
    sitemap: `${BUSINESS_IDENTITY.siteUrl}/sitemap.xml`,
  };
}
