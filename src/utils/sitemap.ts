export interface SitemapRoute {
  path: string;
  label: string;
  priority: number;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  lastmod?: string;
}

export const STUDIO_ROUTES: SitemapRoute[] = [
  {
    path: '/',
    label: 'Home & Overview',
    priority: 1.0,
    changefreq: 'weekly',
  },
  {
    path: '#work',
    label: 'Featured Client Work & Renders',
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '#services',
    label: 'Capabilities & Studio Services',
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '#process',
    label: '4-Step Studio Process Timeline',
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '#about',
    label: 'Studio Ethos & Global Offices',
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '#testimonials',
    label: 'Client Endorsements & Partners',
    priority: 0.6,
    changefreq: 'monthly',
  },
];

export function generateSitemapXml(domain = 'https://atelier-studio.design'): string {
  const currentDate = new Date().toISOString().split('T')[0];

  const urls = STUDIO_ROUTES.map((route) => {
    const loc = route.path === '/' ? domain : `${domain}/${route.path}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${route.lastmod || currentDate}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}
