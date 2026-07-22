import fs from 'fs';
import path from 'path';

const domain = 'https://atelier-studio.design';
const sections = [
  { path: '', priority: '1.0', changefreq: 'weekly' },
  { path: '#work', priority: '0.9', changefreq: 'weekly' },
  { path: '#services', priority: '0.8', changefreq: 'monthly' },
  { path: '#process', priority: '0.8', changefreq: 'monthly' },
  { path: '#about', priority: '0.7', changefreq: 'monthly' },
  { path: '#testimonials', priority: '0.6', changefreq: 'monthly' },
];

const today = new Date().toISOString().split('T')[0];

const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sections
  .map(
    (s) => `  <url>
    <loc>${domain}/${s.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${s.changefreq}</changefreq>
    <priority>${s.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const outputPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, xmlContent, 'utf-8');
console.log(`Programmatically generated sitemap.xml at ${outputPath}`);
