// Builds /public/images/site + megamenu thumbs from vetted Unsplash picks (license: Unsplash License) and the two real wide campus photos.
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const meta = JSON.parse(fs.readFileSync('/tmp/cand/meta.json', 'utf8'));
const pick = { notebooks: 'notebooks-2', building: 'building-1', blocks: 'blocks-3', meal: 'meal-4', 'prayer-mat': 'prayer-2', calligraphy: 'calligraphy-1', garden: 'garden-4', library: 'library-2', globe: 'globe-1', road: 'garden-3', 'hands-writing': 'hands-1', books: 'books-4' };
const out = 'public/images/site'; fs.mkdirSync(out, { recursive: true }); fs.mkdirSync('public/images/megamenu', { recursive: true });
const credits = [];
const src = {};
for (const [name, key] of Object.entries(pick)) {
  const [k, i] = key.split('-'); const m = meta.find((x) => x.key === k && x.i === +i);
  const buf = Buffer.from(await (await fetch(m.regular)).arrayBuffer());
  src[name] = buf; credits.push(`| stock-${name}.webp | ${m.id} | ${m.by} | https://unsplash.com/photos/${m.id} |`);
}
// previously vetted stock (see docs/DECISIONS.md)
const prev = { quran: 'stock-tahfeedh-quran', classroom: 'stock-academics-classroom', pitch: 'stock-cape-pitch', lanterns: 'stock-faith-ramadhan' };
for (const [name, f] of Object.entries(prev)) src[name] = fs.readFileSync(`public/images/stock/${f}.webp`);
src.courtyard = fs.readFileSync('public/images/preview/campus-courtyard-wide-desktop.webp');
src.facade = fs.readFileSync('public/images/preview/campus-facade-wide-desktop.webp');
const save = async (buf, file, w, h, q = 72) => { const info = await sharp(buf).resize(w, h, { fit: 'cover', position: 'attention' }).webp({ quality: q }).toFile(file); return info.size; };
let total = 0;
for (const name of Object.keys(src)) {
  const isReal = name === 'courtyard' || name === 'facade';
  total += await save(src[name], `${out}/${isReal ? 'school-' + name + '-wide' : 'stock-' + name}.webp`, 1400, isReal ? undefined : 900);
}
const banners = { campus: 'facade', about: 'courtyard', admissions: 'notebooks', academics: 'classroom', tahfeedh: 'quran', 'campus-life': 'pitch', faith: 'prayer-mat', parents: 'garden' };
for (const [b, s] of Object.entries(banners)) total += await save(src[s], `${out}/banner-${b}.webp`, 1920, 560, 66);
const mm = { about: 'courtyard', admissions: 'notebooks', academics: 'classroom', tahfeedh: 'quran', campus: 'pitch', faith: 'lanterns', parents: 'garden' };
for (const [b, s] of Object.entries(mm)) await sharp(src[s]).resize(247, 247, { fit: 'cover', position: 'attention' }).jpeg({ quality: 78, mozjpeg: true }).toFile(`public/images/megamenu/mm-${b}.jpg`);
fs.writeFileSync('docs/IMAGE_CREDITS.md', `# Stock image credits (Unsplash License — free for commercial use; attribution appreciated)\n\n| File | Unsplash ID | Photographer | Source |\n|---|---|---|---|\n${credits.join('\n')}\n| stock-quran.webp | lKbz2ejxYbA | Malik Shibly | https://unsplash.com/photos/lKbz2ejxYbA |\n| stock-classroom.webp | YlEqSFHPP-o | Andrew Bright | https://unsplash.com/photos/YlEqSFHPP-o |\n| stock-pitch.webp | HgwY_YQ1m0w | Sandro Schuh | https://unsplash.com/photos/HgwY_YQ1m0w |\n| stock-lanterns.webp | Dxi6KbpvUgA | Abdullah Arif | https://unsplash.com/photos/Dxi6KbpvUgA |\n\nschool-courtyard-wide.webp / school-facade-wide.webp are the school's own 2026 campus photographs (wide shots only).\nAll stock images are shown with the visible tag "Stock — replace with school photo".\n`);
console.log('site images KB total ~', Math.round(total / 1024));
