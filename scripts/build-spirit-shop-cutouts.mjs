import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const GRAD = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/grad-copies';
const BRAIN = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2';
const OUT = path.resolve('public/images/spirit-shop/cutouts');
const SCRATCH = `${BRAIN}/scratch/cutouts-verify`;
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

/**
 * Deterministic studio-grade garment extractor:
 * 1. Crops tightly around garment (excluding hangers/bars/floors)
 * 2. Multi-cluster perimeter background sampling + color/saturation protection
 * 3. Border-seeded BFS flood-fill (protects interior white cuffs, crests, buttons & prints)
 * 4. Largest Connected Component isolation (eliminates 100% of floating background specks!)
 * 5. Anti-aliased 1.5px edge feathering + crisp tight trim + 4% padding
 */
async function extractGarment(inputPath, outFile, opts = {}) {
  const {
    maxDim = 1050,
    crop = null,
    mode = 'colored', // 'studio' | 'colored' | 'dark-stripe' | 'veil-green' | 'veil-bw'
    tol = 42,
    satMin = 0.24,
    hueKeep = null, // optional function (r,g,b,sat,lum) => boolean for strict protection
    hollowOval = null, // { cx, cy, rx, ry, fillHex, rimHex } to replace masked face oval with clean hollow veil interior
    shortenSleeves = false, // cuts long sleeves cleanly to mid-bicep + adds crisp white cuff trim
  } = opts;

  let pipe = sharp(inputPath).rotate();
  const rawMeta = await pipe.metadata();
  if (crop) {
    pipe = pipe.extract({
      left: Math.round(rawMeta.width * crop.left),
      top: Math.round(rawMeta.height * crop.top),
      width: Math.round(rawMeta.width * crop.width),
      height: Math.round(rawMeta.height * crop.height),
    });
  }

  const { data, info } = await pipe
    .resize(maxDim, maxDim, { fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);

  // Sample border reference colors
  const bgSamples = [];
  const samplePx = (x, y) => {
    const idx = (y * w + x) * 4;
    bgSamples.push([rgba[idx], rgba[idx + 1], rgba[idx + 2]]);
  };
  const stepX = Math.max(2, Math.floor(w / 70));
  const stepY = Math.max(2, Math.floor(h / 70));
  for (let x = 0; x < w; x += stepX) { samplePx(x, 2); samplePx(x, h - 3); }
  for (let y = 0; y < h; y += stepY) { samplePx(2, y); samplePx(w - 3, y); }

  const clusters = [];
  for (const s of bgSamples) {
    if (!clusters.some((c) => Math.abs(c[0] - s[0]) + Math.abs(c[1] - s[1]) + Math.abs(c[2] - s[2]) < 24)) {
      clusters.push(s);
    }
  }
  // Top-left studio corner reference for pure studio mode
  const cornerRef = [rgba[8], rgba[9], rgba[10]];

  const isBg = (idx) => {
    const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
    const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
    const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
    const lum = r * 0.299 + g * 0.587 + b * 0.114;

    if (hueKeep && hueKeep(r, g, b, sat, lum)) return false;

    if (mode === 'studio') {
      const dc = Math.hypot(r - cornerRef[0], g - cornerRef[1], b - cornerRef[2]);
      return dc < 18 && sat < 0.08 && lum > 226;
    }

    if (mode === 'dark-stripe') {
      // Glossy charcoal-black athletic fabric (cool neutral/bluish, r - b < 9) + crisp white stripes (lum > 192 && sat < 0.14)
      // Background steel door is warm brownish-grey (r > b + 6 && lum > 105 && lum < 210)
      if (lum < 98 && (r - b) < 11) return false;
      if (lum > 194 && sat < 0.13 && (r - b) < 10) return false;
      if (lum < 138 && (b >= r - 4) && sat < 0.20) return false; // specular sheen on black polyester
      for (const c of clusters) {
        if (Math.hypot(r - c[0], g - c[1], b - c[2]) < tol) return true;
      }
      return (r - b) > 5 && lum > 95 && lum < 215 && sat < 0.24;
    }

    if (mode === 'veil-green') {
      // Protect vivid emerald green veil (g clearly > r and g > b) + white crest inside
      if (g > r + 24 && g > b + 12 && sat > 0.28) return false;
      return true;
    }

    if (mode === 'veil-bw') {
      // Protect deep black veil half (lum < 78) + bright white veil half (lum > 190 && sat < 0.14) + grey mask oval + green crest
      if (lum < 78 && sat < 0.38) return false;
      if (lum > 190 && sat < 0.14 && (r - b) < 14) return false;
      if (g > r + 18 && g > b + 8) return false;
      // Bridge across the solid #D6DBD8 mask oval so both black & white halves stay one connected component!
      if (Math.abs(r - 214) < 12 && Math.abs(g - 219) < 12 && Math.abs(b - 216) < 12) return false;
      return true;
    }

    // 'colored' default
    if (sat >= satMin && lum > 20) return false;
    for (const c of clusters) {
      if (Math.hypot(r - c[0], g - c[1], b - c[2]) < tol) return true;
    }
    return sat < 0.16 && lum > 78 && lum < 218;
  };

  // BFS border flood-fill
  const visited = new Uint8Array(w * h);
  const bgMask = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  const tryPush = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4)) {
      visited[p] = 1;
      bgMask[p] = 1;
      queue[tail++] = p;
    }
  };
  for (let x = 0; x < w; x++) { tryPush(x, 0); tryPush(x, h - 1); }
  for (let y = 0; y < h; y++) { tryPush(0, y); tryPush(w - 1, y); }

  // Optional extra interior background seed points (e.g. armpit pockets, under-waist)
  if (opts.extraSeeds) {
    for (const [fx, fy] of opts.extraSeeds) {
      const sx = Math.min(w - 1, Math.max(0, Math.round(w * fx)));
      const sy = Math.min(h - 1, Math.max(0, Math.round(h * fy)));
      const p = sy * w + sx;
      if (!visited[p]) { visited[p] = 1; bgMask[p] = 1; queue[tail++] = p; }
    }
  }
  while (head < tail) {
    const p = queue[head++];
    const x = p % w, y = (p - x) / w;
    if (x > 0) tryPush(x - 1, y);
    if (x < w - 1) tryPush(x + 1, y);
    if (y > 0) tryPush(x, y - 1);
    if (y < h - 1) tryPush(x, y + 1);
  }

  // Keep ONLY the Largest Connected Component of foreground pixels! (Eliminates all floating door/wall specks)
  const compId = new Int32Array(w * h);
  let curComp = 0;
  let bestComp = 0, bestSize = 0;
  const bfsQ = new Int32Array(w * h);

  for (let i = 0; i < w * h; i++) {
    if (bgMask[i] || compId[i] !== 0) continue;
    curComp++;
    let qh = 0, qt = 0;
    bfsQ[qt++] = i;
    compId[i] = curComp;
    while (qh < qt) {
      const p = bfsQ[qh++];
      const x = p % w, y = (p - x) / w;
      if (x > 0 && !bgMask[p - 1] && compId[p - 1] === 0) { compId[p - 1] = curComp; bfsQ[qt++] = p - 1; }
      if (x < w - 1 && !bgMask[p + 1] && compId[p + 1] === 0) { compId[p + 1] = curComp; bfsQ[qt++] = p + 1; }
      if (y > 0 && !bgMask[p - w] && compId[p - w] === 0) { compId[p - w] = curComp; bfsQ[qt++] = p - w; }
      if (y < h - 1 && !bgMask[p + w] && compId[p + w] === 0) { compId[p + w] = curComp; bfsQ[qt++] = p + w; }
    }
    if (qt > bestSize) { bestSize = qt; bestComp = curComp; }
  }

  for (let i = 0; i < w * h; i++) {
    if (compId[i] !== bestComp) bgMask[i] = 1;
  }

  // Apply anti-aliased edge feathering (2-pass smooth alpha transition)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      if (bgMask[p]) {
        rgba[p * 4 + 3] = 0;
      } else {
        let bgN = 0;
        if (x > 0 && bgMask[p - 1]) bgN++;
        if (x < w - 1 && bgMask[p + 1]) bgN++;
        if (y > 0 && bgMask[p - w]) bgN++;
        if (y < h - 1 && bgMask[p + w]) bgN++;
        if (bgN >= 3) rgba[p * 4 + 3] = 35;
        else if (bgN === 2) rgba[p * 4 + 3] = 140;
        else if (bgN === 1) rgba[p * 4 + 3] = 215;
      }
    }
  }

  let imgBuf = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();

  // For wearer-removed veils: replace the grey face oval with a soft shaded hollow hood interior
  if (hollowOval) {
    const { cx, cy, rx, ry, fillA, fillB } = hollowOval;
    const ox = Math.round(w * cx), oy = Math.round(h * cy);
    const orx = Math.round(w * rx), ory = Math.round(h * ry);
    const ovalSvg = Buffer.from(`
      <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="hoodIn" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stop-color="${fillA}"/>
            <stop offset="100%" stop-color="${fillB}"/>
          </radialGradient>
        </defs>
        <ellipse cx="${ox}" cy="${oy}" rx="${orx}" ry="${ory}" fill="url(#hoodIn)"/>
      </svg>
    `);
    imgBuf = await sharp(imgBuf).composite([{ input: ovalSvg, blend: 'atop' }]).png().toBuffer();
  }

  // Trim tightly first
  let trimmed = await sharp(imgBuf).trim({ threshold: 12 }).png().toBuffer();
  let tm = await sharp(trimmed).metadata();

  // For Boys' Short-Sleeve Sports Shirts (derived from Girls' real long-sleeve photos!):
  // Shorten ONLY the lower outer sleeve regions below mid-bicep while preserving 100% of torso, crest & real back slogans!
  if (shortenSleeves) {
    const tw = tm.width, th = tm.height;
    // Mask out lower left & right hanging forearms (x < 0.22 or x > 0.78 when y > 0.44) cleanly along a natural diagonal sleeve hem,
    // and overlay a subtle crisp white athletic cuff band at mid-bicep!
    const cutMask = Buffer.from(`
      <svg width="${tw}" height="${th}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${tw}" height="${th}" fill="white"/>
        <!-- Remove lower hanging sleeves cleanly below mid-bicep -->
        <polygon points="0,${Math.round(th*0.43)} ${Math.round(tw*0.185)},${Math.round(th*0.46)} ${Math.round(tw*0.17)},${th} 0,${th}" fill="black"/>
        <polygon points="${tw},${Math.round(th*0.43)} ${Math.round(tw*0.815)},${Math.round(th*0.46)} ${Math.round(tw*0.83)},${th} ${tw},${th}" fill="black"/>
      </svg>
    `);
    const cuffSvg = Buffer.from(`
      <svg width="${tw}" height="${th}" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,${Math.round(th*0.405)} ${Math.round(tw*0.188)},${Math.round(th*0.435)} ${Math.round(tw*0.185)},${Math.round(th*0.468)} 0,${Math.round(th*0.438)}" fill="#F6F8F7" fill-opacity="0.96"/>
        <polygon points="${tw},${Math.round(th*0.405)} ${Math.round(tw*0.812)},${Math.round(th*0.435)} ${Math.round(tw*0.815)},${Math.round(th*0.468)} ${tw},${Math.round(th*0.438)}" fill="#F6F8F7" fill-opacity="0.96"/>
      </svg>
    `);
    // Apply sleeve cuff onto existing alpha, then mask off lower hanging forearms
    const withCuffs = await sharp(trimmed).composite([{ input: cuffSvg, blend: 'atop' }]).png().toBuffer();
    const maskRaw = await sharp(cutMask).greyscale().raw().toBuffer();
    const srcRaw = await sharp(withCuffs).ensureAlpha().raw().toBuffer();
    const outRaw = new Uint8Array(srcRaw);
    for (let i = 0; i < tw * th; i++) {
      if (maskRaw[i] < 128) outRaw[i * 4 + 3] = 0;
    }
    trimmed = await sharp(outRaw, { raw: { width: tw, height: th, channels: 4 } }).trim({ threshold: 12 }).png().toBuffer();
    tm = await sharp(trimmed).metadata();
  }

  const pad = Math.round(Math.max(tm.width, tm.height) * 0.04);
  const finalPath = path.join(OUT, outFile);
  await sharp(trimmed)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(900, 900, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 95 })
    .toFile(finalPath);

  const kb = Math.round(fs.statSync(finalPath).size / 1024);
  console.log(`OK  ${outFile.padEnd(36)} ${tm.width}x${tm.height}  ${kb} KB`);
}

