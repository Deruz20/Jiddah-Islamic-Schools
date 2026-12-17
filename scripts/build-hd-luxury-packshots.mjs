import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const BRAIN = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2';
const GRAD = `${BRAIN}/scratch/grad-copies`;
const OUT_CUT = path.resolve('public/images/spirit-shop/cutouts');
const OUT_MOD = path.resolve('public/images/spirit-shop/models');
const OUT_UNI = path.resolve('public/images/uniforms');
const SCRATCH = `${BRAIN}/scratch/hd-luxury-verify`;

fs.mkdirSync(OUT_CUT, { recursive: true });
fs.mkdirSync(OUT_MOD, { recursive: true });
fs.mkdirSync(OUT_UNI, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

/**
 * Clean studio ghost-mannequin extractor for seamless light studio packshots (#F6F5F2).
 * Strips both pure background AND soft neutral grey floor shadows connected to the border,
 * while preserving crisp interior garment whites (white cuffs, white sports socks, white veil half, stripes).
 */
async function extractStudio(inputPath, opts = {}) {
  const {
    maxDim = 1000,
    lumMin = 212,
    satMax = 0.095,
    shadowLumMin = 150,
    shadowSatMax = 0.065,
    allowShadowStrip = true,
    cornerDistMax = null, // Optional strict color-distance gate against corner studio color (great for white socks / ivory robes!)
  } = opts;

  const { data, info } = await sharp(inputPath)
    .rotate()
    .resize(maxDim, maxDim, { fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);

  const corners = [
    [rgba[16], rgba[17], rgba[18]],
    [rgba[(w - 5) * 4], rgba[(w - 5) * 4 + 1], rgba[(w - 5) * 4 + 2]],
    [rgba[((h - 5) * w + 4) * 4], rgba[((h - 5) * w + 4) * 4 + 1], rgba[((h - 5) * w + 4) * 4 + 2]],
    [rgba[((h - 5) * w + (w - 5)) * 4], rgba[((h - 5) * w + (w - 5)) * 4 + 1], rgba[((h - 5) * w + (w - 5)) * 4 + 2]],
  ];

  const isBg = (idx) => {
    const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
    const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
    const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
    const lum = r * 0.299 + g * 0.587 + b * 0.114;
    if (cornerDistMax !== null) {
      for (const c of corners) {
        if (Math.hypot(r - c[0], g - c[1], b - c[2]) <= cornerDistMax) return true;
      }
      return false;
    }
    if (lum >= lumMin && sat <= satMax) return true;
    if (allowShadowStrip && lum >= shadowLumMin && sat <= shadowSatMax) return true;
    return false;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  const push = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }

  while (head < tail) {
    const p = queue[head++];
    const x = p % w, y = (p - x) / w;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }

  for (let p = 0; p < w * h; p++) {
    if (visited[p]) rgba[p * 4 + 3] = 0;
  }

  // Keep connected components >= 8% of largest (preserves 2-sock pairs, removes stray shadows)
  const fg = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) if (rgba[p * 4 + 3] > 0) fg[p] = 1;

  const compId = new Int32Array(w * h);
  let bestSize = 0, cid = 0;
  const bfsQ = new Int32Array(w * h);
  for (let p = 0; p < w * h; p++) {
    if (!fg[p] || compId[p]) continue;
    cid++;
    let bh = 0, bt = 0;
    compId[p] = cid;
    bfsQ[bt++] = p;
    while (bh < bt) {
      const cur = bfsQ[bh++];
      const x = cur % w, y = (cur - x) / w;
      if (x > 0 && fg[cur - 1] && !compId[cur - 1]) { compId[cur - 1] = cid; bfsQ[bt++] = cur - 1; }
      if (x < w - 1 && fg[cur + 1] && !compId[cur + 1]) { compId[cur + 1] = cid; bfsQ[bt++] = cur + 1; }
      if (y > 0 && fg[cur - w] && !compId[cur - w]) { compId[cur - w] = cid; bfsQ[bt++] = cur - w; }
      if (y < h - 1 && fg[cur + w] && !compId[cur + w]) { compId[cur + w] = cid; bfsQ[bt++] = cur + w; }
    }
    if (bt > bestSize) bestSize = bt;
  }
  const sizes = new Int32Array(cid + 1);
  for (let p = 0; p < w * h; p++) if (compId[p]) sizes[compId[p]]++;
  for (let p = 0; p < w * h; p++) {
    if (compId[p] && sizes[compId[p]] < bestSize * 0.08) rgba[p * 4 + 3] = 0;
  }

  // Soft 1px anti-aliased edge feathering
  const alphaCopy = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) alphaCopy[p] = rgba[p * 4 + 3];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (alphaCopy[p] === 255) {
        const bgN =
          (alphaCopy[p - 1] === 0 ? 1 : 0) +
          (alphaCopy[p + 1] === 0 ? 1 : 0) +
          (alphaCopy[p - w] === 0 ? 1 : 0) +
          (alphaCopy[p + w] === 0 ? 1 : 0);
        if (bgN >= 2) rgba[p * 4 + 3] = 155;
        else if (bgN === 1) rgba[p * 4 + 3] = 218;
      }
    }
  }

  const trimmed = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 10 })
    .png()
    .toBuffer();
  const tm = await sharp(trimmed).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.045);
  return sharp(trimmed)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(900, 900, { fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer();
}

async function saveCutout(buf, filename) {
  const out = path.join(OUT_CUT, filename);
  await sharp(buf).webp({ quality: 90, alphaQuality: 96 }).toFile(out);
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(`HD CUTOUT  ${filename.padEnd(36)} ${kb} KB`);
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

/**
 * Photorealistically re-hue ONLY green jersey fabric pixels while leaving white cuffs,
 * inner neck label, AND dark/white/gold embroidered shield crest lines intact!
 */
async function recolorGreenJersey(pngBuf, targetHue, satScale = 1.0, lumShift = 0, crestEllipse = null) {
  const { data, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (out[idx + 3] < 20) continue;
      const r = out[idx], g = out[idx + 1], b = out[idx + 2];
      const [hue, sat, lum] = rgbToHsl(r, g, b);

      if (crestEllipse) {
        const dx = (x - w * crestEllipse.cx) / (w * crestEllipse.rx);
        const dy = (y - h * crestEllipse.cy) / (h * crestEllipse.ry);
        if (dx * dx + dy * dy <= 1.0 && (lum < 0.34 || sat < 0.28 || lum > 0.68)) {
          continue;
        }
      }

      if (hue >= 72 && hue <= 182 && sat > 0.14) {
        const blend = Math.min(1, (sat - 0.14) / 0.16);
        const newS = Math.min(0.95, sat * satScale);
        const newL = Math.max(0.08, Math.min(0.88, lum + lumShift));
        const [nr, ng, nb] = hslToRgb(targetHue, newS, newL);
        out[idx] = Math.round(r * (1 - blend) + nr * blend);
        out[idx + 1] = Math.round(g * (1 - blend) + ng * blend);
        out[idx + 2] = Math.round(b * (1 - blend) + nb * blend);
      }
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

/**
 * Create clean HD back-view athletic jersey base from ANY crisp HD front V-neck jersey
 * (works seamlessly for BOTH Boys' Short-Sleeve and Girls' Long-Sleeve V-neck jerseys!).
 */
async function createCleanBackJerseyBase(frontPngBuf, crestBox = { x1: 0.56, x2: 0.76, y1: 0.22, y2: 0.49 }) {
  const { data, info } = await sharp(frontPngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);

  // 1. Remove front embroidered crest via feathered mirror from opposite chest
  for (let y = Math.round(h * crestBox.y1); y < Math.round(h * crestBox.y2); y++) {
    for (let x = Math.round(w * crestBox.x1); x < Math.round(w * crestBox.x2); x++) {
      const mx = Math.round(w - 1 - x);
      const dst = (y * w + x) * 4;
      const src = (y * w + mx) * 4;
      if (out[dst + 3] > 200 && out[src + 3] > 200) {
        const fx = Math.min((x - w * crestBox.x1) / 14, (w * crestBox.x2 - x) / 14, 1);
        const fy = Math.min((y - h * crestBox.y1) / 14, (h * crestBox.y2 - y) / 14, 1);
        const t = Math.max(0, Math.min(1, Math.min(fx, fy)));
        out[dst] = Math.round(out[dst] * (1 - t) + out[src] * t);
        out[dst + 1] = Math.round(out[dst + 1] * (1 - t) + out[src + 1] * t);
        out[dst + 2] = Math.round(out[dst + 2] * (1 - t) + out[src + 2] * t);
      }
    }
  }

  // 2. Sample clean upper-chest jersey fabric tone
  let sr = 0, sg = 0, sb = 0, sc = 0;
  for (let y = Math.round(h * 0.26); y < Math.round(h * 0.35); y++) {
    for (let x = Math.round(w * 0.32); x < Math.round(w * 0.44); x++) {
      const i = (y * w + x) * 4;
      if (out[i + 3] > 230) {
        sr += out[i]; sg += out[i + 1]; sb += out[i + 2]; sc++;
      }
    }
  }
  sr /= Math.max(1, sc); sg /= Math.max(1, sc); sb /= Math.max(1, sc);

  // 3. Find exact top-most opaque shoulder row so we NEVER paint outside the collar silhouette
  let topRow = h;
  for (let y = 0; y < h; y++) {
    let rowOpaque = 0;
    for (let x = Math.round(w * 0.34); x < Math.round(w * 0.66); x++) {
      if (out[(y * w + x) * 4 + 3] > 200) rowOpaque++;
    }
    if (rowOpaque > 20) { topRow = y; break; }
  }

  const collarTop = topRow + Math.round(h * 0.015);
  const collarBottom = topRow + Math.round(h * 0.22);
  for (let y = collarTop; y < collarBottom; y++) {
    let leftOpaque = -1, rightOpaque = -1;
    for (let x = Math.round(w * 0.30); x < Math.round(w * 0.50); x++) {
      if (out[(y * w + x) * 4 + 3] > 210) leftOpaque = x;
    }
    for (let x = Math.round(w * 0.70); x > Math.round(w * 0.50); x--) {
      if (out[(y * w + x) * 4 + 3] > 210) rightOpaque = x;
    }
    if (leftOpaque > 0 && rightOpaque > leftOpaque) {
      for (let x = leftOpaque; x <= rightOpaque; x++) {
        const idx = (y * w + x) * 4;
        const r = out[idx], g = out[idx + 1], b = out[idx + 2], a = out[idx + 3];
        const [, sat, lum] = rgbToHsl(r, g, b);
        const isInteriorNeck = a < 245 || (sat < 0.22 && lum > 0.52) || y < topRow + Math.round(h * 0.14);
        if (isInteriorNeck) {
          const rib = y < topRow + Math.round(h * 0.048) ? 0.85 : 0.96;
          out[idx] = Math.round(sr * rib);
          out[idx + 1] = Math.round(sg * rib);
          out[idx + 2] = Math.round(sb * rib);
          out[idx + 3] = 255;
        }
      }
    }
  }

  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

/**
 * Extract the EXACT untouched printed house name & slogan from the real ~/Desktop/grad back photo.
 */
async function extractRealBackPrintMask(gradPhotoPath, cropBox, targetW, opts = {}) {
  const { minDiff = 8, gain = 24, inkRgb = [16, 22, 20] } = opts;
  const meta = await sharp(gradPhotoPath).rotate().metadata();
  const cropBuf = await sharp(gradPhotoPath)
    .rotate()
    .extract({
      left: Math.round(meta.width * cropBox.left),
      top: Math.round(meta.height * cropBox.top),
      width: Math.round(meta.width * cropBox.width),
      height: Math.round(meta.height * cropBox.height),
    })
    .resize(targetW, null)
    .png()
    .toBuffer();

  const { data: orig, info } = await sharp(cropBuf).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { data: blurred } = await sharp(cropBuf).greyscale().blur(15).raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;

  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      const diff = blurred[p] - orig[p];
      const fx = Math.min(x / (w * 0.07), (w - 1 - x) / (w * 0.07), 1);
      const fy = Math.min(y / (h * 0.10), (h - 1 - y) / (h * 0.10), 1);
      const edgeFade = Math.max(0, Math.min(1, Math.min(fx, fy)));
      let alpha = 0;
      if (diff > minDiff) {
        alpha = Math.min(242, Math.round(((diff - minDiff) / gain) * 242 * edgeFade));
      }
      const idx = p * 4;
      rgba[idx] = inkRgb[0];
      rgba[idx + 1] = inkRgb[1];
      rgba[idx + 2] = inkRgb[2];
      rgba[idx + 3] = alpha;
    }
  }
  return sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

// ════════════════════════════════════════════════════════════════════════════
// STEP 1: EXTRACT ALL 17 NANO BANANA HD LUXURY STUDIO PACKSHOTS
// (100% real Nano Banana studio masters — ZERO stitched or formal-pant hacks!)
// ════════════════════════════════════════════════════════════════════════════
const cut = {};
cut['daily-girls-dress'] = await extractStudio(`${BRAIN}/hd_daily_girls_dress_1797451864827.jpg`);
cut['daily-girls-veil'] = await extractStudio(`${BRAIN}/veil_daily_ghost_mannequin_v2_1797446893116.jpg`);
cut['daily-boys-shirt'] = await extractStudio(`${BRAIN}/hd_daily_boys_shirt_1797451874512.jpg`);
cut['daily-boys-trouser'] = await extractStudio(`${BRAIN}/hd_daily_boys_trouser_1797451885801.jpg`, { shadowLumMin: 130, shadowSatMax: 0.08 });
cut['sweater-unisex'] = await extractStudio(`${BRAIN}/hd_sweater_unisex_v2_1797451963205.jpg`, { shadowLumMin: 135, shadowSatMax: 0.08 });
cut['socks-green-orange'] = await extractStudio(`${BRAIN}/hd_socks_official_1797451908314.jpg`, { shadowLumMin: 135, shadowSatMax: 0.08 });
// NEW! Standing ribbed white sports socks with twin jet-black horizontal stripes (corner-distance mask keeps crisp white knit 100% solid!)
cut['socks-sports-white-black'] = await extractStudio(`${BRAIN}/hd_socks_sports_white_black_refined_1797471652064.jpg`, {
  cornerDistMax: 16,
});
cut['weekend-girls-dress'] = await extractStudio(`${BRAIN}/hd_weekend_girls_dress_1797451868861.jpg`);
cut['weekend-girls-veil'] = await extractStudio(`${BRAIN}/hd_weekend_girls_veil_1797451878705.jpg`);
cut['weekend-boys-shirt'] = await extractStudio(`${BRAIN}/hd_weekend_boys_shirt_1797451888398.jpg`);
cut['weekend-boys-trouser'] = await extractStudio(`${BRAIN}/hd_weekend_boys_trouser_1797451899863.jpg`, { shadowLumMin: 130, shadowSatMax: 0.08 });
cut['sports-girls-veil'] = await extractStudio(`${BRAIN}/hd_sports_girls_veil_1797451910512.jpg`, {
  lumMin: 238, satMax: 0.045, allowShadowStrip: false,
});

// BRAND-NEW DEDICATED HD SPORTSWEAR & TAHFEEDH MASTERS!
cut['sports-jidah-boys-front'] = await extractStudio(`${BRAIN}/boys_short_sleeve_green_jersey_1797446872872.jpg`, {
  lumMin: 234, satMax: 0.06, allowShadowStrip: false,
});
cut['sports-jidah-girls-front'] = await extractStudio(`${BRAIN}/hd_sports_girls_shirt_green_v2_1797471559462.jpg`, {
  lumMin: 232, satMax: 0.06, allowShadowStrip: false,
});
cut['sports-girls-skirt-trouser'] = await extractStudio(`${BRAIN}/hd_sports_girls_skirt_trouser_v2_refined_1797471637693.jpg`, {
  lumMin: 230, satMax: 0.06, shadowLumMin: 160, shadowSatMax: 0.05, allowShadowStrip: true,
});
cut['sports-boys-trouser'] = await extractStudio(`${BRAIN}/hd_sports_boys_trouser_v2_1797471577244.jpg`, {
  lumMin: 230, satMax: 0.06, shadowLumMin: 160, shadowSatMax: 0.05, allowShadowStrip: true,
});
// Clean Tahfeedh concept extraction: preserve bright ivory sleeves while stripping right-side studio wall shadow cleanly
{
  const rawT = await extractStudio(`${BRAIN}/hd_tahfeedh_concept_v2_1797471601882.jpg`, {
    cornerDistMax: 9,
  });
  const { data, info } = await sharp(rawT).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (out[idx + 3] === 0) continue;
      // Strip faint neutral-grey wall/floor shadow on the far right (x > 74%) and bottom-most edge (y > 90%)
      const r = out[idx], g = out[idx + 1], b = out[idx + 2];
      const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
      const lum = r * 0.299 + g * 0.587 + b * 0.114;
      if ((x > w * 0.76 && y > h * 0.42 && sat < 0.08 && lum > 175) || (y > h * 0.89 && sat < 0.075 && lum > 165)) {
        out[idx + 3] = 0;
      }
    }
  }
  const trimmedT = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 10 }).png().toBuffer();
  const tm = await sharp(trimmedT).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.045);
  cut['tahfeedh-concept'] = await sharp(trimmedT)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(900, 900, { fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer();
}

// ════════════════════════════════════════════════════════════════════════════
// STEP 2: FOUR HOUSES COLOURWAYS + EXACT REAL UNTOUCHED BACK PRINTS
// ════════════════════════════════════════════════════════════════════════════
const boysBackGreenBase = await createCleanBackJerseyBase(cut['sports-jidah-boys-front'], {
  x1: 0.56, x2: 0.76, y1: 0.22, y2: 0.49,
});
const girlsBackGreenBase = await createCleanBackJerseyBase(cut['sports-jidah-girls-front'], {
  x1: 0.56, x2: 0.74, y1: 0.22, y2: 0.48,
});

const crestEllipseBoys = { cx: 0.655, cy: 0.345, rx: 0.075, ry: 0.085 };
const crestEllipseGirls = { cx: 0.650, cy: 0.340, rx: 0.075, ry: 0.088 };

const HOUSES = [
  { key: 'jidah', hue: null, sat: 1.0, lum: 0, gradBack: `${GRAD}/IMG20261216185625.jpg`, crop: { left: 0.21, top: 0.30, width: 0.58, height: 0.14 }, minDiff: 9, gain: 24 },
  { key: 'madiinah', hue: 352, sat: 1.08, lum: -0.02, gradBack: `${GRAD}/IMG20261216185321.jpg`, crop: { left: 0.23, top: 0.31, width: 0.55, height: 0.14 }, minDiff: 9, gain: 24 },
  { key: 'makkah', hue: 18, sat: 1.12, lum: 0.02, gradBack: `${GRAD}/IMG20261216185434.jpg`, crop: { left: 0.22, top: 0.29, width: 0.56, height: 0.14 }, minDiff: 9, gain: 24 },
  { key: 'riyadh', hue: 218, sat: 1.06, lum: -0.02, gradBack: `${GRAD}/IMG20261216185717.jpg`, crop: { left: 0.25, top: 0.26, width: 0.50, height: 0.16 }, minDiff: 8, gain: 18 },
];

for (const house of HOUSES) {
  if (house.hue !== null) {
    cut[`sports-${house.key}-boys-front`] = await recolorGreenJersey(
      cut['sports-jidah-boys-front'], house.hue, house.sat, house.lum, crestEllipseBoys
    );
    cut[`sports-${house.key}-girls-front`] = await recolorGreenJersey(
      cut['sports-jidah-girls-front'], house.hue, house.sat, house.lum, crestEllipseGirls
    );
  }

  const bBase = house.hue === null ? boysBackGreenBase : await recolorGreenJersey(boysBackGreenBase, house.hue, house.sat, house.lum);
  const gBase = house.hue === null ? girlsBackGreenBase : await recolorGreenJersey(girlsBackGreenBase, house.hue, house.sat, house.lum);
  const bm = await sharp(bBase).metadata();
  const gm = await sharp(gBase).metadata();

  const bInk = await extractRealBackPrintMask(house.gradBack, house.crop, Math.round(bm.width * 0.54), { minDiff: house.minDiff, gain: house.gain });
  const bim = await sharp(bInk).metadata();
  cut[`sports-${house.key}-boys-back`] = await sharp(bBase)
    .composite([{ input: bInk, left: Math.round((bm.width - bim.width) / 2), top: Math.round(bm.height * 0.25) }])
    .png().toBuffer();

  const gInk = await extractRealBackPrintMask(house.gradBack, house.crop, Math.round(gm.width * 0.44), { minDiff: house.minDiff, gain: house.gain });
  const gim = await sharp(gInk).metadata();
  cut[`sports-${house.key}-girls-back`] = await sharp(gBase)
    .composite([{ input: gInk, left: Math.round((gm.width - gim.width) / 2), top: Math.round(gm.height * 0.24) }])
    .png().toBuffer();
}

for (const [name, buf] of Object.entries(cut)) {
  await saveCutout(buf, `${name}.webp`);
}

// Sync public/images/uniforms/ with crisp HD studio cards
async function saveStudioCard(pngBuf, outPath, w = 800, h = 960) {
  const resized = await sharp(pngBuf).resize(Math.round(w * 0.84), Math.round(h * 0.84), { fit: 'inside' }).png().toBuffer();
  const rm = await sharp(resized).metadata();
  const shadowSvg = Buffer.from(`<svg width="${w}" height="${h}"><defs><radialGradient id="s"><stop offset="0%" stop-color="#0D2618" stop-opacity="0.14"/><stop offset="65%" stop-color="#0D2618" stop-opacity="0.03"/><stop offset="100%" stop-color="#0D2618" stop-opacity="0"/></radialGradient></defs><ellipse cx="${w / 2}" cy="${h - 48}" rx="${Math.round(rm.width * 0.36)}" ry="16" fill="url(#s)"/></svg>`);
  await sharp({ create: { width: w, height: h, channels: 4, background: { r: 246, g: 245, b: 242, alpha: 1 } } })
    .composite([
      { input: shadowSvg, left: 0, top: 0 },
      { input: resized, left: Math.round((w - rm.width) / 2), top: Math.round((h - rm.height) / 2) - 8 },
    ])
    .webp({ quality: 90 })
    .toFile(outPath);
}

await saveStudioCard(cut['daily-boys-shirt'], path.join(OUT_UNI, 'boy-regular.webp'));
await saveStudioCard(cut['daily-girls-dress'], path.join(OUT_UNI, 'girl-regular-dress.webp'));
await saveStudioCard(cut['sweater-unisex'], path.join(OUT_UNI, 'boy-sweater.webp'));
await saveStudioCard(cut['sports-jidah-girls-front'], path.join(OUT_UNI, 'girl-green-house.webp'));
await saveStudioCard(cut['sports-jidah-girls-back'], path.join(OUT_UNI, 'girl-green-house-alt.webp'));
await saveStudioCard(cut['sports-riyadh-boys-front'], path.join(OUT_UNI, 'boy-blue-house.webp'));
await saveStudioCard(cut['sports-makkah-boys-front'], path.join(OUT_UNI, 'boy-sport-orange.webp'));
await saveStudioCard(cut['weekend-girls-dress'], path.join(OUT_UNI, 'girl-weekend.webp'));

// ════════════════════════════════════════════════════════════════════════════
// STEP 3: BUILD ALL 32 HD STUDIO ENSEMBLE LOOKS
// (Now pairing BOTH Girls' & Boys' Sports kits with WHITE & BLACK-STRIPED SPORTS SOCKS!)
// ════════════════════════════════════════════════════════════════════════════
async function buildEnsembleImage(gender, age, setKey, outFile) {
  const W = 720, H = 960;
  const isYoung = age === 'young';
  const scale = isYoung ? 0.90 : 1.0;

  const bgSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FAF9F6"/>
          <stop offset="68%" stop-color="#F3F1EC"/>
          <stop offset="100%" stop-color="#EAE6DE"/>
        </linearGradient>
        <radialGradient id="spot" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="floor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0D2618" stop-opacity="0.16"/>
          <stop offset="60%" stop-color="#0D2618" stop-opacity="0.04"/>
          <stop offset="100%" stop-color="#0D2618" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#bg)"/>
      <rect width="${W}" height="${H}" fill="url(#spot)"/>
      <path d="M 110 ${H - 64} L 110 260 A 250 250 0 0 1 610 260 L 610 ${H - 64}" fill="none" stroke="#C9A23F" stroke-opacity="0.22" stroke-width="1.5"/>
      <ellipse cx="${W / 2}" cy="${H - 72}" rx="${Math.round(180 * scale)}" ry="20" fill="url(#floor)"/>
    </svg>
  `);

  const layers = [{ input: bgSvg, left: 0, top: 0 }];
  async function place(buf, maxW, maxH, centerX, topY) {
    const rw = Math.round(maxW * scale);
    const rh = Math.round(maxH * scale);
    const b = await sharp(buf).resize(rw, rh, { fit: 'inside' }).png().toBuffer();
    const m = await sharp(b).metadata();
    layers.push({ input: b, left: Math.round(centerX - m.width / 2), top: Math.round(topY + (isYoung ? 36 : 0)) });
  }

  if (setKey === 'daily') {
    if (gender === 'girl') {
      await place(cut['socks-green-orange'], 165, 195, W / 2, 705);
      await place(cut['daily-girls-dress'], 455, 575, W / 2, 232);
      await place(cut['daily-girls-veil'], 335, 315, W / 2, 72);
    } else {
      await place(cut['socks-green-orange'], 155, 185, W / 2 + 12, 720);
      await place(cut['daily-boys-trouser'], 315, 445, W / 2, 415);
      await place(cut['daily-boys-shirt'], 405, 395, W / 2, 138);
    }
  } else if (setKey === 'sweater') {
    if (gender === 'girl') {
      await place(cut['socks-green-orange'], 165, 195, W / 2, 710);
      await place(cut['daily-girls-dress'], 445, 560, W / 2, 248);
      await place(cut['sweater-unisex'], 425, 380, W / 2, 210);
      await place(cut['daily-girls-veil'], 325, 295, W / 2, 68);
    } else {
      await place(cut['socks-green-orange'], 155, 185, W / 2 + 12, 720);
      await place(cut['daily-boys-trouser'], 315, 440, W / 2, 420);
      await place(cut['daily-boys-shirt'], 390, 360, W / 2, 145);
      await place(cut['sweater-unisex'], 430, 395, W / 2, 165);
    }
  } else if (setKey.startsWith('sports-')) {
    const house = setKey.replace('sports-', '');
    if (gender === 'girl') {
      await place(cut['socks-sports-white-black'], 155, 175, W / 2 + 6, 725);
      await place(cut['sports-girls-skirt-trouser'], 375, 445, W / 2, 392);
      await place(cut[`sports-${house}-girls-front`], 430, 355, W / 2, 185);
      await place(cut['sports-girls-veil'], 295, 280, W / 2, 58);
    } else {
      await place(cut['socks-sports-white-black'], 155, 180, W / 2 + 10, 722);
      await place(cut['sports-boys-trouser'], 325, 430, W / 2, 405);
      await place(cut[`sports-${house}-boys-front`], 400, 370, W / 2, 132);
    }
  } else if (setKey === 'weekend') {
    if (gender === 'girl') {
      await place(cut['weekend-girls-dress'], 455, 610, W / 2, 245);
      await place(cut['weekend-girls-veil'], 310, 300, W / 2, 68);
    } else {
      await place(cut['weekend-boys-trouser'], 320, 455, W / 2, 425);
      await place(cut['weekend-boys-shirt'], 405, 390, W / 2, 142);
    }
  } else if (setKey === 'tahfeedh') {
    await place(cut['tahfeedh-concept'], 465, 695, W / 2, 152);
    if (gender === 'girl') {
      await place(cut['weekend-girls-veil'], 290, 270, W / 2, 64);
    }
  }

  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 246, g: 245, b: 242, alpha: 1 } } })
    .composite(layers)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_MOD, outFile));
}

const SETS = ['daily', 'sweater', 'sports-jidah', 'sports-madiinah', 'sports-makkah', 'sports-riyadh', 'weekend', 'tahfeedh'];
for (const gender of ['girl', 'boy']) {
  for (const age of ['young', 'senior']) {
    for (const setKey of SETS) {
      await buildEnsembleImage(gender, age, setKey, `${gender}-${age}-${setKey}.webp`);
    }
  }
}

// Rebuild light verification sheets (sportswear focus + full catalog)
const sportsNames = [
  'sports-girls-skirt-trouser', 'sports-boys-trouser', 'socks-sports-white-black', 'tahfeedh-concept',
  'sports-jidah-girls-front', 'sports-jidah-girls-back', 'sports-madiinah-girls-front', 'sports-madiinah-girls-back',
  'sports-makkah-girls-front', 'sports-makkah-girls-back', 'sports-riyadh-girls-front', 'sports-riyadh-girls-back',
];
const cols = 4, cw = 280, ch = 330;
const rows = Math.ceil(sportsNames.length / cols);
const sheetComps = [];
for (let i = 0; i < sportsNames.length; i++) {
  const b = await sharp(cut[sportsNames[i]]).resize(cw - 24, ch - 48, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  const col = i % cols, row = Math.floor(i / cols);
  sheetComps.push({ input: b, left: col * cw + Math.round((cw - m.width) / 2), top: row * ch + Math.round((ch - 32 - m.height) / 2) });
  const lbl = Buffer.from(`<svg width="${cw}" height="26"><rect width="${cw}" height="26" fill="#ECE9E2"/><text x="8" y="17" font-family="Arial" font-size="11.5" font-weight="bold" fill="#0D2618">${sportsNames[i]}</text></svg>`);
  sheetComps.push({ input: lbl, left: col * cw, top: row * ch + (ch - 26) });
}
await sharp({ create: { width: cols * cw, height: rows * ch, channels: 4, background: { r: 246, g: 245, b: 242, alpha: 1 } } })
  .composite(sheetComps).jpeg({ quality: 92 }).toFile(`${SCRATCH}/sportswear-v2-sheet.jpg`);

const sampleSportsModels = [
  'girl-young-sports-jidah.webp', 'girl-senior-sports-madiinah.webp',
  'boy-young-sports-makkah.webp', 'boy-senior-sports-riyadh.webp',
  'girl-young-tahfeedh.webp', 'boy-senior-tahfeedh.webp',
];
const mComps = [];
for (let i = 0; i < sampleSportsModels.length; i++) {
  const b = await sharp(path.join(OUT_MOD, sampleSportsModels[i])).resize(280, 373).png().toBuffer();
  const col = i % 3, row = Math.floor(i / 3);
  mComps.push({ input: b, left: col * 290 + 5, top: row * 383 + 5 });
}
await sharp({ create: { width: 3 * 290, height: 2 * 383, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
  .composite(mComps).jpeg({ quality: 92 }).toFile(`${SCRATCH}/sportswear-ensembles-v2.jpg`);

console.log('ALL 31 HD CUTOUTS + 32 ENSEMBLES BUILT WITH NEW SPORTSWEAR MASTERS!');
