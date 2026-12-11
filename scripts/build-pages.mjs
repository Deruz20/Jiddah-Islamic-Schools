// Merges scripts/pages/*.mjs (each default-exports { slug: pageObject }) into src/data/subpages.json.
// Post-processes: flags stock images (data-stock) so the UI can show "Stock — replace with school photo".
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const EXPECTED = [
  'about-jiddah', 'mission-vision-values', 'headteachers-welcome', 'staff-directory', 'campus-and-facilities', 'find-us', 'news',
  'admissions', 'school-fees', 'requirements-and-buy-out', 'orphans-bursary', 'admissions-faq', 'transport-zones',
  'academics', 'nursery-ecd', 'lower-primary', 'upper-primary', 'islamic-studies', 'ple-and-iple', 'academic-results',
  'tahfeedh', 'tahfeedh-curriculum', 'tahfeedh-admissions-and-fees',
  'campus-life', 'daily-programme', 'boarding-life', 'cape-and-sports', 'safety-and-nutrition', 'holidays-and-careers-day',
  'faith', 'salah-and-quran', 'adab-and-mentoring', 'ramadhan-and-eid',
  'parents', 'circulars', 'uniforms', 'visitation-day', 'parent-portal', 'parent-teacher-partnership',
];

const dir = path.resolve('scripts/pages');
const all = {};
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  for (const [slug, pg] of Object.entries(mod.default)) {
    if (all[slug]) throw new Error(`duplicate slug ${slug} (${f})`);
    all[slug] = pg;
  }
}
const stockify = (html) =>
  html
    .replace(/(<(?:div|img)\b[^>]*?)(style="[^"]*url\('?\/images\/site\/stock-[^"]*")/g, '$1data-stock="1" $2')
    .replace(/(<img\b[^>]*?)(src="\/images\/site\/stock-)/g, '$1data-stock="1" $2');
for (const pg of Object.values(all)) pg.sections = pg.sections.map(stockify);

const missing = EXPECTED.filter((s) => !all[s]);
const extra = Object.keys(all).filter((s) => !EXPECTED.includes(s));
fs.writeFileSync('src/data/subpages.json', JSON.stringify(all));
console.log(`pages: ${Object.keys(all).length}/${EXPECTED.length}; missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'}`);
if (missing.length && process.argv.includes('--strict')) process.exit(1);