// Color protection helpers tailored to real Jiddah fabrics
const keepOrange = (r, g, b, sat) => r > 150 && r > g + 35 && r > b + 65 && sat > 0.42;
const keepGreen = (r, g, b, sat) => g > r + 12 && g > b + 4 && sat > 0.22;
const keepRed = (r, g, b, sat) => r > 140 && r > g + 55 && r > b + 45 && sat > 0.45;
const keepBlue = (r, g, b, sat) => b > 120 && b > r + 35 && sat > 0.38;

// 1. DAILY CLASS UNIFORM
await extractGarment(`${GRAD}/IMG20261216183538.jpg`, 'daily-girls-dress.webp', {
  crop: { left: 0.02, top: 0.16, width: 0.90, height: 0.76 },
  tol: 46, satMin: 0.22,
  hueKeep: (r, g, b, sat) => keepOrange(r, g, b, sat) || (g > r + 4 && g > b + 2 && sat > 0.14),
});
await extractGarment(`${BRAIN}/veil_daily_ghost_mannequin_v2_1797446893116.jpg`, 'daily-girls-veil.webp', {
  mode: 'studio',
});
await extractGarment(`${GRAD}/IMG20261216182707.jpg`, 'daily-boys-shirt.webp', {
  crop: { left: 0.0, top: 0.20, width: 0.88, height: 0.54 },
  tol: 48, satMin: 0.36, hueKeep: keepOrange,
  extraSeeds: [[0.14, 0.80], [0.85, 0.80]],
});
await extractGarment(`${GRAD}/IMG20261216183130.jpg`, 'daily-boys-trouser.webp', {
  crop: { left: 0.14, top: 0.42, width: 0.72, height: 0.56 },
  tol: 48, satMin: 0.24, hueKeep: keepGreen,
});

