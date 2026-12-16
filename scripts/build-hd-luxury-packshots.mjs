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
 * while preserving bright interior garment whites (cuffs, buttons, white veil half, crests).
 */
async function extractStudio(inputPath, opts = {}) {
  const {
    maxDim = 1000,
    lumMin = 212,
    satMax = 0.095,
    shadowLumMin = 150,
    shadowSatMax = 0.065,
    allowShadowStrip = true,
  } = opts;

  const { data, info } = await sharp(inputPath)
    .rotate()
    .resize(maxDim, maxDim, { fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);

  const isBg = (idx) => {
    const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
    const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
    const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
    const lum = r * 0.299 + g * 0.587 + b * 0.114;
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

  // Keep connected components >= 8% of largest (keeps 2-sock pair, kills floating specks/shadows)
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

  // Smooth 1px anti-aliased edge feathering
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
        if (bgN >= 2) rgba[p * 4 + 3] = 150;
        else if (bgN === 1) rgba[p * 4 + 3] = 215;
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
 * inner neck label, AND the dark/white/gold embroidered shield crest emblem completely intact
 * (ZERO rectangular patch artifact!).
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

      // Inside crest shield ellipse: protect the dark embroidered lines & bright white shield embroidery ONLY!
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
 * Create clean HD back-view athletic jersey base:
 * - Seamlessly removes front chest crest by feathered mirroring from left chest
 * - Fills ONLY the enclosed front V-neck cutout between the left & right collar shoulders (ZERO protruding triangle!)
 */
async function createCleanBackJerseyBase(frontPngBuf) {
  const { data, info } = await sharp(frontPngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);

  // 1. Remove front embroidered crest via feathered mirror from opposite chest
  for (let y = Math.round(h * 0.22); y < Math.round(h * 0.49); y++) {
    for (let x = Math.round(w * 0.56); x < Math.round(w * 0.76); x++) {
      const mx = Math.round(w - 1 - x);
      const dst = (y * w + x) * 4;
      const src = (y * w + mx) * 4;
      if (out[dst + 3] > 200 && out[src + 3] > 200) {
        const fx = Math.min((x - w * 0.56) / 14, (w * 0.76 - x) / 14, 1);
        const fy = Math.min((y - h * 0.22) / 14, (h * 0.49 - y) / 14, 1);
        const t = Math.max(0, Math.min(1, Math.min(fx, fy)));
        out[dst] = Math.round(out[dst] * (1 - t) + out[src] * t);
        out[dst + 1] = Math.round(out[dst + 1] * (1 - t) + out[src + 1] * t);
        out[dst + 2] = Math.round(out[dst + 2] * (1 - t) + out[src + 2] * t);
      }
    }
  }

  // 2. Sample natural upper-chest jersey fabric tone
  let sr = 0, sg = 0, sb = 0, sc = 0;
  for (let y = Math.round(h * 0.26); y < Math.round(h * 0.35); y++) {
    for (let x = Math.round(w * 0.31); x < Math.round(w * 0.43); x++) {
      const i = (y * w + x) * 4;
      if (out[i + 3] > 230) {
        sr += out[i]; sg += out[i + 1]; sb += out[i + 2]; sc++;
      }
    }
  }
  sr /= Math.max(1, sc); sg /= Math.max(1, sc); sb /= Math.max(1, sc);

  // 3. Find exact top-most opaque shoulder row so we NEVER draw anything above the garment!
  let topRow = h;
  for (let y = 0; y < h; y++) {
    let rowOpaque = 0;
    for (let x = Math.round(w * 0.32); x < Math.round(w * 0.68); x++) {
      if (out[(y * w + x) * 4 + 3] > 200) rowOpaque++;
    }
    if (rowOpaque > 20) { topRow = y; break; }
  }

  // Fill ONLY enclosed interior pixels inside the front V-neck span (between left & right opaque collar bounds)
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
 * Extract the EXACT untouched printed house name & slogan from the real ~/Desktop/grad back photo
 * using wide crop framing + adaptive high-pass ink isolation so 100% of letters remain crisp & intact!
 */
async function extractRealBackPrintMask(gradPhotoPath, cropBox, targetW, opts = {}) {
  const { minDiff = 8, gain = 26, inkRgb = [16, 22, 20] } = opts;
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
      // Keep full horizontal width open (only soft feather in outer 7% margin so NO letters ever clip!)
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

/**
 * Build a 100% SEAMLESS one-piece HD Girls' Long-Sleeve Sports Jersey (Green base)
 * directly from the smooth, pressed, one-piece long-sleeve upper bodice of `hd_daily_girls_dress`
 * (zero sleeve-stitch seam!), trimmed cleanly to athletic jersey waist length with crisp white wrist cuffs
 * and the crisp embroidered Jiddah chest crest from our HD jersey master!
 */
async function buildGirlsLongSleeveGreenBase(boysJerseyPng, dailyDressPng) {
  const dm = await sharp(dailyDressPng).metadata();
  // Take upper bodice + full seamless long sleeves cleanly down to the dress waist seam (top ~38.5%)
  // and crop to remove the dark green pleated skirt below the orange bodice!
  const bodiceRaw = await sharp(dailyDressPng)
    .extract({ left: 0, top: 0, width: dm.width, height: Math.round(dm.height * 0.56) })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const bw = bodiceRaw.info.width, bh = bodiceRaw.info.height;
  const out = new Uint8Array(bodiceRaw.data);

  // Strip the dark forest-green skirt pixels & lower waist-tie tails, keeping ONLY the vivid orange long-sleeve top!
  // Also extend the clean jersey torso hem smoothly down to ~86% of sleeve wrist level so proportions match a real sports jersey!
  let waistRow = Math.round(bh * 0.62);
  let foundSkirt = false;
  for (let y = Math.round(bh * 0.45); y < bh && !foundSkirt; y++) {
    let greenCnt = 0;
    for (let x = Math.round(bw * 0.36); x < Math.round(bw * 0.64); x++) {
      const idx = (y * bw + x) * 4;
      if (out[idx + 3] < 120) continue;
      const [hue, sat] = rgbToHsl(out[idx], out[idx + 1], out[idx + 2]);
      if (hue > 85 && hue < 200 && sat > 0.14) greenCnt++;
    }
    if (greenCnt > bw * 0.12) { waistRow = y; foundSkirt = true; }
  }

  // First pass: erase dark green skirt & side ties (keep ONLY orange bodice & full orange sleeves!)
  const sleeveMaxY = new Int32Array(bw).fill(-1);
  for (let y = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++) {
      const idx = (y * bw + x) * 4;
      if (out[idx + 3] < 20) continue;
      const r = out[idx], g = out[idx + 1], b = out[idx + 2];
      const [hue, sat, lum] = rgbToHsl(r, g, b);
      // Erase dark green skirt + dark shadow ties
      const isDarkGreenSkirt = (hue > 70 && hue < 220 && lum < 0.44) || (y >= waistRow && x > bw * 0.25 && x < bw * 0.75);
      if (isDarkGreenSkirt) {
        out[idx + 3] = 0;
        continue;
      }
      // Track lowest sleeve pixel per x (left sleeve x < 0.28, right sleeve x > 0.72)
      if ((x < bw * 0.30 || x > bw * 0.70) && out[idx + 3] > 180) {
        if (y > sleeveMaxY[x]) sleeveMaxY[x] = y;
      }
    }
  }

  // Extend the jersey torso cleanly from (waistRow - 10) down by ~24% of bh using smooth sampled orange jersey rows
  // (completely covering the waist seam line and staying strictly inside [0.31..0.69] so ZERO side ties appear!)
  const extStart = Math.max(20, waistRow - 10);
  const torsoExtendRows = Math.round(bh * 0.24);
  const srcRowStart = Math.max(10, waistRow - 44);
  const srcRowEnd = Math.max(srcRowStart + 8, waistRow - 16);
  for (let dy = 0; dy < torsoExtendRows; dy++) {
    const ty = extStart + dy;
    if (ty >= bh) break;
    const sy = srcRowStart + (dy % (srcRowEnd - srcRowStart));
    const hemFade = dy > torsoExtendRows - 6 ? 0.90 : 1.0;
    for (let x = Math.round(bw * 0.315); x < Math.round(bw * 0.685); x++) {
      const sIdx = (sy * bw + x) * 4;
      const dIdx = (ty * bw + x) * 4;
      if (out[sIdx + 3] > 200) {
        out[dIdx] = Math.round(out[sIdx] * hemFade);
        out[dIdx + 1] = Math.round(out[sIdx + 1] * hemFade);
        out[dIdx + 2] = Math.round(out[sIdx + 2] * hemFade);
        out[dIdx + 3] = 255;
      }
    }
  }

  // Smoothly erase 100% of the centered dress crest on the bodice using clean uniform chest fabric from sides
  for (let y = Math.round(bh * 0.14); y < Math.round(bh * 0.68); y++) {
    const lx = Math.round(bw * 0.34);
    const rx = Math.round(bw * 0.66);
    const lIdx = (y * bw + lx) * 4;
    const rIdx = (y * bw + rx) * 4;
    if (out[lIdx + 3] < 200 || out[rIdx + 3] < 200) continue;
    for (let x = Math.round(bw * 0.38); x < Math.round(bw * 0.62); x++) {
      const dst = (y * bw + x) * 4;
      if (out[dst + 3] < 200) continue;
      const u = (x - bw * 0.38) / (bw * 0.24);
      const ir = Math.round(out[lIdx] * (1 - u) + out[rIdx] * u);
      const ig = Math.round(out[lIdx + 1] * (1 - u) + out[rIdx + 1] * u);
      const ib = Math.round(out[lIdx + 2] * (1 - u) + out[rIdx + 2] * u);
      const fx = Math.min((x - bw * 0.38) / 14, (bw * 0.62 - x) / 14, 1);
      const fy = Math.min((y - bh * 0.14) / 14, (bh * 0.68 - y) / 14, 1);
      const t = Math.max(0, Math.min(1, Math.min(fx, fy)));
      out[dst] = Math.round(out[dst] * (1 - t) + ir * t);
      out[dst + 1] = Math.round(out[dst + 1] * (1 - t) + ig * t);
      out[dst + 2] = Math.round(out[dst + 2] * (1 - t) + ib * t);
    }
  }

  // Re-hue the entire seamless one-piece jersey cleanly to JIDAH vibrant emerald green (138°) + paint crisp white cuffs!
  for (let y = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++) {
      const idx = (y * bw + x) * 4;
      if (out[idx + 3] < 20) continue;
      // Crisp white ribbed cuffs on the bottom 20px of both long sleeves!
      if ((x < bw * 0.30 || x > bw * 0.70) && sleeveMaxY[x] > 0 && y >= sleeveMaxY[x] - 20 && y <= sleeveMaxY[x]) {
        const rib = 242 + Math.round(Math.sin(x * 0.5) * 4);
        out[idx] = rib; out[idx + 1] = rib; out[idx + 2] = rib - 2;
        continue;
      }
      const [, sat, lum] = rgbToHsl(out[idx], out[idx + 1], out[idx + 2]);
      if (sat > 0.16) {
        const [nr, ng, nb] = hslToRgb(138, Math.min(0.76, sat * 0.82), Math.max(0.14, Math.min(0.70, lum * 0.84)));
        out[idx] = nr; out[idx + 1] = ng; out[idx + 2] = nb;
      }
    }
  }

  // Trim & normalize cleanly
  const cleanTop = await sharp(out, { raw: { width: bw, height: bh, channels: 4 } })
    .trim({ threshold: 10 })
    .png()
    .toBuffer();
  const ctm = await sharp(cleanTop).metadata();
  const pad = Math.round(Math.max(ctm.width, ctm.height) * 0.045);
  const padded = await sharp(cleanTop)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(900, 900, { fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer();

  // Place crisp transparent vector Jiddah shield crest cleanly on the Girls' left chest (zero rectangular patch!)
  const crestReady = await sharp(path.resolve('public/brand/jiddah-crest.svg'))
    .resize(78, 88, { fit: 'inside' })
    .png()
    .toBuffer();

  const pm = await sharp(padded).metadata();
  const frontWithCrest = await sharp(padded)
    .composite([{ input: crestReady, left: Math.round(pm.width * 0.555), top: Math.round(pm.height * 0.25) }])
    .png()
    .toBuffer();

  return { front: frontWithCrest, backBase: padded };
}

/**
 * Build crisp HD Charcoal-Black Triple-Striped Boys' Sports Track Trousers (zero floor shadows!).
 */
async function buildHdSportsBoysTrouser(dailyTrouserPng) {
  const { data, info } = await sharp(dailyTrouserPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);

  for (let y = 0; y < h; y++) {
    let minX = w, maxX = -1;
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (out[idx + 3] > 180) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        const lum = out[idx] * 0.299 + out[idx + 1] * 0.587 + out[idx + 2] * 0.114;
        const v = Math.max(20, Math.min(76, Math.round(lum * 0.48 + 10)));
        out[idx] = v; out[idx + 1] = v + 2; out[idx + 2] = v + 4;
      }
    }
    if (y > h * 0.07 && y < h * 0.95 && maxX > minX + 40) {
      const stripeOffsets = [5, 6, 7, 11, 12, 13, 17, 18, 19];
      for (const off of stripeOffsets) {
        for (const sx of [minX + off, maxX - off]) {
          if (sx >= 0 && sx < w && out[(y * w + sx) * 4 + 3] > 200) {
            out[(y * w + sx) * 4] = 244;
            out[(y * w + sx) * 4 + 1] = 246;
            out[(y * w + sx) * 4 + 2] = 244;
          }
        }
      }
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

/**
 * Build crisp HD Girls' Modest Sports Skirt-Trouser (charcoal pleated skirt w/ white hem piping over striped track trousers).
 */
async function buildHdSportsGirlsSkirtTrouser(sportsBoysTrouserPng, dailyGirlsDressPng) {
  const troMeta = await sharp(sportsBoysTrouserPng).metadata();
  const w = troMeta.width, h = troMeta.height;
  const dm = await sharp(dailyGirlsDressPng).metadata();

  // Extract ONLY the clean pleated skirt (excluding bodice & side ties!)
  const skirtCrop = await sharp(dailyGirlsDressPng)
    .extract({
      left: Math.round(dm.width * 0.21),
      top: Math.round(dm.height * 0.37),
      width: Math.round(dm.width * 0.58),
      height: Math.round(dm.height * 0.57),
    })
    .resize(Math.round(w * 0.92), Math.round(h * 0.58), { fit: 'fill' })
    .png()
    .toBuffer();

  const { data, info } = await sharp(skirtCrop).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const sw = info.width, sh = info.height;
  const out = new Uint8Array(data);
  const bottomY = new Int32Array(sw).fill(-1);
  for (let x = 0; x < sw; x++) {
    for (let y = sh - 1; y >= 0; y--) {
      if (out[(y * sw + x) * 4 + 3] > 180) { bottomY[x] = y; break; }
    }
  }
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const idx = (y * sw + x) * 4;
      if (out[idx + 3] < 20) continue;
      const lum = out[idx] * 0.299 + out[idx + 1] * 0.587 + out[idx + 2] * 0.114;
      const v = Math.max(18, Math.min(72, Math.round(lum * 0.46 + 9)));
      out[idx] = v; out[idx + 1] = v + 2; out[idx + 2] = v + 4;
      if (bottomY[x] > 0 && y >= bottomY[x] - 7 && y <= bottomY[x] - 1) {
        out[idx] = 246; out[idx + 1] = 248; out[idx + 2] = 246;
      }
    }
  }
  const blackSkirt = await sharp(out, { raw: { width: sw, height: sh, channels: 4 } }).png().toBuffer();

  return sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: sportsBoysTrouserPng, left: 0, top: 0 },
      { input: blackSkirt, left: Math.round((w - sw) / 2), top: Math.round(h * 0.01) },
    ])
    .png()
    .toBuffer();
}

async function buildHdTahfeedhConcept(weekendDressPng) {
  const { data, info } = await sharp(weekendDressPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (out[idx + 3] < 20) continue;
      const lum = (out[idx] * 0.299 + out[idx + 1] * 0.587 + out[idx + 2] * 0.114) / 255;
      const isCollar = y < h * 0.12 && Math.abs(x - w * 0.5) < w * 0.15;
      const isPlacket = y >= h * 0.10 && y < h * 0.34 && Math.abs(x - w * 0.5) < w * 0.022;
      const isGoldTrim =
        (y >= h * 0.10 && y < h * 0.34 && Math.abs(Math.abs(x - w * 0.5) - w * 0.024) < 3) ||
        (y > h * 0.09 && y < h * 0.125 && Math.abs(x - w * 0.5) < w * 0.145 && Math.abs(y - h * 0.116) < 3);
      if (isGoldTrim) {
        out[idx] = Math.round(212 * (0.75 + lum * 0.35));
        out[idx + 1] = Math.round(166 * (0.75 + lum * 0.35));
        out[idx + 2] = Math.round(52 * (0.75 + lum * 0.35));
      } else if (isCollar || isPlacket) {
        out[idx] = Math.round(11 + lum * 28);
        out[idx + 1] = Math.round(58 + lum * 68);
        out[idx + 2] = Math.round(36 + lum * 42);
      } else {
        const shade = Math.max(0.76, Math.min(1.0, 0.74 + lum * 0.42));
        out[idx] = Math.min(252, Math.round(245 * shade));
        out[idx + 1] = Math.min(249, Math.round(240 * shade));
        out[idx + 2] = Math.min(240, Math.round(227 * shade));
      }
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

// ── STEP 1: EXTRACT ALL 12 NANO BANANA HD STUDIO PACKSHOTS (ZERO FLOOR SHADOWS!) ──
const cut = {};
cut['daily-girls-dress'] = await extractStudio(`${BRAIN}/hd_daily_girls_dress_1797451864827.jpg`);
cut['daily-girls-veil'] = await extractStudio(`${BRAIN}/veil_daily_ghost_mannequin_v2_1797446893116.jpg`);
cut['daily-boys-shirt'] = await extractStudio(`${BRAIN}/hd_daily_boys_shirt_1797451874512.jpg`);
cut['daily-boys-trouser'] = await extractStudio(`${BRAIN}/hd_daily_boys_trouser_1797451885801.jpg`, { shadowLumMin: 130, shadowSatMax: 0.08 });
cut['sweater-unisex'] = await extractStudio(`${BRAIN}/hd_sweater_unisex_v2_1797451963205.jpg`, { shadowLumMin: 135, shadowSatMax: 0.08 });
cut['socks-green-orange'] = await extractStudio(`${BRAIN}/hd_socks_official_1797451908314.jpg`, { shadowLumMin: 135, shadowSatMax: 0.08 });
cut['weekend-girls-dress'] = await extractStudio(`${BRAIN}/hd_weekend_girls_dress_1797451868861.jpg`);
cut['weekend-girls-veil'] = await extractStudio(`${BRAIN}/hd_weekend_girls_veil_1797451878705.jpg`);
cut['weekend-boys-shirt'] = await extractStudio(`${BRAIN}/hd_weekend_boys_shirt_1797451888398.jpg`);
cut['weekend-boys-trouser'] = await extractStudio(`${BRAIN}/hd_weekend_boys_trouser_1797451899863.jpg`, { shadowLumMin: 130, shadowSatMax: 0.08 });
cut['sports-girls-veil'] = await extractStudio(`${BRAIN}/hd_sports_girls_veil_1797451910512.jpg`, {
  lumMin: 238, satMax: 0.045, allowShadowStrip: false,
});
cut['sports-jidah-boys-front'] = await extractStudio(`${BRAIN}/boys_short_sleeve_green_jersey_1797446872872.jpg`, {
  lumMin: 234, satMax: 0.06, allowShadowStrip: false,
});

// ── STEP 2: DERIVE REMAINING HD STUDIO GARMENTS + FULL UNCLIPPED BACK PRINTS ──
cut['sports-boys-trouser'] = await buildHdSportsBoysTrouser(cut['daily-boys-trouser']);
cut['sports-girls-skirt-trouser'] = await buildHdSportsGirlsSkirtTrouser(cut['sports-boys-trouser'], cut['daily-girls-dress']);
cut['tahfeedh-concept'] = await buildHdTahfeedhConcept(cut['weekend-girls-dress']);
const girlsLongPair = await buildGirlsLongSleeveGreenBase(cut['sports-jidah-boys-front'], cut['daily-girls-dress']);
cut['sports-jidah-girls-front'] = girlsLongPair.front;

const boysBackGreenBase = await createCleanBackJerseyBase(cut['sports-jidah-boys-front']);
const girlsBackGreenBase = girlsLongPair.backBase;

const crestEllipseBoys = { cx: 0.655, cy: 0.345, rx: 0.075, ry: 0.085 };
const crestEllipseGirls = { cx: 0.595, cy: 0.315, rx: 0.065, ry: 0.080 };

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

  const bInk = await extractRealBackPrintMask(house.gradBack, house.crop, Math.round(bm.width * 0.56), { minDiff: house.minDiff, gain: house.gain });
  const bim = await sharp(bInk).metadata();
  cut[`sports-${house.key}-boys-back`] = await sharp(bBase)
    .composite([{ input: bInk, left: Math.round((bm.width - bim.width) / 2), top: Math.round(bm.height * 0.25) }])
    .png().toBuffer();

  const gInk = await extractRealBackPrintMask(house.gradBack, house.crop, Math.round(gm.width * 0.45), { minDiff: house.minDiff, gain: house.gain });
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

// ── STEP 3: BUILD 32 HD LAYERED STUDIO ENSEMBLE LOOKS ──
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
      await place(cut['sports-girls-skirt-trouser'], 355, 470, W / 2, 425);
      await place(cut[`sports-${house}-girls-front`], 435, 390, W / 2, 195);
      await place(cut['sports-girls-veil'], 305, 295, W / 2, 68);
    } else {
      await place(cut['sports-boys-trouser'], 320, 455, W / 2, 425);
      await place(cut[`sports-${house}-boys-front`], 410, 395, W / 2, 145);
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
    await place(cut['tahfeedh-concept'], 475, 685, W / 2, 160);
    if (gender === 'girl') {
      await place(cut['weekend-girls-veil'], 295, 275, W / 2, 66);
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

// Rebuild light verification sheets
const cutNames = Object.keys(cut).sort();
const cols = 6, cw = 230, ch = 270;
const rows = Math.ceil(cutNames.length / cols);
const sheetComps = [];
for (let i = 0; i < cutNames.length; i++) {
  const b = await sharp(cut[cutNames[i]]).resize(cw - 24, ch - 44, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  const col = i % cols, row = Math.floor(i / cols);
  sheetComps.push({ input: b, left: col * cw + Math.round((cw - m.width) / 2), top: row * ch + Math.round((ch - 30 - m.height) / 2) });
  const lbl = Buffer.from(`<svg width="${cw}" height="24"><rect width="${cw}" height="24" fill="#ECE9E2"/><text x="8" y="16" font-family="Arial" font-size="11" font-weight="bold" fill="#0D2618">${cutNames[i]}</text></svg>`);
  sheetComps.push({ input: lbl, left: col * cw, top: row * ch + (ch - 24) });
}
await sharp({ create: { width: cols * cw, height: rows * ch, channels: 4, background: { r: 246, g: 245, b: 242, alpha: 1 } } })
  .composite(sheetComps).jpeg({ quality: 90 }).toFile(`${SCRATCH}/all-hd-cutouts-light.jpg`);

const sampleModels = [
  'girl-young-daily.webp', 'boy-young-daily.webp',
  'girl-senior-sweater.webp', 'boy-senior-sweater.webp',
  'girl-senior-sports-jidah.webp', 'boy-senior-sports-makkah.webp',
  'girl-young-weekend.webp', 'boy-senior-tahfeedh.webp',
];
const mComps = [];
for (let i = 0; i < sampleModels.length; i++) {
  const b = await sharp(path.join(OUT_MOD, sampleModels[i])).resize(280, 373).png().toBuffer();
  const col = i % 4, row = Math.floor(i / 4);
  mComps.push({ input: b, left: col * 290 + 5, top: row * 383 + 5 });
}
await sharp({ create: { width: 4 * 290, height: 2 * 383, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
  .composite(mComps).jpeg({ quality: 90 }).toFile(`${SCRATCH}/hd-ensembles-sheet.jpg`);
console.log('ALL 30 HD CUTOUTS + 32 ENSEMBLES REBUILT CLEANLY!');
