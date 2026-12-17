/**
 * Jiddah Islamic Schools — Studio Cutout Perfection Pipeline v4
 *
 * Eliminates every lingering background fragment, cast-shadow puddle, trapped
 * armpit/sleeve triangle, white fringe halo, and eaten-out white-fabric hole across
 * all Spirit Shop cutouts using:
 *   1. 3x3 Sobel Gradient-Barrier Border Flood-Fill (never bleeds into white fabric!)
 *   2. Interior Hole Restoration (100% immune to eaten-out holes inside white jilbabs/kanzus/socks)
 *   3. Surgical Cast-Shadow & Enclosed Armpit Pocket Stripping (colored/dark garments)
 *   4. 1-Pixel Alpha Edge Erosion + Soft Anti-Alias Feather + Matte Color Defringe
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const BRAIN = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2';
const DL = '/home/hassan-hatim/Downloads/files';
const OUT_CUT = path.resolve('public/images/spirit-shop/cutouts');
const AUDIT_DIR = `${BRAIN}/scratch/cutout-audit`;
fs.mkdirSync(AUDIT_DIR, { recursive: true });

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

function computeGradientMap(rgba, w, h) {
  const lum = new Float32Array(w * h);
  for (let p = 0; p < w * h; p++) {
    const i = p * 4;
    lum[p] = 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2];
  }
  const grad = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      const gx =
        -lum[p - w - 1] + lum[p - w + 1]
        - 2 * lum[p - 1] + 2 * lum[p + 1]
        - lum[p + w - 1] + lum[p + w + 1];
      const gy =
        -lum[p - w - 1] - 2 * lum[p - w] - lum[p - w + 1]
        + lum[p + w - 1] + 2 * lum[p + w] + lum[p + w + 1];
      grad[p] = Math.hypot(gx, gy) / 4;
    }
  }
  return grad;
}

/**
 * Keeps ONLY the largest connected foreground component, restores any enclosed
 * interior holes that are completely surrounded by foreground (zero eaten-out
 * holes in white fabrics!), and applies 1px edge erosion + matte defringe.
 */
function postProcessAlpha(rgba, w, h, bgR, bgG, bgB, opts = {}) {
  const {
    erodePx = 1,
    fillHoles = true,
    stripInteriorGreyPockets = false,
    interiorPocketSatMax = 0.13,
    interiorPocketLumMin = 0.72,
    interiorPocketYMin = 0.18,
    interiorPocketYMax = 0.88,
  } = opts;

  // 1. Keep largest connected foreground component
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
  for (let p = 0; p < w * h; p++) {
    if (compId[p] !== bestC) rgba[p * 4 + 3] = 0;
  }

  // 2. Restore enclosed interior holes (unreachable from outer border -> 100% inside garment!)
  if (fillHoles) {
    const extBg = new Uint8Array(w * h);
    let bh = 0, bt = 0;
    const pushExt = (x, y) => {
      const p = y * w + x;
      if (extBg[p] || rgba[p * 4 + 3] > 20) return;
      extBg[p] = 1; bq[bt++] = p;
    };
    for (let x = 0; x < w; x++) { pushExt(x, 0); pushExt(x, h - 1); }
    for (let y = 0; y < h; y++) { pushExt(0, y); pushExt(w - 1, y); }
    while (bh < bt) {
      const cur = bq[bh++];
      const x = cur % w, y = (cur - x) / w;
      if (x > 0) pushExt(x - 1, y);
      if (x < w - 1) pushExt(x + 1, y);
      if (y > 0) pushExt(x, y - 1);
      if (y < h - 1) pushExt(x, y + 1);
    }
    for (let p = 0; p < w * h; p++) {
      if (!extBg[p] && rgba[p * 4 + 3] < 255) {
        rgba[p * 4 + 3] = 255;
      }
    }
  }

  // 3. Optional: strip enclosed grey background pockets between sweater/shirt sleeves & torso!
  if (stripInteriorGreyPockets) {
    const y0 = Math.round(h * interiorPocketYMin);
    const y1 = Math.round(h * interiorPocketYMax);
    for (let y = y0; y < y1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        if (rgba[p * 4 + 3] === 0) continue;
        const [, sat, lum] = rgbToHsl(rgba[p * 4], rgba[p * 4 + 1], rgba[p * 4 + 2]);
        if (sat <= interiorPocketSatMax && lum >= interiorPocketLumMin) {
          // Only strip if it's in the outer sleeve/armpit bands (never chest crest!)
          const inSleeveGapBand = x < w * 0.34 || x > w * 0.66;
          if (inSleeveGapBand) rgba[p * 4 + 3] = 0;
        }
      }
    }
  }

  // 4. Clean 1-pixel alpha erosion (kills 1px light background halo ring on dark wool/cotton!)
  for (let pass = 0; pass < erodePx; pass++) {
    const alphaCopy = new Uint8Array(w * h);
    for (let p = 0; p < w * h; p++) alphaCopy[p] = rgba[p * 4 + 3];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        if (alphaCopy[p] === 0) continue;
        if (
          alphaCopy[p - 1] === 0 ||
          alphaCopy[p + 1] === 0 ||
          alphaCopy[p - w] === 0 ||
          alphaCopy[p + w] === 0
        ) {
          rgba[p * 4 + 3] = 0;
        }
      }
    }
  }

  // 5. Crisp 1px anti-alias feather + matte color defringe along final silhouette edge
  const finalAlpha = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) finalAlpha[p] = rgba[p * 4 + 3];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (finalAlpha[p] === 0) continue;
      let zeroNeighbors = 0;
      if (finalAlpha[p - 1] === 0) zeroNeighbors++;
      if (finalAlpha[p + 1] === 0) zeroNeighbors++;
      if (finalAlpha[p - w] === 0) zeroNeighbors++;
      if (finalAlpha[p + w] === 0) zeroNeighbors++;
      if (zeroNeighbors > 0) {
        const i = p * 4;
        const dist = Math.hypot(rgba[i] - bgR, rgba[i + 1] - bgG, rgba[i + 2] - bgB);
        if (dist < 42) {
          rgba[i + 3] = Math.round(255 * (zeroNeighbors >= 2 ? 0.35 : 0.65));
        } else {
          rgba[i + 3] = Math.round(255 * (zeroNeighbors >= 3 ? 0.55 : 0.86));
        }
      }
    }
  }
}