// 2. OFFICIAL UNISEX FOREST-GREEN V-NECK SWEATER
await extractGarment(`${GRAD}/IMG20261216183800.jpg`, 'sweater-unisex.webp', {
  crop: { left: 0.0, top: 0.24, width: 0.98, height: 0.39 },
  tol: 56, satMin: 0.24,
  hueKeep: (r, g, b, sat) => keepGreen(r, g, b, sat) || keepOrange(r, g, b, sat),
  extraSeeds: [[0.50, 0.96], [0.22, 0.88], [0.78, 0.88]],
});

// 3. BOARDING WEEKEND WEAR (ALL-GREEN)
await extractGarment(`${GRAD}/IMG20261216184714.jpg`, 'weekend-girls-dress.webp', {
  crop: { left: 0.04, top: 0.14, width: 0.92, height: 0.76 },
  tol: 44, satMin: 0.26, hueKeep: keepGreen,
});
await extractGarment(`${BRAIN}/scratch/veil-masked/veil-weekend-masked.jpg`, 'weekend-girls-veil.webp', {
  mode: 'veil-green',
  crop: { left: 0.0, top: 0.11, width: 0.96, height: 0.78 },
  hollowOval: { cx: 0.48, cy: 0.39, rx: 0.21, ry: 0.29, fillA: '#087A3E', fillB: '#043E1E' },
});
await extractGarment(`${GRAD}/IMG20261216184935.jpg`, 'weekend-boys-shirt.webp', {
  crop: { left: 0.0, top: 0.22, width: 1.0, height: 0.56 },
  tol: 44, satMin: 0.26, hueKeep: keepGreen,
});
await extractGarment(`${GRAD}/IMG20261216185131.jpg`, 'weekend-boys-trouser.webp', {
  crop: { left: 0.12, top: 0.14, width: 0.78, height: 0.78 },
  tol: 44, satMin: 0.26, hueKeep: keepGreen,
});

