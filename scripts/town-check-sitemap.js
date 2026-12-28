// Writes public/sitemap-town-check.xml before each build ("prebuild" in package.json).
// The one switch is "indexTownPages" in src/content/town-check/settings.json:
//   false: the file lists only /town-check/
//   true:  it also lists every state page and every town page
// The pages read the same switch for their noindex tag (src/utils/townCheck.ts).

const fs = require('fs');
const path = require('path');

const SITE = 'https://www.paragonsoftwareservice.com';
const data = path.join(__dirname, '..', 'src', 'content', 'town-check');
const target = path.join(__dirname, '..', 'public', 'sitemap-town-check.xml');

const read = (name, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(path.join(data, name), 'utf8'));
  } catch (error) {
    return fallback;
  }
};

const settings = read('settings.json', {});
const summary = read('summary.json', {});
const lookup = read('lookup.json', []);
const day = String(summary.generated_at || '').slice(0, 10);

const paths = ['/town-check/'];
if (settings.indexTownPages === true) {
  (summary.states || []).forEach((state) => {
    paths.push(`/town-check/state/${state.code}/`);
  });
  lookup.forEach((row) => {
    paths.push(`/town-check/${String(row[1]).replace(/\./g, '-')}/`);
  });
}

const lines = paths.map(
  (item) =>
    `  <url><loc>${SITE}${item}</loc>${
      day ? `<lastmod>${day}</lastmod>` : ''
    }</url>`
);

fs.writeFileSync(
  target,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lines.join(
    '\n'
  )}\n</urlset>\n`
);
// eslint-disable-next-line no-console
console.log(`sitemap-town-check.xml: ${paths.length} addresses`);
