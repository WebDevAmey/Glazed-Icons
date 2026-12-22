import type { MetadataRoute } from 'next';
import { ICONS, SITE } from '@/lib/icons';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/icons/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/theme/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/docs/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/requests/`, lastModified: now, changeFrequency: 'daily', priority: 0.5 },
    { url: `${SITE.url}/kits/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/glaze/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/app-icon/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...ICONS.map((i) => ({ url: `${SITE.url}/icons/${i.name}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