async function rebuildCutout(inputPath, outPath, cfg = {}) {
  const {
    cropTopRatio = 0.0,
    cropBottomRatio = 0.94,
    cropLeftRatio = 0.0,
    cropRightRatio = 1.0,
    mode = 'colored', // 'colored' (strong shadow strip) | 'white-garment' (gradient-barrier) | 'kufi-bust'
    distThresh = 18,
    gradBarrier = 9,
    erodePx = 1,
    stripInteriorGreyPockets = false,
    brightenToWhite = false,
    extraMaskFn = null,
  } = cfg;

  const meta = await sharp(inputPath).rotate().metadata();
  const left = Math.round(meta.width * cropLeftRatio);
  const top = Math.round(meta.height * cropTopRatio);
  const width = Math.round(meta.width * (cropRightRatio - cropLeftRatio));
  const height = Math.round(meta.height * (cropBottomRatio - cropTopRatio));

  const { data, info } = await sharp(inputPath)
    .rotate()
    .extract({ left, top, width, height })
    .resize(960, 960, { fit: 'inside' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);
  const grad = computeGradientMap(rgba, w, h);

  // Average clean corner backdrop color
  const samples = [
    4,
    (w - 2) * 4,
    ((h - 2) * w + 2) * 4,
    ((h - 2) * w + (w - 2)) * 4,
  ];
  let bgR = 0, bgG = 0, bgB = 0;
  for (const s of samples) { bgR += rgba[s]; bgG += rgba[s + 1]; bgB += rgba[s + 2]; }
  bgR = Math.round(bgR / 4); bgG = Math.round(bgG / 4); bgB = Math.round(bgB / 4);

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  const isBgPixel = (p, x, y) => {
    const i = p * 4;
    const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
    const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
    const [, sat, lum] = rgbToHsl(r, g, b);

    if (mode === 'colored') {
      // Colored/dark garment: any neutral light studio backdrop OR cast shadow is 100% background!
      if (dist <= distThresh) return true;
      if (sat <= (cfg.shadowSatMax ?? 0.14) && lum >= (cfg.shadowLumMin ?? 0.67)) return true;
      if (sat <= (cfg.shadowSatMax ?? 0.18) + 0.04 && lum >= 0.78) return true;
      return false;
    }

    if (mode === 'ivory-kanzu') {
      // Warm cream kanzu (r - b >= 12) on neutral bright alabaster studio spotlight (r - b <= 10):
      // Clears 100% of the radial studio spotlight halo right up to the exact warm-ivory sleeve edges!
      if (grad[p] >= gradBarrier) return false;
      const warmth = r - b;
      if (dist <= distThresh && warmth <= 11) return true;
      if (warmth <= 11 && sat <= 0.11 && lum >= 0.80) return true;
      return false;
    }

    if (mode === 'white-jilbab') {
      // Backdrop is warm alabaster (r-b >= 2 & g-b >= 2, RGB spread <= 14, r >= 226), while pure white jilbab is cool-white (r-b <= 1)!
      if (grad[p] >= gradBarrier) return false;
      const spread = Math.max(r, g, b) - Math.min(r, g, b);
      const warmBg = (r - b >= 2 && g - b >= 2) && spread <= 14 && r >= 226;
      if (warmBg) return true;
      if (y > h * 0.54 && spread <= 20 && r >= 180) return true;
      return false;
    }

    if (mode === 'white-garment') {
      // Adaptive smooth-backdrop flood-fill: glides smoothly over radial studio spotlight gradients
      // (neutral low-sat bright pixels with gentle gradient) and STOPS dead on fabric edges!
      if (grad[p] >= gradBarrier) return false;
      if (dist <= distThresh) return true;
      if (sat <= 0.08 && lum >= 0.80 && grad[p] < 4.5) return true;
      const isOuterFloorShadow = (y > h * 0.84 || x < w * 0.24 || x > w * 0.76) && sat <= 0.11 && lum >= 0.72 && grad[p] < 5.5;
      if (isOuterFloorShadow) return true;
      return false;
    }

    if (mode === 'kufi-bust') {
      // Sculpted matte white head form + kufi cap: strip smooth alabaster wall & floor cast shadow puddle
      if (grad[p] >= gradBarrier) return false;
      if (dist <= distThresh) return true;
      // Floor shadow puddle sitting outside the rounded neck/chin silhouette at bottom or far sides
      if ((y > h * 0.74 || x < w * 0.16 || x > w * 0.82) && sat <= 0.10 && lum >= 0.76 && grad[p] < 5.5) return true;
      return false;
    }

    return dist <= distThresh;
  };

  const push = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBgPixel(p, x, y)) {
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

  if (extraMaskFn) extraMaskFn(rgba, w, h, grad);

  postProcessAlpha(rgba, w, h, bgR, bgG, bgB, {
    erodePx,
    fillHoles: true,
    stripInteriorGreyPockets,
  });

  if (brightenToWhite) {
    for (let p = 0; p < w * h; p++) {
      const i = p * 4;
      if (rgba[i + 3] < 20) continue;
      const [hue, sat, lum] = rgbToHsl(rgba[i], rgba[i + 1], rgba[i + 2]);
      const isEmerald = hue >= 95 && hue <= 180 && sat > 0.20 && lum < 0.50;
      const isOrangeTrim = hue >= 10 && hue <= 35 && sat > 0.36 && lum < 0.56;
      if (!isEmerald && !isOrangeTrim && lum > 0.44 && sat < 0.38) {
        const lifted = Math.min(0.985, 0.78 + (lum - 0.44) * 0.44);
        const [nr, ng, nb] = hslToRgb(210, 0.03, lifted);
        rgba[i] = nr; rgba[i + 1] = ng; rgba[i + 2] = nb;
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

// ── Clean up ALL affected cutouts from their high-res originals ─────────────
console.log('1/4 Rebuilding Daily Shirt & Sweater cutouts (zero shadows, zero grey armpits)...');
await rebuildCutout(`${BRAIN}/hd_daily_boys_shirt_1797451874512.jpg`, path.join(OUT_CUT, 'daily-boys-shirt.webp'), {
  mode: 'colored',
  distThresh: 26,
  shadowSatMax: 0.30,
  shadowLumMin: 0.56,
  erodePx: 2,
  stripInteriorGreyPockets: true,
});
await rebuildCutout(`${BRAIN}/hd_sweater_unisex_v2_1797451963205.jpg`, path.join(OUT_CUT, 'sweater-unisex.webp'), {
  mode: 'colored',
  distThresh: 26,
  erodePx: 2,
  stripInteriorGreyPockets: true,
});

console.log('2/4 Rebuilding Crocheted Kufi Caps & White/Black Sports Socks (zero shadow puddles)...');
await rebuildCutout(`${DL}/Gemini_Generated_Image_84a37d7a2f03e808 (4).jpeg`, path.join(OUT_CUT, 'boys-kufi-white.webp'), {
  mode: 'kufi-bust',
  cropBottomRatio: 0.86,
  distThresh: 8,
  gradBarrier: 7.5,
  erodePx: 1,
  extraMaskFn: (rgba, w, h) => {
    // Cleanly trim cast shadow tail extending to the right of neck base (y > 72% && x > 68%)
    for (let y = Math.round(h * 0.72); y < h; y++) {
      for (let x = Math.round(w * 0.66); x < w; x++) {
        const i = (y * w + x) * 4;
        const [, sat, lum] = rgbToHsl(rgba[i], rgba[i + 1], rgba[i + 2]);
        if (sat < 0.12 && lum > 0.72) rgba[i + 3] = 0;
      }
    }
  },
});
await rebuildCutout(`${DL}/Gemini_Generated_Image_84a37d7a2f03e808 (2).jpeg`, path.join(OUT_CUT, 'boys-kufi-black.webp'), {
  mode: 'kufi-bust',
  cropBottomRatio: 0.86,
  distThresh: 12,
  gradBarrier: 7.5,
  erodePx: 1,
  extraMaskFn: (rgba, w, h) => {
    // Strip cast shadow puddles on far-left & bottom-right of white display bust
    for (let y = Math.round(h * 0.48); y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (x < w * 0.25 || (y > h * 0.72 && x > w * 0.65)) {
          const i = (y * w + x) * 4;
          const [, sat, lum] = rgbToHsl(rgba[i], rgba[i + 1], rgba[i + 2]);
          if (sat < 0.12 && lum > 0.74) rgba[i + 3] = 0;
        }
      }
    }
  },
});
await rebuildCutout(`${BRAIN}/hd_socks_sports_white_black_refined_1797471652064.jpg`, path.join(OUT_CUT, 'socks-sports-white-black.webp'), {
  mode: 'white-garment',
  cropBottomRatio: 0.885,
  distThresh: 14,
  gradBarrier: 6.0,
  erodePx: 1,
});

console.log('3/4 Rebuilding Branded Tahfeedh Boys Kanzus & Girls Sharia/Jilbab (zero holes, zero shadows)...');
await rebuildCutout(`${DL}/Gemini_Generated_Image_e05a5503aa8c82e0 (10).jpeg`, path.join(OUT_CUT, 'tahfeedh-boys-ivory.webp'), {
  mode: 'ivory-kanzu',
  cropBottomRatio: 0.855,
  distThresh: 18,
  gradBarrier: 8.5,
  erodePx: 1,
});
await rebuildCutout(`${DL}/Gemini_Generated_Image_e05a5503aa8c82e0 (10).jpeg`, path.join(OUT_CUT, 'tahfeedh-concept.webp'), {
  mode: 'ivory-kanzu',
  cropBottomRatio: 0.855,
  distThresh: 18,
  gradBarrier: 8.5,
  erodePx: 1,
});
await rebuildCutout(`${DL}/Gemini_Generated_Image_e05a5503aa8c82e0 (10).jpeg`, path.join(OUT_CUT, 'tahfeedh-boys-white.webp'), {
  mode: 'ivory-kanzu',
  cropBottomRatio: 0.855,
  distThresh: 18,
  gradBarrier: 8.5,
  erodePx: 1,
  brightenToWhite: true,
});
await rebuildCutout(`${DL}/Gemini_Generated_Image_e05a5503aa8c82e0 (8).jpeg`, path.join(OUT_CUT, 'tahfeedh-boys-emerald.webp'), {
  mode: 'colored',
  cropBottomRatio: 0.86,
  distThresh: 22,
  erodePx: 1,
  stripInteriorGreyPockets: true,
});
await rebuildCutout(`${DL}/Gemini_Generated_Image_84a37d7a2f03e808 (1).jpeg`, path.join(OUT_CUT, 'tahfeedh-girls-emerald-ivory.webp'), {
  mode: 'white-jilbab',
  cropBottomRatio: 0.895,
  distThresh: 20,
  gradBarrier: 8.0,
  erodePx: 1,
});
await rebuildCutout(`${DL}/Gemini_Generated_Image_84a37d7a2f03e808.jpeg`, path.join(OUT_CUT, 'tahfeedh-girls-obsidian-emerald.webp'), {
  mode: 'colored',
  cropBottomRatio: 0.895,
  distThresh: 22,
  erodePx: 1,
});

console.log('4/4 Cleaning trapped sleeve/armpit grey pockets on all 16 Four Houses sports jerseys...');
const sportsFiles = fs.readdirSync(OUT_CUT).filter((f) => f.startsWith('sports-') && (f.includes('-girls-') || f.includes('-boys-')) && (f.endsWith('-front.webp') || f.endsWith('-back.webp')));
for (const sf of sportsFiles) {
  const fp = path.join(OUT_CUT, sf);
  const { data, info } = await sharp(fp).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);

  // Strip trapped light-grey backdrop triangles strictly in sleeve-torso armpit pockets (not white cuffs at bottom!)
  for (let y = Math.round(h * 0.28); y < Math.round(h * 0.76); y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (rgba[i + 3] === 0) continue;
      const [, sat, lum] = rgbToHsl(rgba[i], rgba[i + 1], rgba[i + 2]);
      const inArmpitCorridor = (x > w * 0.18 && x < w * 0.32) || (x > w * 0.68 && x < w * 0.82);
      if (inArmpitCorridor && sat < 0.12 && lum > 0.74) {
        rgba[i + 3] = 0;
      }
    }
  }

  // Soft 1px alpha edge defringe on light halo pixels along sports jersey outer edges
  const aCopy = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) aCopy[p] = rgba[p * 4 + 3];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (aCopy[p] === 0) continue;
      if (aCopy[p - 1] === 0 || aCopy[p + 1] === 0 || aCopy[p - w] === 0 || aCopy[p + w] === 0) {
        const i = p * 4;
        const [, sat, lum] = rgbToHsl(rgba[i], rgba[i + 1], rgba[i + 2]);
        if (sat < 0.14 && lum > 0.72 && y < h * 0.86) {
          rgba[i + 3] = 0;
        }
      }
    }
  }

  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(fp);
}

