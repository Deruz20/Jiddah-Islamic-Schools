import sharp from 'sharp';
import path from 'node:path';

const GRAD = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/grad-copies';
const BRAIN = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2';
const OUT = path.resolve('public/images/spirit-shop/cutouts');

// Helper: clean SVG polygon mask over a real photo (exact silhouette precision where bg matches white/dark garment!)
async function polyCut(src, outName, crop, polyPoints, hollowOval = null) {
  const rotBuf = await sharp(src).rotate().toBuffer();
  const meta = await sharp(rotBuf).metadata();
  const base = await sharp(rotBuf)
    .extract({
      left: Math.round(meta.width * crop.left),
      top: Math.round(meta.height * crop.top),
      width: Math.round(meta.width * crop.width),
      height: Math.round(meta.height * crop.height),
    })
    .resize(900, 900, { fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .png()
    .toBuffer();
  const m = await sharp(base).metadata();
  const w = m.width, h = m.height;
  const pts = polyPoints.map(([x, y]) => `${Math.round(w * x)},${Math.round(h * y)}`).join(' ');
  const maskSvg = Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><polygon points="${pts}" fill="white"/></svg>`);
  const maskRaw = await sharp(maskSvg).greyscale().blur(1.2).raw().toBuffer();
  const srcRaw = await sharp(base).raw().toBuffer();
  const outRaw = new Uint8Array(srcRaw);
  for (let i = 0; i < w * h; i++) outRaw[i * 4 + 3] = Math.min(outRaw[i * 4 + 3], maskRaw[i]);
  let buf = await sharp(outRaw, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  if (hollowOval) {
    const { cx, cy, rx, ry, fillA, fillB } = hollowOval;
    const ovalSvg = Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="50%" cy="38%" r="65%"><stop offset="0%" stop-color="${fillA}"/><stop offset="100%" stop-color="${fillB}"/></radialGradient></defs><ellipse cx="${Math.round(w*cx)}" cy="${Math.round(h*cy)}" rx="${Math.round(w*rx)}" ry="${Math.round(h*ry)}" fill="url(#g)"/></svg>`);
    buf = await sharp(buf).composite([{ input: ovalSvg, blend: 'atop' }]).png().toBuffer();
  }
  const trimmed = await sharp(buf).trim({ threshold: 10 }).png().toBuffer();
  const tm = await sharp(trimmed).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.04);
  await sharp(trimmed).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(OUT, outName));
  console.log('Polished:', outName);
}

// 1. Sports Black & White Two-Tone Veil (exact contour of real veil-sports-masked.jpg — preserves real split + real green Jiddah crest!)
await polyCut(
  `${BRAIN}/scratch/veil-masked/veil-sports-masked.jpg`,
  'sports-girls-veil.webp',
  { left: 0.14, top: 0.18, width: 0.72, height: 0.70 },
  [[0.49,0.03],[0.62,0.06],[0.71,0.22],[0.81,0.52],[0.95,0.96],[0.52,0.97],[0.45,0.94],[0.04,0.93],[0.15,0.56],[0.27,0.26],[0.36,0.08]],
  { cx: 0.49, cy: 0.38, rx: 0.195, ry: 0.255, fillA: '#2D3431', fillB: '#0F1512' }
);

// 2. Weekend Emerald-Green Veil (exact contour of real veil-weekend-masked.jpg — zero stray wall pixel!)
await polyCut(
  `${BRAIN}/scratch/veil-masked/veil-weekend-masked.jpg`,
  'weekend-girls-veil.webp',
  { left: 0.0, top: 0.09, width: 0.94, height: 0.83 },
  [[0.48,0.03],[0.64,0.07],[0.72,0.30],[0.88,0.68],[0.96,0.92],[0.48,0.96],[0.02,0.93],[0.12,0.60],[0.24,0.28],[0.33,0.08]],
  { cx: 0.49, cy: 0.41, rx: 0.215, ry: 0.285, fillA: '#087A3E', fillB: '#03351A' }
);

// 3. Clean trim top 6% off sports-girls-skirt-trouser.webp (removes top door hinge bar) & bottom 7% off sweater-unisex.webp
for (const fix of [
  { file: 'sports-girls-skirt-trouser.webp', topCut: 0.065, botCut: 0.0, rightCut: 0.0 },
  { file: 'sweater-unisex.webp', topCut: 0.0, botCut: 0.085, rightCut: 0.0 },
  { file: 'daily-boys-shirt.webp', topCut: 0.0, botCut: 0.0, rightCut: 0.05 },
]) {
  const p = path.join(OUT, fix.file);
  const buf = await sharp(p).toBuffer();
  const m = await sharp(buf).metadata();
  const top = Math.round(m.height * fix.topCut);
  const h = Math.max(10, Math.min(m.height - top, Math.floor(m.height * (1 - fix.topCut - fix.botCut))));
  const w = Math.max(10, Math.min(m.width, Math.floor(m.width * (1 - fix.rightCut))));
  const extracted = await sharp(buf).extract({ left: 0, top, width: w, height: h }).png().toBuffer();
  const trimmed = await sharp(extracted).trim({ threshold: 10 }).png().toBuffer();
  const tm = await sharp(trimmed).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.04);
  await sharp(trimmed).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88, alphaQuality: 95 }).toFile(p);
  console.log('Trimmed cleanly:', fix.file);
}

// 4. Clean Boys' Black Triple-Striped Track Trousers directly from IMG20261216190051.jpg (solid legs + crisp triple white stripes!)
await polyCut(
  `${GRAD}/IMG20261216190051.jpg`,
  'sports-boys-trouser.webp',
  { left: 0.14, top: 0.19, width: 0.72, height: 0.67 },
  [[0.22,0.02],[0.81,0.02],[0.87,0.34],[0.88,0.68],[0.80,0.96],[0.67,0.95],[0.62,0.60],[0.50,0.34],[0.38,0.62],[0.27,0.96],[0.11,0.94],[0.15,0.58],[0.17,0.28]]
);

// Build 6-item polish check board on dark forest background
const files = ['daily-boys-shirt.webp','sweater-unisex.webp','sports-girls-skirt-trouser.webp','sports-boys-trouser.webp','sports-girls-veil.webp','weekend-girls-veil.webp'];
const comps = [];
for (let i = 0; i < files.length; i++) {
  const b = await sharp(path.join(OUT, files[i])).resize(300, 320, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  comps.push({ input: b, left: (i % 3) * 340 + Math.round((340 - m.width) / 2), top: Math.floor(i / 3) * 350 + Math.round((350 - m.height) / 2) });
}
await sharp({ create: { width: 1020, height: 700, channels: 4, background: { r: 12, g: 38, b: 26, alpha: 1 } } })
  .composite(comps).jpeg({ quality: 88 }).toFile(`${BRAIN}/scratch/cutouts-verify/polished-6.jpg`);
console.log('Done polishing 6 cutouts!');
