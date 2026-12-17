/**
 * Jiddah Islamic Schools — Luxury Editorial Child Lookbook Shoot Pipeline
 *
 * Replaces the champagne-linen atelier mannequins in public/images/spirit-shop/models/
 * with super-realistic, fictional Ugandan Muslim primary-school child fashion models
 * wearing the exact uniform pieces from public/images/spirit-shop/cutouts/.
 *
 * Usage (requires a billed Gemini API key with image-generation quota enabled):
 *   GEMINI_API_KEY="your-key-here" node scripts/shoot-photorealistic-models.mjs
 *
 * Notes:
 * - Zero real pupils' photos are ever used as identity inputs (strictly fictional models).
 * - Every look keeps the UI label "AI-generated illustration" in /spirit-shop.
 * - Optional filter: GEMINI_API_KEY=... node scripts/shoot-photorealistic-models.mjs boy-young-daily
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const API_KEY = process.env.GEMINI_API_KEY || '';
const MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';
const OUT_DIR = path.resolve('public/images/spirit-shop/models');
const CUT_DIR = path.resolve('public/images/spirit-shop/cutouts');
const FILTER = process.argv[2] || '';

if (!API_KEY) {
  console.error(
    'Missing GEMINI_API_KEY. Run:\n  GEMINI_API_KEY="your_billed_key" node scripts/shoot-photorealistic-models.mjs'
  );
  process.exit(1);
}

const STUDIO_BRIEF =
  'Hyper-realistic high-fashion schoolwear studio editorial photograph (matching NABIA / Harrods / Burberry Kids studio lookbook standard and the realism of Jiddah homepage portraits). ' +
  'Clean bright warm-alabaster gallery studio background (#F6F5F1), crisp softbox directional studio lighting, natural grounded floor shadow, ' +
  'full-length head-to-toe vertical 3:4 portrait shot on medium-format 85mm lens, ultra-sharp natural fabric weave and skin realism. ' +
  'Fictional, dignified, confident, neatly groomed Ugandan Muslim primary-school child model with warm natural expression (never based on any real pupil). ' +
  'Strictly faithful garment colours, cuts, embroidered Jiddah Islamic Schools crest, and modest tailoring matching the reference garment images. ' +
  'No text overlays, no watermarks, no extra props.';

const PACKSHOT_BRIEF =
  'Ultra-sharp commercial e-commerce studio packshot photograph (NABIA / Harrods luxury boutique standard) on a clean bright alabaster studio background (#F6F5F1), soft grounded contact shadow, crisp knit/fabric macro detail, no text overlays or watermarks.';

const CUTOUT_SHOOTS = [
  {
    file: '../cutouts/boys-kufi-white.webp',
    refs: [],
    prompt:
      `${PACKSHOT_BRIEF} Pure white hand-crocheted / knitted breathable cotton Islamic boys' kufi skullcap (perforated diamond-eyelet knit crown with ribbed band, subtle hairline forest-green and burnt-orange woven edge accent), displayed at a clean three-quarter angle on a minimalist matte white studio display form.`,
  },
  {
    file: '../cutouts/boys-kufi-black.webp',
    refs: [],
    prompt:
      `${PACKSHOT_BRIEF} Jet-black hand-crocheted / knitted breathable cotton Islamic boys' kufi skullcap (perforated diamond-eyelet knit crown with ribbed band, subtle hairline forest-green and burnt-orange woven edge accent), displayed at a clean three-quarter angle on a minimalist matte white studio display form.`,
  },
  {
    file: '../cutouts/tahfeedh-girls-emerald-ivory.webp',
    refs: [],
    prompt:
      `${PACKSHOT_BRIEF} Inspired by East African Islamic Tahfeedh schools (Bayan Learning Centre silhouette): full-length modest girls' Tahfeedh Sharia & Jilbab displayed cleanly on an invisible ghost mannequin — ankle-length flowing deep forest-emerald abaya/skirt with refined burnt-orange sleeve-cuff & lower hem piping, paired with a long flowing hip-to-knee-length pure white overhead khimar/jilbab bearing a crisp green-and-gold embroidered Jiddah Islamic Schools shield crest on the left chest.`,
  },
  {
    file: '../cutouts/tahfeedh-girls-obsidian-emerald.webp',
    refs: [],
    prompt:
      `${PACKSHOT_BRIEF} Inspired by East African Islamic Tahfeedh schools (Bayan Learning Centre silhouette): full-length modest girls' Tahfeedh Sharia & Jilbab displayed cleanly on an invisible ghost mannequin — ankle-length flowing obsidian-charcoal abaya/skirt with refined burnt-orange sleeve-cuff & lower hem piping, paired with a long flowing hip-to-knee-length deep forest-emerald overhead khimar/jilbab bearing a crisp white-and-gold embroidered Jiddah Islamic Schools shield crest on the left chest.`,
  },
];

const LOOKS = [
  // ── GIRLS (NURSERY & LOWER AGES 4–8 + UPPER PRIMARY AGES 9–13) ──────────
  {
    file: 'girl-young-daily.webp',
    refs: ['daily-girls-dress.webp', 'daily-girls-veil.webp', 'socks-green-orange.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim girl wearing the exact Girls' Daily Class Uniform: ` +
      'vivid burnt-orange long-sleeved bodice transitioning into a modest dark forest-green box-pleated dress, ' +
      'two-tone orange-crown and forest-green ruffled khimar veil with white Jiddah crest, ' +
      'forest-green ribbed socks with twin orange stripes, and polished black leather school shoes.',
  },
  {
    file: 'girl-senior-daily.webp',
    refs: ['daily-girls-dress.webp', 'daily-girls-veil.webp', 'socks-green-orange.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim girl wearing the exact Girls' Daily Class Uniform: ` +
      'vivid burnt-orange long-sleeved bodice transitioning into a modest dark forest-green box-pleated dress, ' +
      'two-tone orange-crown and forest-green ruffled khimar veil with white Jiddah crest, ' +
      'forest-green ribbed socks with twin orange stripes, and polished black leather school shoes.',
  },
  {
    file: 'girl-young-sweater.webp',
    refs: ['sweater-unisex.webp', 'daily-girls-dress.webp', 'daily-girls-veil.webp', 'socks-green-orange.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim girl wearing the Cold-Weather Sweater Kit: ` +
      'deep forest-green V-neck knit sweater with twin burnt-orange & cream stripes and white Jiddah crest layered over the dark forest-green pleated skirt, ' +
      'two-tone orange & forest-green ruffled veil, green orange-striped socks, and polished black leather shoes.',
  },
  {
    file: 'girl-senior-sweater.webp',
    refs: ['sweater-unisex.webp', 'daily-girls-dress.webp', 'daily-girls-veil.webp', 'socks-green-orange.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim girl wearing the Cold-Weather Sweater Kit: ` +
      'deep forest-green V-neck knit sweater with twin burnt-orange & cream stripes and white Jiddah crest layered over the dark forest-green pleated skirt, ' +
      'two-tone orange & forest-green ruffled veil, green orange-striped socks, and polished black leather shoes.',
  },
  {
    file: 'girl-young-weekend.webp',
    refs: ['weekend-girls-dress.webp', 'weekend-girls-veil.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim girl wearing the all-emerald Boarding Weekend Uniform: ` +
      'vibrant emerald-green full-length modest pleated long-sleeve dress, matching solid emerald-green veil with white embroidered Jiddah crest, ' +
      'neat dark socks, and polished black leather school shoes.',
  },
  {
    file: 'girl-senior-weekend.webp',
    refs: ['weekend-girls-dress.webp', 'weekend-girls-veil.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim girl wearing the all-emerald Boarding Weekend Uniform: ` +
      'vibrant emerald-green full-length modest pleated long-sleeve dress, matching solid emerald-green veil with white embroidered Jiddah crest, ' +
      'neat dark socks, and polished black leather school shoes.',
  },
  {
    file: 'girl-young-sports-jidah.webp',
    refs: ['sports-jidah-girls-front.webp', 'sports-girls-skirt-trouser.webp', 'sports-girls-veil.webp', 'socks-sports-white-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim girl wearing JIDAH House Girls' Sportswear: ` +
      'bright emerald-green long-sleeve V-neck sports shirt with white cuffs and school crest, ' +
      'glossy charcoal-black elasticated skirt-trouser with curved white dolphin-hem piping, triple white Adidas-style side stripes & elasticated jogger cuffs, ' +
      'split half-black half-white sports veil with green crest, crisp white socks with twin black stripes, and clean white athletic sneakers.',
  },
  {
    file: 'girl-senior-sports-jidah.webp',
    refs: ['sports-jidah-girls-front.webp', 'sports-girls-skirt-trouser.webp', 'sports-girls-veil.webp', 'socks-sports-white-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim girl wearing JIDAH House Girls' Sportswear: ` +
      'bright emerald-green long-sleeve V-neck sports shirt with white cuffs and school crest, ' +
      'glossy charcoal-black elasticated skirt-trouser with curved white dolphin-hem piping, triple white Adidas-style side stripes & elasticated jogger cuffs, ' +
      'split half-black half-white sports veil with green crest, crisp white socks with twin black stripes, and clean white athletic sneakers.',
  },
  {
    file: 'girl-young-tahfeedh-emerald-ivory.webp',
    refs: ['tahfeedh-girls-emerald-ivory.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 7-year-old Ugandan Muslim girl wearing Jiddah's Branded Tahfeedh Sharia & Jilbab Concept (inspired by East African Bayan Learning Centre Tahfeedh elegance): ` +
      'ankle-length flowing modest deep forest-emerald Sharia/skirt with subtle burnt-orange hem & sleeve-cuff trim, ' +
      'topped with a long flowing hip-to-knee-length crisp pure white overhead Jilbab carrying the green-and-gold embroidered Jiddah shield crest on the left chest, and neat polished black leather flats.',
  },
  {
    file: 'girl-senior-tahfeedh-emerald-ivory.webp',
    refs: ['tahfeedh-girls-emerald-ivory.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim girl wearing Jiddah's Branded Tahfeedh Sharia & Jilbab Concept (inspired by East African Bayan Learning Centre Tahfeedh elegance): ` +
      'ankle-length flowing modest deep forest-emerald Sharia/skirt with subtle burnt-orange hem & sleeve-cuff trim, ' +
      'topped with a long flowing hip-to-knee-length crisp pure white overhead Jilbab carrying the green-and-gold embroidered Jiddah shield crest on the left chest, and neat polished black leather flats.',
  },
  {
    file: 'girl-young-tahfeedh-obsidian.webp',
    refs: ['tahfeedh-girls-obsidian-emerald.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 7-year-old Ugandan Muslim girl wearing Jiddah's Branded Tahfeedh Obsidian Sharia & Emerald Jilbab Concept (inspired by East African Bayan Learning Centre Tahfeedh elegance): ` +
      'ankle-length flowing modest obsidian-charcoal Sharia/skirt with subtle burnt-orange hem & cuff piping, ' +
      'topped with a long flowing hip-to-knee-length deep forest-emerald overhead Jilbab carrying the white embroidered Jiddah shield crest on the left chest, and neat polished black leather flats.',
  },
  {
    file: 'girl-senior-tahfeedh-obsidian.webp',
    refs: ['tahfeedh-girls-obsidian-emerald.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim girl wearing Jiddah's Branded Tahfeedh Obsidian Sharia & Emerald Jilbab Concept (inspired by East African Bayan Learning Centre Tahfeedh elegance): ` +
      'ankle-length flowing modest obsidian-charcoal Sharia/skirt with subtle burnt-orange hem & cuff piping, ' +
      'topped with a long flowing hip-to-knee-length deep forest-emerald overhead Jilbab carrying the white embroidered Jiddah shield crest on the left chest, and neat polished black leather flats.',
  },

  // ── BOYS (NURSERY & LOWER AGES 4–8 + UPPER PRIMARY AGES 9–13) ───────────
  {
    file: 'boy-young-daily.webp',
    refs: ['daily-boys-shirt.webp', 'daily-boys-trouser.webp', 'boys-kufi-white.webp', 'socks-green-orange.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim boy wearing the exact Boys' Daily Class Uniform: ` +
      'vivid burnt-orange short-sleeve collared button-up shirt with chest Jiddah crest, tailored dark forest-green trousers, ' +
      'pure white embroidered Islamic kufi cap with subtle green & orange rim piping, green orange-striped socks, and polished black leather shoes.',
  },
  {
    file: 'boy-senior-daily.webp',
    refs: ['daily-boys-shirt.webp', 'daily-boys-trouser.webp', 'boys-kufi-white.webp', 'socks-green-orange.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim boy wearing the exact Boys' Daily Class Uniform: ` +
      'vivid burnt-orange short-sleeve collared button-up shirt with chest Jiddah crest, tailored dark forest-green trousers, ' +
      'pure white embroidered Islamic kufi cap with subtle green & orange rim piping, green orange-striped socks, and polished black leather shoes.',
  },
  {
    file: 'boy-young-sweater.webp',
    refs: ['sweater-unisex.webp', 'daily-boys-shirt.webp', 'daily-boys-trouser.webp', 'boys-kufi-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim boy wearing the Cold-Weather Sweater Kit: ` +
      'deep forest-green V-neck knit sweater with twin burnt-orange & cream stripes over his orange shirt collar, ' +
      'tailored dark forest-green trousers, jet-black Islamic kufi cap, and polished black leather shoes.',
  },
  {
    file: 'boy-senior-sweater.webp',
    refs: ['sweater-unisex.webp', 'daily-boys-shirt.webp', 'daily-boys-trouser.webp', 'boys-kufi-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim boy wearing the Cold-Weather Sweater Kit: ` +
      'deep forest-green V-neck knit sweater with twin burnt-orange & cream stripes over his orange shirt collar, ' +
      'tailored dark forest-green trousers, jet-black Islamic kufi cap, and polished black leather shoes.',
  },
  {
    file: 'boy-young-sports-jidah.webp',
    refs: ['sports-jidah-boys-front.webp', 'sports-boys-trouser.webp', 'socks-sports-white-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 6-year-old Ugandan Muslim boy wearing JIDAH House Boys' Sportswear: ` +
      'bright emerald-green short-sleeve V-neck house shirt with white cuff trim and school crest, ' +
      'charcoal-black elasticated jogger track trousers with triple white Adidas-style side stripes, ' +
      'crisp white socks with twin black stripes, and clean white athletic sneakers.',
  },
  {
    file: 'boy-senior-sports-jidah.webp',
    refs: ['sports-jidah-boys-front.webp', 'sports-boys-trouser.webp', 'socks-sports-white-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim boy wearing JIDAH House Boys' Sportswear: ` +
      'bright emerald-green short-sleeve V-neck house shirt with white cuff trim and school crest, ' +
      'charcoal-black elasticated jogger track trousers with triple white Adidas-style side stripes, ' +
      'crisp white socks with twin black stripes, and clean white athletic sneakers.',
  },
  {
    file: 'boy-senior-tahfeedh-ivory.webp',
    refs: ['tahfeedh-boys-ivory.webp', 'boys-kufi-white.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim boy wearing Jiddah's Branded Warm-Ivory Tahfeedh Kanzu Concept: ` +
      'full-length bespoke warm-ivory linen kanzu with dark forest-green & burnt-orange collar/placket embroidery and left-chest Jiddah crest, ' +
      'pure white kufi cap, and polished black leather shoes.',
  },
  {
    file: 'boy-senior-tahfeedh-emerald.webp',
    refs: ['tahfeedh-boys-emerald.webp', 'boys-kufi-black.webp'],
    prompt:
      `${STUDIO_BRIEF} Subject: fictional 11-year-old Ugandan Muslim boy wearing Jiddah's Branded Heritage Emerald Tahfeedh Kanzu Concept: ` +
      'full-length bespoke deep forest-emerald kanzu with burnt-orange collar/placket piping and light embroidered Jiddah crest, ' +
      'jet-black kufi cap, and polished black leather shoes.',
  },
];

async function generateLook(look) {
  const parts = [{ text: look.prompt }];
  for (const ref of look.refs) {
    const p = path.join(CUT_DIR, ref);
    if (!fs.existsSync(p)) continue;
    const pngBuf = await sharp(p).resize(768, 768, { fit: 'inside' }).png().toBuffer();
    parts.push({
      inlineData: {
        mimeType: 'image/png',
        data: pngBuf.toString('base64'),
      },
    });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: { responseModalities: ['IMAGE'] },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status} on ${look.file}: ${text.slice(0, 300)}`);
  }

  const json = await res.json();
  const imgPart = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!imgPart) throw new Error(`No image returned for ${look.file}`);

  const rawBuf = Buffer.from(imgPart.inlineData.data, 'base64');
  const isCutout = look.file.startsWith('../cutouts/');
  const outPath = path.resolve(OUT_DIR, look.file);
  if (isCutout) {
    await sharp(rawBuf).resize(900, 900, { fit: 'inside' }).webp({ quality: 92 }).toFile(outPath);
  } else {
    await sharp(rawBuf)
      .resize(720, 960, { fit: 'cover', position: 'top' })
      .webp({ quality: 90 })
      .toFile(outPath);
  }

  console.log(`✓ Saved ${look.file}`);
}

const ALL_JOBS = [...CUTOUT_SHOOTS, ...LOOKS];
const queue = FILTER ? ALL_JOBS.filter((l) => l.file.includes(FILTER)) : ALL_JOBS;
console.log(`Shooting ${queue.length} hyper-realistic studio assets via ${MODEL}...`);
for (const look of queue) {
  await generateLook(look);
}
console.log('Done! Run `PREVIEW=1 npm run build && node scripts/verify-spirit-shop.mjs` to verify.');