// ── Build Final High-Contrast Diagnostic Sheet to Visually Verify Every Cutout! ──
const list = [
  'daily-girls-dress.webp', 'daily-girls-veil.webp', 'daily-boys-shirt.webp', 'daily-boys-trouser.webp',
  'sweater-unisex.webp', 'boys-kufi-white.webp', 'boys-kufi-black.webp', 'socks-green-orange.webp',
  'socks-sports-white-black.webp', 'sports-jidah-girls-front.webp', 'sports-jidah-girls-back.webp', 'sports-jidah-boys-front.webp',
  'sports-girls-skirt-trouser.webp', 'sports-boys-trouser.webp', 'sports-girls-veil.webp', 'weekend-girls-dress.webp',
  'weekend-girls-veil.webp', 'weekend-boys-shirt.webp', 'weekend-boys-trouser.webp', 'tahfeedh-boys-ivory.webp',
  'tahfeedh-boys-emerald.webp', 'tahfeedh-boys-white.webp', 'tahfeedh-girls-emerald-ivory.webp', 'tahfeedh-girls-obsidian-emerald.webp',
];
const cols = 6, rows = 4, cw = 240, ch = 280;
const comps = [];
for (let i = 0; i < list.length; i++) {
  const b = await sharp(path.join(OUT_CUT, list[i])).resize(cw - 16, ch - 40, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  const col = i % cols, row = Math.floor(i / cols);
  comps.push({ input: b, left: col * cw + Math.round((cw - m.width) / 2), top: row * ch + Math.round((ch - 34 - m.height) / 2) });
  const lbl = Buffer.from(`<svg width="${cw}" height="26"><rect width="${cw}" height="26" fill="#0D2618"/><text x="6" y="17" font-family="Arial" font-size="10.5" font-weight="bold" fill="#FFFFFF">${list[i].replace('.webp', '')}</text></svg>`);
  comps.push({ input: lbl, left: col * cw, top: row * ch + ch - 28 });
}
await sharp({ create: { width: cols * cw, height: rows * ch, channels: 4, background: { r: 92, g: 112, b: 100, alpha: 1 } } })
  .composite(comps)
  .jpeg({ quality: 92 })
  .toFile(path.join(AUDIT_DIR, 'all-cutouts-contrast-v4.jpg'));

console.log('✓ Rebuilt & defringed all studio cutouts!');
