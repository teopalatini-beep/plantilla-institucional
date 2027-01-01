#!/usr/bin/env node
/**
 * Regenera robots.txt y sitemap.xml desde datos.js.
 * Uso: node scripts/generar-sitemap.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const raw = fs.readFileSync(path.join(root, 'datos.js'), 'utf8');
const sandbox = {};
vm.runInNewContext(raw + '\nthis.SITE = SITE;', sandbox);
const SITE = sandbox.SITE;

if (!SITE || !SITE.url) {
  console.error('No se pudo leer SITE.url desde datos.js');
  process.exit(1);
}

const base = String(SITE.url).replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);

const pages = [
  { loc: `${base}/`, priority: '1.0' },
  { loc: `${base}/nosotros.html`, priority: '0.8' },
  { loc: `${base}/servicios.html`, priority: '0.9' },
  { loc: `${base}/contacto.html`, priority: '0.8' },
];

for (const s of SITE.servicios || []) {
  pages.push({
    loc: `${base}/servicio.html?id=${encodeURIComponent(s.id)}`,
    priority: '0.7',
  });
}

const urls = pages
  .map(
    (p) => `  <url>
    <loc>${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join('\n');

fs.writeFileSync(
  path.join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);

fs.writeFileSync(
  path.join(root, 'robots.txt'),
  `# Generado por scripts/generar-sitemap.js — ${today}
User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`
);

console.log('OK: sitemap.xml y robots.txt →', base);
console.log('   ', pages.length, 'URLs');
