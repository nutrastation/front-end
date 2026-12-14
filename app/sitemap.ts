import { MetadataRoute } from 'next';
import { PRODUCTS, CATEGORIES } from '@/lib/seed-data';
import { GUIDES } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const STORE_UPDATED_AT = new Date('2026-12-14T18:00:00.000Z');
const POLICY_UPDATED_AT = new Date('2026-12-01T12:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/track-order`,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: POLICY_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: POLICY_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/policies/shipping`,
      lastModified: POLICY_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/policies/refund`,
      lastModified: POLICY_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/policies/privacy`,
      lastModified: POLICY_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/policies/terms`,
      lastModified: POLICY_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  // Collection pages
  for (const cat of CATEGORIES) {
    if (cat.slug === 'all') continue;
    routes.push({
      url: `${baseUrl}/collections/${cat.slug}`,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // All 13 Product pages
  for (const prod of PRODUCTS) {
    routes.push({
      url: `${baseUrl}/products/${prod.slug}`,
      lastModified: STORE_UPDATED_AT,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  // Guide articles
  for (const guide of GUIDES) {
    routes.push({
      url: `${baseUrl}/guides/${guide.slug}`,
      lastModified: new Date(`${guide.updatedAt}T12:00:00.000Z`),
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  }

  return routes;
}
