/**
 * Sitemap Generator for TheHOLEFoundation.org
 *
 * Generates XML sitemap for all foundation pages
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://theholefoundation.org';
const OUTPUT_PATH = path.join(__dirname, '../public/sitemap.xml');

interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format

const urls: SitemapUrl[] = [
  // Homepage
  {
    loc: `${BASE_URL}/`,
    lastmod: today,
    changefreq: 'monthly',
    priority: 1.0,
  },

  // About pages
  {
    loc: `${BASE_URL}/mission`,
    lastmod: today,
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    loc: `${BASE_URL}/who-we-are`,
    lastmod: today,
    changefreq: 'monthly',
    priority: 0.9,
  },

  // Funding & transparency
  {
    loc: `${BASE_URL}/funding`,
    lastmod: today,
    changefreq: 'quarterly',
    priority: 0.8,
  },

  // Contact
  {
    loc: `${BASE_URL}/contact`,
    lastmod: today,
    changefreq: 'yearly',
    priority: 0.7,
  },

  // Legal
  {
    loc: `${BASE_URL}/privacy`,
    lastmod: today,
    changefreq: 'yearly',
    priority: 0.3,
  },
  {
    loc: `${BASE_URL}/terms`,
    lastmod: today,
    changefreq: 'yearly',
    priority: 0.3,
  },
];

function generateSitemap(urls: SitemapUrl[]): string {
  const urlsXml = urls
    .map(
      (url) => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;
}

function writeSitemap() {
  const sitemapXml = generateSitemap(urls);

  // Ensure public directory exists
  const publicDir = path.dirname(OUTPUT_PATH);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_PATH, sitemapXml);

  console.log(`✅ Sitemap generated successfully!`);
  console.log(`   Location: ${OUTPUT_PATH}`);
  console.log(`   Total URLs: ${urls.length}`);
}

// Run the sitemap generation
writeSitemap();

export { generateSitemap, urls };
