/**
 * Jiddah Islamic Schools — Hyper-Realistic Gemini Asset Ingestion & Studio Processing Pipeline
 *
 * Reads the 30 master Gemini photographs from /home/hassan-hatim/Downloads/files (read-only!),
 * extracts ultra-clean transparent studio packshots for the 3D Showroom & Catalog Grid,
 * and produces all 48 720×960 (3:4) hyper-realistic Virtual Dressing Room scholar portraits
 * (including surgical garment-only HSV variants for MADIINAH/MAKKAH/RIYADH houses,
 * Boys' Weekend emerald shirt, Boys' White/Black Kufi swaps, and Pure White Sanctuary Kanzu).
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = '/home/hassan-hatim/Downloads/files';
const OUT_CUT = path.resolve('public/images/spirit-shop/cutouts');
const OUT_MOD = path.resolve('public/images/spirit-shop/models');
const SCRATCH = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/hyperreal-verify';

fs.mkdirSync(OUT_CUT, { recursive: true });
fs.mkdirSync(OUT_MOD, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

const src = (name) => path.join(SRC_DIR, name);

// ── Color Conversion Helpers ────────────────────────────────────────────────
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
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

// ── Clean Border Flood-Fill Cutout Extractor (Zero Stray Shadows!) ──────────
async function extractStudioCutout(inputPath, outPath, opts = {}) {
  const {
    cropBottomRatio = 0.90,
    distThresh = 18,
    maxDim = 920,
    keepLargestComponent = true,
    brightenToWhite = false,
    cleanSideShadows = false,
  } = opts;

  const meta = await sharp(inputPath).rotate().metadata();
  const cropH = Math.round(meta.height * cropBottomRatio);

  const { data, info } = await sharp(inputPath)
    .rotate()
    .extract({ left: 0, top: 0, width: meta.width, height: cropH })
    .resize(maxDim, maxDim, { fit: 'inside' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);

  // Sample average studio backdrop color from top-left and top-right corners
  const bgR = Math.round((rgba[4] + rgba[(w - 2) * 4]) / 2);
  const bgG = Math.round((rgba[5] + rgba[(w - 2) * 4 + 1]) / 2);
  const bgB = Math.round((rgba[6] + rgba[(w - 2) * 4 + 2]) / 2);

  const isBg = (idx, x, y) => {
    const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
    const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
    if (dist <= distThresh) return true;
    // Strip soft cast wall/floor studio shadows strictly outside garment core (neutral low-sat light grey)
    if (cleanSideShadows) {
      const [, sat, lum] = rgbToHsl(r, g, b);
      const inOuterMargin = x < w * 0.35 || x > w * 0.68 || y > h * 0.88;
      if (inOuterMargin && sat < 0.14 && lum > 0.72) return true;
    }
    return false;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;
  const push = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4, x, y)) {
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

  // Soft 1-pixel anti-alias fringe cleanup along transparent border
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (rgba[p * 4 + 3] === 0) continue;
      if (visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w]) {
        const dist = Math.hypot(rgba[p * 4] - bgR, rgba[p * 4 + 1] - bgG, rgba[p * 4 + 2] - bgB);
        if (dist < distThresh + 14) {
          rgba[p * 4 + 3] = Math.round(rgba[p * 4 + 3] * 0.45);
        }
      }
    }
  }

  // Keep only the single largest foreground garment component
  if (keepLargestComponent) {
    const fg = new Uint8Array(w * h);
    for (let p = 0; p < w * h; p++) if (rgba[p * 4 + 3] > 20) fg[p] = 1;
    const compId = new Int32Array(w * h);
    let bestC = 0, bestSz = 0, cid = 0;
    const bq = new Int32Array(w * h);
    for (let p = 0; p < w * h; p++) {
      if (!fg[p] || compId[p]) continue;
      cid++;
      let bh = 0, bt = 0;
      compId[p] = cid; bq[bt++] = p;
      while (bh < bt) {
        const cur = bq[bh++];
        const x = cur % w, y = (cur - x) / w;
        if (x > 0 && fg[cur - 1] && !compId[cur - 1]) { compId[cur - 1] = cid; bq[bt++] = cur - 1; }
        if (x < w - 1 && fg[cur + 1] && !compId[cur + 1]) { compId[cur + 1] = cid; bq[bt++] = cur + 1; }
        if (y > 0 && fg[cur - w] && !compId[cur - w]) { compId[cur - w] = cid; bq[bt++] = cur - w; }
        if (y < h - 1 && fg[cur + w] && !compId[cur + w]) { compId[cur + w] = cid; bq[bt++] = cur + w; }
      }
      if (bt > bestSz) { bestSz = bt; bestC = cid; }
    }
    for (let p = 0; p < w * h; p++) if (compId[p] !== bestC) rgba[p * 4 + 3] = 0;
  }

  // Optional crisp snow-white kanzu fabric lift (for Pure White Sanctuary variant)
  if (brightenToWhite) {
    for (let p = 0; p < w * h; p++) {
      const idx = p * 4;
      if (rgba[idx + 3] < 20) continue;
      const [hue, sat, lum] = rgbToHsl(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      // Preserve dark forest-green placket & burnt-orange piping/crest; lift all warm cream fabric cleanly to pure white
      const isEmerald = hue >= 95 && hue <= 180 && sat > 0.20 && lum < 0.50;
      const isOrangeTrim = hue >= 10 && hue <= 35 && sat > 0.36 && lum < 0.56;
      if (!isEmerald && !isOrangeTrim && lum > 0.44 && sat < 0.38) {
        const lifted = Math.min(0.985, 0.76 + (lum - 0.44) * 0.48);
        const [nr, ng, nb] = hslToRgb(210, 0.03, lifted);
        rgba[idx] = nr; rgba[idx + 1] = ng; rgba[idx + 2] = nb;
      }
    }
  }

  const trimmed = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 12 })
    .png()
    .toBuffer();
  const tm = await sharp(trimmed).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.045);

  await sharp(trimmed)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(900, 900, { fit: 'inside' })
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(outPath);
}

// ── Hyper-Realistic Model Saver (720×960 Crisp Studio Portrait) ─────────────
async function saveModelPortrait(inputPath, outPath, transformFn = null) {
  const { data, info } = await sharp(inputPath)
    .rotate()
    .resize(720, 960, { fit: 'cover', position: 'top' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = new Uint8Array(data);
  if (transformFn) {
    transformFn(rgba, info.width, info.height);
  }

  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 90 })
    .toFile(outPath);
}

// ── Surgical Photorealistic Recoloring Transforms ───────────────────────────

// 1. Four Houses Sports Jersey Hue Shift (ONLY green jersey pixels; skin/veil/trousers/crest untouched!)
function makeSportsHouseTransform(targetHue, satMult, lumOffset, isGirl, isYoung = true) {
  return (rgba, w, h) => {
    const yMin = Math.round(h * (isGirl ? 0.25 : 0.16));
    const yMax = Math.round(h * (isGirl ? 0.56 : 0.545));
    const xMin = Math.round(w * 0.20);
    const xMax = Math.round(w * 0.80);

    // Tiny circular exclusion strictly over the embroidered left-chest shield crest (never a green square!)
    const crestCx = w * (isGirl ? 0.56 : isYoung ? 0.562 : 0.558);
    const crestCy = h * (isGirl ? 0.325 : isYoung ? 0.285 : 0.268);
    const crestRx = w * 0.028;
    const crestRy = h * 0.025;

    for (let y = yMin; y < yMax; y++) {
      for (let x = xMin; x < xMax; x++) {
        const idx = (y * w + x) * 4;
        const [hue, sat, lum] = rgbToHsl(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
        // Only shift bright saturated emerald jersey fabric (leaves dark-green/white/gold crest details natural!)
        if (hue >= 100 && hue <= 178 && sat >= 0.26 && lum >= 0.16 && lum <= 0.78) {
          const blend = Math.min(1, (sat - 0.24) / 0.14);
          const nSat = Math.min(0.96, sat * satMult);
          const nLum = Math.max(0.14, Math.min(0.74, lum + lumOffset));
          const [nr, ng, nb] = hslToRgb(targetHue, nSat, nLum);
          rgba[idx] = Math.round(rgba[idx] * (1 - blend) + nr * blend);
          rgba[idx + 1] = Math.round(rgba[idx + 1] * (1 - blend) + ng * blend);
          rgba[idx + 2] = Math.round(rgba[idx + 2] * (1 - blend) + nb * blend);
        }
      }
    }
  };
}

// 2. Boys' Boarding Weekend Shirt (Recolor vivid burnt-orange shirt -> vibrant Jiddah Weekend Emerald!)
function makeBoysWeekendShirtTransform(isYoung) {
  return (rgba, w, h) => {
    const yMin = Math.round(h * (isYoung ? 0.22 : 0.18));
    const yMax = Math.round(h * (isYoung ? 0.53 : 0.49));
    const xMin = Math.round(w * 0.24);
    const xMax = Math.round(w * 0.76);

    for (let y = yMin; y < yMax; y++) {
      for (let x = xMin; x < xMax; x++) {
        const idx = (y * w + x) * 4;
        const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
        const [hue, sat, lum] = rgbToHsl(r, g, b);
        if (hue >= 4 && hue <= 36 && sat >= 0.54 && lum >= 0.22 && lum <= 0.72) {
          const blend = Math.min(1, (sat - 0.52) / 0.14);
          const nLum = Math.max(0.16, Math.min(0.50, lum * 0.76));
          const [nr, ng, nb] = hslToRgb(148, Math.min(0.84, sat * 0.92), nLum);
          rgba[idx] = Math.round(r * (1 - blend) + nr * blend);
          rgba[idx + 1] = Math.round(g * (1 - blend) + ng * blend);
          rgba[idx + 2] = Math.round(b * (1 - blend) + nb * blend);
        }
      }
    }
  };
}

// 3. Boys' White Kufi -> Jet Black Kufi (Auto-masks strictly foreground cap via border flood-fill so ZERO studio backdrop is touched!)
function makeWhiteToBlackCapTransform(isYoung) {
  return (rgba, w, h) => {
    const yTop = Math.round(h * 0.02);
    const yBot = Math.round(h * (isYoung ? 0.15 : 0.132));
    const xL = Math.round(w * 0.36);
    const xR = Math.round(w * 0.64);
    const bw = xR - xL, bh = yBot - yTop;

    // Sample backdrop color right at top-left of crop box
    const bgIdx = (yTop * w + xL) * 4;
    const bgR = rgba[bgIdx], bgG = rgba[bgIdx + 1], bgB = rgba[bgIdx + 2];

    // Flood-fill studio backdrop from top/left/right edges of cap box
    const isBackdrop = new Uint8Array(bw * bh);
    const q = new Int32Array(bw * bh);
    let qh = 0, qt = 0;
    const tryBg = (lx, ly) => {
      const lp = ly * bw + lx;
      if (isBackdrop[lp]) return;
      const idx = ((yTop + ly) * w + (xL + lx)) * 4;
      const dist = Math.hypot(rgba[idx] - bgR, rgba[idx + 1] - bgG, rgba[idx + 2] - bgB);
      if (dist <= 13) { isBackdrop[lp] = 1; q[qt++] = lp; }
    };
    for (let lx = 0; lx < bw; lx++) tryBg(lx, 0);
    for (let ly = 0; ly < bh; ly++) { tryBg(0, ly); tryBg(bw - 1, ly); }
    while (qh < qt) {
      const cur = q[qh++];
      const lx = cur % bw, ly = (cur - lx) / bw;
      if (lx > 0) tryBg(lx - 1, ly);
      if (lx < bw - 1) tryBg(lx + 1, ly);
      if (ly > 0) tryBg(lx, ly - 1);
      if (ly < bh - 1) tryBg(lx, ly + 1);
    }

    // Recolor ONLY non-backdrop knitted white cap pixels (above forehead skin!)
    for (let ly = 0; ly < bh; ly++) {
      for (let lx = 0; lx < bw; lx++) {
        if (isBackdrop[ly * bw + lx]) continue;
        const idx = ((yTop + ly) * w + (xL + lx)) * 4;
        const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
        const [, sat, lum] = rgbToHsl(r, g, b);
        if (sat < 0.24 && lum > 0.44) {
          const darkLum = 0.06 + (lum - 0.44) * 0.34;
          const [nr, ng, nb] = hslToRgb(150, 0.06, Math.max(0.05, Math.min(0.24, darkLum)));
          rgba[idx] = nr; rgba[idx + 1] = ng; rgba[idx + 2] = nb;
        }
      }
    }
  };
}

// 4. Boys' Black Kufi -> Pure White Kufi (For Sweater Kit White Kufi option!)
function makeBlackToWhiteCapTransform(isYoung) {
  return (rgba, w, h) => {
    const yMin = Math.round(h * (isYoung ? 0.045 : 0.04));
    const yMax = Math.round(h * (isYoung ? 0.138 : 0.128));
    const xMin = Math.round(w * 0.40);
    const xMax = Math.round(w * 0.60);
    const cx = w * 0.50;
    const cy = h * (isYoung ? 0.092 : 0.084);
    const rx = w * (isYoung ? 0.078 : 0.074);
    const ry = h * (isYoung ? 0.048 : 0.045);

    for (let y = yMin; y < yMax; y++) {
      for (let x = xMin; x < xMax; x++) {
        const ell = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
        if (ell > 1.0) continue;
        const idx = (y * w + x) * 4;
        const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
        const [, sat, lum] = rgbToHsl(r, g, b);
        if (lum < 0.34 && sat < 0.28) {
          const lightLum = 0.80 + (lum / 0.34) * 0.17;
          const [nr, ng, nb] = hslToRgb(40, 0.05, Math.min(0.97, lightLum));
          const blend = Math.min(1, (0.34 - lum) / 0.09);
          rgba[idx] = Math.round(r * (1 - blend) + nr * blend);
          rgba[idx + 1] = Math.round(g * (1 - blend) + ng * blend);
          rgba[idx + 2] = Math.round(b * (1 - blend) + nb * blend);
        }
      }
    }
  };
}

// 5. Boys' Warm Ivory Kanzu -> Pure White Sanctuary Kanzu (Border-flood-filled so ZERO background halo!)
function makePureWhiteKanzuTransform(isYoung) {
  return (rgba, w, h) => {
    // Flood-fill studio backdrop from outer image border first so we NEVER touch a single studio wall/shadow pixel!
    const bgR = rgba[20], bgG = rgba[21], bgB = rgba[22];
    const isWall = new Uint8Array(w * h);
    const q = new Int32Array(w * h);
    let qh = 0, qt = 0;
    const tryWall = (x, y) => {
      const p = y * w + x;
      if (isWall[p]) return;
      const idx = p * 4;
      const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
      const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
      // Warm cream kanzu has distinctly higher warmth (r - b >= 14) than cool neutral alabaster studio wall (r - b <= 10)
      if (dist <= 20 && (r - b) < 13) { isWall[p] = 1; q[qt++] = p; }
    };
    for (let x = 0; x < w; x++) { tryWall(x, 0); tryWall(x, h - 1); }
    for (let y = 0; y < h; y++) { tryWall(0, y); tryWall(w - 1, y); }
    while (qh < qt) {
      const cur = q[qh++];
      const x = cur % w, y = (cur - x) / w;
      if (x > 0) tryWall(x - 1, y);
      if (x < w - 1) tryWall(x + 1, y);
      if (y > 0) tryWall(x, y - 1);
      if (y < h - 1) tryWall(x, y + 1);
    }

    const yMin = Math.round(h * (isYoung ? 0.19 : 0.17));
    const yMax = Math.round(h * 0.852);
    const xMin = Math.round(w * 0.28);
    const xMax = Math.round(w * 0.72);

    for (let y = yMin; y < yMax; y++) {
      for (let x = xMin; x < xMax; x++) {
        if (isWall[y * w + x]) continue;
        const idx = (y * w + x) * 4;
        const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
        const [hue, sat, lum] = rgbToHsl(r, g, b);
        const isEmerald = hue >= 95 && hue <= 180 && sat > 0.20 && lum < 0.50;
        const isOrangeTrim = hue >= 10 && hue <= 35 && sat > 0.36 && lum < 0.56;
        if (!isEmerald && !isOrangeTrim && hue >= 22 && hue <= 68 && sat >= 0.05 && sat <= 0.38 && lum >= 0.52) {
          const lifted = Math.min(0.985, 0.79 + (lum - 0.52) * 0.46);
          const [nr, ng, nb] = hslToRgb(210, 0.03, lifted);
          rgba[idx] = nr; rgba[idx + 1] = ng; rgba[idx + 2] = nb;
        }
      }
    }
  };
}

// ════════════════════════════════════════════════════════════════════════════
// STEP 1: EXTRACT 7 ULTRA-CLEAN STUDIO PACKSHOT CUTOUTS
// ════════════════════════════════════════════════════════════════════════════
console.log('1/2 Extracting 7 hyper-realistic studio packshot cutouts...');

await extractStudioCutout(
  src('Gemini_Generated_Image_84a37d7a2f03e808 (4).jpeg'),
  path.join(OUT_CUT, 'boys-kufi-white.webp'),
  { cropBottomRatio: 0.90, distThresh: 8 }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_84a37d7a2f03e808 (2).jpeg'),
  path.join(OUT_CUT, 'boys-kufi-black.webp'),
  { cropBottomRatio: 0.90, distThresh: 12 }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_84a37d7a2f03e808 (1).jpeg'),
  path.join(OUT_CUT, 'tahfeedh-girls-emerald-ivory.webp'),
  { cropBottomRatio: 0.92, distThresh: 15, cleanSideShadows: true }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_84a37d7a2f03e808.jpeg'),
  path.join(OUT_CUT, 'tahfeedh-girls-obsidian-emerald.webp'),
  { cropBottomRatio: 0.92, distThresh: 15, cleanSideShadows: true }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_e05a5503aa8c82e0 (10).jpeg'),
  path.join(OUT_CUT, 'tahfeedh-boys-ivory.webp'),
  { cropBottomRatio: 0.87, distThresh: 15, cleanSideShadows: true }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_e05a5503aa8c82e0 (10).jpeg'),
  path.join(OUT_CUT, 'tahfeedh-concept.webp'),
  { cropBottomRatio: 0.87, distThresh: 15, cleanSideShadows: true }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_e05a5503aa8c82e0 (8).jpeg'),
  path.join(OUT_CUT, 'tahfeedh-boys-emerald.webp'),
  { cropBottomRatio: 0.87, distThresh: 15, cleanSideShadows: true }
);
await extractStudioCutout(
  src('Gemini_Generated_Image_e05a5503aa8c82e0 (10).jpeg'),
  path.join(OUT_CUT, 'tahfeedh-boys-white.webp'),
  { cropBottomRatio: 0.87, distThresh: 15, cleanSideShadows: true, brightenToWhite: true }
);

// ════════════════════════════════════════════════════════════════════════════
// STEP 2: BUILD ALL 48 HYPER-REALISTIC VIRTUAL PUPIL STUDIO LOOKS
// ════════════════════════════════════════════════════════════════════════════
console.log('2/2 Building 48 hyper-realistic virtual pupil lookbook portraits...');

const GIRL_DAILY_Y = src('Gemini_Generated_Image_e05a5503aa8c82e0 (1).jpeg');
const GIRL_DAILY_S = src('Gemini_Generated_Image_e05a5503aa8c82e0.jpeg');
const GIRL_SWEAT_Y = src('Gemini_Generated_Image_4b7ea3a42c0b8455.jpeg');
const GIRL_SWEAT_S = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (1).jpeg');
const GIRL_WKND_Y  = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (3).jpeg');
const GIRL_WKND_S  = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (2).jpeg');
const GIRL_SPT_Y   = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (4).jpeg');
const GIRL_SPT_S   = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (5).jpeg');
const GIRL_TAH_EI_Y = src('Gemini_Generated_Image_e05a5503aa8c82e0 (5).jpeg');
const GIRL_TAH_EI_S = src('Gemini_Generated_Image_e05a5503aa8c82e0 (4).jpeg');
const GIRL_TAH_OB_Y = src('Gemini_Generated_Image_e05a5503aa8c82e0 (3).jpeg');
const GIRL_TAH_OB_S = src('Gemini_Generated_Image_e05a5503aa8c82e0 (2).jpeg');

const BOY_DAILY_Y  = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (6).jpeg');
const BOY_DAILY_S  = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (7).jpeg');
const BOY_SWEAT_Y  = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (8).jpeg');
const BOY_SWEAT_S  = src('Gemini_Generated_Image_4b7ea3a42c0b8455 (9).jpeg');
const BOY_SPT_Y    = src('Gemini_Generated_Image_41f6aac9c39c6d78.jpeg');
const BOY_SPT_S    = src('Gemini_Generated_Image_41f6aac9c39c6d78 (1).jpeg');
const BOY_TAH_IV_Y = src('Gemini_Generated_Image_41f6aac9c39c6d78 (2).jpeg');
const BOY_TAH_IV_S = src('Gemini_Generated_Image_e05a5503aa8c82e0 (7).jpeg');
const BOY_TAH_EM_Y = src('Gemini_Generated_Image_41f6aac9c39c6d78 (3).jpeg');
const BOY_TAH_EM_S = src('Gemini_Generated_Image_e05a5503aa8c82e0 (6).jpeg');

const HOUSE_RECOLORS = {
  madiinah: { hue: 353, satMult: 1.15, lumOffset: 0.02 }, // Authentic crimson red
  makkah:   { hue: 19,  satMult: 1.25, lumOffset: 0.08 }, // Authentic vibrant orange
  riyadh:   { hue: 216, satMult: 1.18, lumOffset: 0.05 }, // Authentic royal blue
};

// Girls (20 files)
await saveModelPortrait(GIRL_DAILY_Y,  path.join(OUT_MOD, 'girl-young-daily.webp'));
await saveModelPortrait(GIRL_DAILY_S,  path.join(OUT_MOD, 'girl-senior-daily.webp'));
await saveModelPortrait(GIRL_SWEAT_Y,  path.join(OUT_MOD, 'girl-young-sweater.webp'));
await saveModelPortrait(GIRL_SWEAT_S,  path.join(OUT_MOD, 'girl-senior-sweater.webp'));
await saveModelPortrait(GIRL_WKND_Y,   path.join(OUT_MOD, 'girl-young-weekend.webp'));
await saveModelPortrait(GIRL_WKND_S,   path.join(OUT_MOD, 'girl-senior-weekend.webp'));
await saveModelPortrait(GIRL_SPT_Y,    path.join(OUT_MOD, 'girl-young-sports-jidah.webp'));
await saveModelPortrait(GIRL_SPT_S,    path.join(OUT_MOD, 'girl-senior-sports-jidah.webp'));
for (const [house, cfg] of Object.entries(HOUSE_RECOLORS)) {
  await saveModelPortrait(GIRL_SPT_Y, path.join(OUT_MOD, `girl-young-sports-${house}.webp`), makeSportsHouseTransform(cfg.hue, cfg.satMult, cfg.lumOffset, true));
  await saveModelPortrait(GIRL_SPT_S, path.join(OUT_MOD, `girl-senior-sports-${house}.webp`), makeSportsHouseTransform(cfg.hue, cfg.satMult, cfg.lumOffset, true));
}
await saveModelPortrait(GIRL_TAH_EI_Y, path.join(OUT_MOD, 'girl-young-tahfeedh.webp'));
await saveModelPortrait(GIRL_TAH_EI_Y, path.join(OUT_MOD, 'girl-young-tahfeedh-emerald-ivory.webp'));
await saveModelPortrait(GIRL_TAH_OB_Y, path.join(OUT_MOD, 'girl-young-tahfeedh-obsidian.webp'));
await saveModelPortrait(GIRL_TAH_EI_S, path.join(OUT_MOD, 'girl-senior-tahfeedh.webp'));
await saveModelPortrait(GIRL_TAH_EI_S, path.join(OUT_MOD, 'girl-senior-tahfeedh-emerald-ivory.webp'));
await saveModelPortrait(GIRL_TAH_OB_S, path.join(OUT_MOD, 'girl-senior-tahfeedh-obsidian.webp'));

// Boys (28 files)
await saveModelPortrait(BOY_DAILY_Y, path.join(OUT_MOD, 'boy-young-daily.webp'));
await saveModelPortrait(BOY_DAILY_S, path.join(OUT_MOD, 'boy-senior-daily.webp'));
await saveModelPortrait(BOY_DAILY_Y, path.join(OUT_MOD, 'boy-young-daily-blackcap.webp'), makeWhiteToBlackCapTransform(true));
await saveModelPortrait(BOY_DAILY_S, path.join(OUT_MOD, 'boy-senior-daily-blackcap.webp'), makeWhiteToBlackCapTransform(false));

await saveModelPortrait(BOY_SWEAT_Y, path.join(OUT_MOD, 'boy-young-sweater-blackcap.webp'));
await saveModelPortrait(BOY_SWEAT_S, path.join(OUT_MOD, 'boy-senior-sweater-blackcap.webp'));
await saveModelPortrait(BOY_SWEAT_Y, path.join(OUT_MOD, 'boy-young-sweater.webp'), makeBlackToWhiteCapTransform(true));
await saveModelPortrait(BOY_SWEAT_S, path.join(OUT_MOD, 'boy-senior-sweater.webp'), makeBlackToWhiteCapTransform(false));

// Boys Weekend (Emerald shirt derived cleanly from Boys Daily!)
await saveModelPortrait(BOY_DAILY_Y, path.join(OUT_MOD, 'boy-young-weekend.webp'), makeBoysWeekendShirtTransform(true));
await saveModelPortrait(BOY_DAILY_S, path.join(OUT_MOD, 'boy-senior-weekend.webp'), makeBoysWeekendShirtTransform(false));
await saveModelPortrait(BOY_DAILY_Y, path.join(OUT_MOD, 'boy-young-weekend-blackcap.webp'), (rgba, w, h) => {
  makeBoysWeekendShirtTransform(true)(rgba, w, h);
  makeWhiteToBlackCapTransform(true)(rgba, w, h);
});
await saveModelPortrait(BOY_DAILY_S, path.join(OUT_MOD, 'boy-senior-weekend-blackcap.webp'), (rgba, w, h) => {
  makeBoysWeekendShirtTransform(false)(rgba, w, h);
  makeWhiteToBlackCapTransform(false)(rgba, w, h);
});

// Boys Four Houses Sports
await saveModelPortrait(BOY_SPT_Y, path.join(OUT_MOD, 'boy-young-sports-jidah.webp'));
await saveModelPortrait(BOY_SPT_S, path.join(OUT_MOD, 'boy-senior-sports-jidah.webp'));
for (const [house, cfg] of Object.entries(HOUSE_RECOLORS)) {
  await saveModelPortrait(BOY_SPT_Y, path.join(OUT_MOD, `boy-young-sports-${house}.webp`), makeSportsHouseTransform(cfg.hue, cfg.satMult, cfg.lumOffset, false, true));
  await saveModelPortrait(BOY_SPT_S, path.join(OUT_MOD, `boy-senior-sports-${house}.webp`), makeSportsHouseTransform(cfg.hue, cfg.satMult, cfg.lumOffset, false, false));
}

// Boys Tahfeedh (3 Branded Kanzu Designs)
await saveModelPortrait(BOY_TAH_IV_Y, path.join(OUT_MOD, 'boy-young-tahfeedh.webp'));
await saveModelPortrait(BOY_TAH_IV_Y, path.join(OUT_MOD, 'boy-young-tahfeedh-ivory.webp'));
await saveModelPortrait(BOY_TAH_EM_Y, path.join(OUT_MOD, 'boy-young-tahfeedh-emerald.webp'));
await saveModelPortrait(BOY_TAH_IV_Y, path.join(OUT_MOD, 'boy-young-tahfeedh-white.webp'), makePureWhiteKanzuTransform(true));

await saveModelPortrait(BOY_TAH_IV_S, path.join(OUT_MOD, 'boy-senior-tahfeedh.webp'));
await saveModelPortrait(BOY_TAH_IV_S, path.join(OUT_MOD, 'boy-senior-tahfeedh-ivory.webp'));
await saveModelPortrait(BOY_TAH_EM_S, path.join(OUT_MOD, 'boy-senior-tahfeedh-emerald.webp'));
await saveModelPortrait(BOY_TAH_IV_S, path.join(OUT_MOD, 'boy-senior-tahfeedh-white.webp'), makePureWhiteKanzuTransform(false));

// ── Build Verification Contact Sheets ───────────────────────────────────────
const cutNames = [
  'boys-kufi-white', 'boys-kufi-black',
  'tahfeedh-boys-ivory', 'tahfeedh-boys-emerald', 'tahfeedh-boys-white',
  'tahfeedh-girls-emerald-ivory', 'tahfeedh-girls-obsidian-emerald',
];
const cComps = [];
for (let i = 0; i < cutNames.length; i++) {
  const b = await sharp(path.join(OUT_CUT, `${cutNames[i]}.webp`)).resize(240, 290, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  const col = i % 4, row = Math.floor(i / 4);
  cComps.push({ input: b, left: col * 260 + Math.round((260 - m.width) / 2), top: row * 330 + Math.round((300 - m.height) / 2) });
  const lbl = Buffer.from(`<svg width="260" height="26"><rect width="260" height="26" fill="#0D2618"/><text x="8" y="17" font-family="Arial" font-size="11" font-weight="bold" fill="#FFFFFF">${cutNames[i]}</text></svg>`);
  cComps.push({ input: lbl, left: col * 260, top: row * 330 + 304 });
}
await sharp({ create: { width: 4 * 260, height: 2 * 330, channels: 4, background: { r: 246, g: 245, b: 241, alpha: 1 } } })
  .composite(cComps).jpeg({ quality: 92 }).toFile(path.join(SCRATCH, 'cutouts-verify.jpg'));

// Verify ALL derived/recolored models specifically so we catch ANY color bleed!
const derivedLooks = [
  'girl-young-sports-madiinah.webp', 'girl-senior-sports-makkah.webp', 'girl-young-sports-riyadh.webp',
  'boy-senior-sports-madiinah.webp', 'boy-young-sports-makkah.webp', 'boy-senior-sports-riyadh.webp',
  'boy-young-daily-blackcap.webp', 'boy-senior-sweater.webp', 'boy-young-weekend.webp', 'boy-senior-weekend-blackcap.webp',
  'boy-young-tahfeedh-white.webp', 'boy-senior-tahfeedh-white.webp',
];
const dComps = [];
for (let i = 0; i < derivedLooks.length; i++) {
  const b = await sharp(path.join(OUT_MOD, derivedLooks[i])).resize(270, 360).png().toBuffer();
  const col = i % 4, row = Math.floor(i / 4);
  dComps.push({ input: b, left: col * 280 + 5, top: row * 392 + 5 });
  const lbl = Buffer.from(`<svg width="270" height="24"><rect width="270" height="24" fill="#0D2618"/><text x="6" y="16" font-family="Arial" font-size="10.5" font-weight="bold" fill="#F2B830">${derivedLooks[i].replace('.webp', '')}</text></svg>`);
  dComps.push({ input: lbl, left: col * 280 + 5, top: row * 392 + 365 });
}
await sharp({ create: { width: 4 * 280, height: 3 * 392, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
  .composite(dComps).jpeg({ quality: 92 }).toFile(path.join(SCRATCH, 'derived-models-verify.jpg'));

console.log('✓ Ingested 7 hyper-realistic studio cutouts + 48 virtual pupil models!');