// 4. FOUR HOUSES SPORTSWEAR — GIRLS LONG-SLEEVE & BOYS SHORT-SLEEVE (REAL PRINTS UNTOUCHED!)
// JIDAH (Green)
await extractGarment(`${GRAD}/IMG20261216185552.jpg`, 'sports-jidah-girls-front.webp', {
  crop: { left: 0.04, top: 0.18, width: 0.92, height: 0.60 },
  tol: 44, satMin: 0.28, hueKeep: keepGreen,
});
await extractGarment(`${GRAD}/IMG20261216185625.jpg`, 'sports-jidah-girls-back.webp', {
  crop: { left: 0.04, top: 0.19, width: 0.92, height: 0.59 },
  tol: 44, satMin: 0.28, hueKeep: keepGreen,
});
await extractGarment(`${BRAIN}/boys_short_sleeve_green_jersey_1797446872872.jpg`, 'sports-jidah-boys-front.webp', {
  mode: 'studio',
});
await extractGarment(`${GRAD}/IMG20261216185625.jpg`, 'sports-jidah-boys-back.webp', {
  crop: { left: 0.04, top: 0.19, width: 0.92, height: 0.59 },
  tol: 44, satMin: 0.28, hueKeep: keepGreen, shortenSleeves: true,
});

// MADIINAH (Red)
await extractGarment(`${GRAD}/IMG20261216185229.jpg`, 'sports-madiinah-girls-front.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.60 },
  tol: 44, satMin: 0.34, hueKeep: keepRed,
});
await extractGarment(`${GRAD}/IMG20261216185321.jpg`, 'sports-madiinah-girls-back.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.34, hueKeep: keepRed,
});
await extractGarment(`${GRAD}/IMG20261216185229.jpg`, 'sports-madiinah-boys-front.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.60 },
  tol: 44, satMin: 0.34, hueKeep: keepRed, shortenSleeves: true,
});
await extractGarment(`${GRAD}/IMG20261216185321.jpg`, 'sports-madiinah-boys-back.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.34, hueKeep: keepRed, shortenSleeves: true,
});

