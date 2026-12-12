// Merges scripts/pages/*.mjs (each default-exports { slug: pageObject }) into src/data/subpages.json.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const EXPECTED = [
  // About Jiddah
  'about-jiddah', 'mission-vision-values', 'headteachers-welcome', 'board-of-governors',
  'staff-directory', 'campus-and-facilities', 'community-events', 'find-us', 'news',
  // Admissions
  'admissions', 'school-fees', 'requirements-and-buy-out', 'orphans-bursary',
  'diaspora-and-transfers', 'admissions-faq', 'transport-zones',
  // Academics
  'academics', 'nursery-ecd', 'lower-primary', 'upper-primary',
  'islamic-studies', 'ict-and-library', 'ple-and-iple', 'academic-results',
  // Tahfeedh
  'tahfeedh', 'tahfeedh-curriculum', 'tahfeedh-admissions-and-fees',
  // Student Life & CAPE
  'campus-life', 'daily-programme', 'boarding-life', 'cape-and-sports',
  'safety-and-nutrition', 'holidays-and-careers-day', 'student-parent-handbook',
  'spirit-shop', 'photo-albums',
  // Faith & Tarbiyah
  'faith', 'salah-and-quran', 'adab-and-mentoring', 'ramadhan-and-eid', 'masjid-endowment',
  // Alumni & Families (parent-portal is served by dedicated src/pages/parent-portal.astro)
  'parents', 'alumni', 'circulars', 'uniforms', 'visitation-day', 'parent-teacher-partnership',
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

const missing = EXPECTED.filter((s) => !all[s]);
const extra = Object.keys(all).filter((s) => !EXPECTED.includes(s));
fs.writeFileSync('src/data/subpages.json', JSON.stringify(all));
console.log(`pages: ${Object.keys(all).length}/${EXPECTED.length}; missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'}`);
if ((missing.length || extra.length) && process.argv.includes('--strict')) process.exit(1);