// MAKKAH (Orange)
await extractGarment(`${GRAD}/IMG20261216185453.jpg`, 'sports-makkah-girls-front.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.34, hueKeep: keepOrange,
});
await extractGarment(`${GRAD}/IMG20261216185434.jpg`, 'sports-makkah-girls-back.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.34, hueKeep: keepOrange,
});
await extractGarment(`${GRAD}/IMG20261216185453.jpg`, 'sports-makkah-boys-front.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.34, hueKeep: keepOrange, shortenSleeves: true,
});
await extractGarment(`${GRAD}/IMG20261216185434.jpg`, 'sports-makkah-boys-back.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.34, hueKeep: keepOrange, shortenSleeves: true,
});

// RIYADH (Blue)
await extractGarment(`${GRAD}/IMG20261216185735.jpg`, 'sports-riyadh-girls-front.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.32, hueKeep: keepBlue,
});
await extractGarment(`${GRAD}/IMG20261216185717.jpg`, 'sports-riyadh-girls-back.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.32, hueKeep: keepBlue,
});
await extractGarment(`${GRAD}/IMG20261216185735.jpg`, 'sports-riyadh-boys-front.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.32, hueKeep: keepBlue, shortenSleeves: true,
});
await extractGarment(`${GRAD}/IMG20261216185717.jpg`, 'sports-riyadh-boys-back.webp', {
  crop: { left: 0.02, top: 0.19, width: 0.96, height: 0.59 },
  tol: 44, satMin: 0.32, hueKeep: keepBlue, shortenSleeves: true,
});

// 5. SPORTS BOTTOMS & TWO-TONE SPORTS VEIL
await extractGarment(`${GRAD}/IMG20261216185915.jpg`, 'sports-girls-skirt-trouser.webp', {
  mode: 'dark-stripe',
  crop: { left: 0.05, top: 0.19, width: 0.90, height: 0.68 },
  tol: 32,
});
await extractGarment(`${GRAD}/IMG20261216190051.jpg`, 'sports-boys-trouser.webp', {
  mode: 'dark-stripe',
  crop: { left: 0.12, top: 0.18, width: 0.76, height: 0.70 },
  tol: 32,
});
await extractGarment(`${BRAIN}/scratch/veil-masked/veil-sports-masked.jpg`, 'sports-girls-veil.webp', {
  mode: 'veil-bw',
  crop: { left: 0.12, top: 0.19, width: 0.76, height: 0.65 },
  hollowOval: { cx: 0.49, cy: 0.39, rx: 0.185, ry: 0.265, fillA: '#2D3431', fillB: '#121815' },
});

// 6. OFFICIAL SOCKS (cleanly cropped & framed)
await extractGarment(`${GRAD}/IMG20261216190406.jpg`, 'socks-green-orange.webp', {
  crop: { left: 0.24, top: 0.12, width: 0.52, height: 0.74 },
  tol: 42, satMin: 0.28,
  hueKeep: (r, g, b, sat) => keepGreen(r, g, b, sat) || keepOrange(r, g, b, sat),
});

// Generate full dark-stage inspection sheet of ALL cutouts!
const allFiles = fs.readdirSync(OUT).filter((f) => f.endsWith('.webp')).sort();
const cols = 5, cw = 260, ch = 290;
const rows = Math.ceil(allFiles.length / cols);
const comps = [];
for (let i = 0; i < allFiles.length; i++) {
  const f = allFiles[i];
  const b = await sharp(path.join(OUT, f)).resize(cw - 24, ch - 46, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  const col = i % cols, row = Math.floor(i / cols);
  comps.push({
    input: b,
    left: col * cw + Math.round((cw - m.width) / 2),
    top: row * ch + Math.round((ch - 32 - m.height) / 2),
  });
  const lbl = Buffer.from(`<svg width="${cw}" height="28"><rect width="${cw}" height="28" fill="#071911"/><text x="6" y="19" font-family="Arial" font-size="11.5" font-weight="bold" fill="#F2B830">${f.replace('.webp','')}</text></svg>`);
  comps.push({ input: lbl, left: col * cw, top: row * ch + (ch - 28) });
}
await sharp({ create: { width: cols * cw, height: rows * ch, channels: 4, background: { r: 14, g: 42, b: 29, alpha: 1 } } })
  .composite(comps).jpeg({ quality: 88 }).toFile(`${SCRATCH}/all-cutouts-sheet.jpg`);
console.log(`Built ${allFiles.length} real cutouts + verification board!`);
