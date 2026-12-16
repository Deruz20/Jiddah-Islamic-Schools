import sharp from 'sharp';
import path from 'node:path';

const CUT = path.resolve('public/images/spirit-shop/cutouts');
const UNI = path.resolve('public/images/uniforms');

// 1. Clean beige ankles on sports-boys-trouser.webp & tiny red edge on daily-boys-shirt.webp
async function cleanWarmBg(filePath, fn) {
  const { data, info } = await sharp(filePath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);
  const bg = new Uint8Array(w * h);
  const vis = new Uint8Array(w * h);
  const q = new Int32Array(w * h);
  let qh = 0, qt = 0;
  const push = (x, y) => {
    const p = y * w + x;
    if (vis[p]) return;
    const i = p * 4;
    if (rgba[i + 3] < 20 || fn(rgba[i], rgba[i + 1], rgba[i + 2])) {
      vis[p] = 1; bg[p] = 1; q[qt++] = p;
    }
  };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (qh < qt) {
    const p = q[qh++];
    const x = p % w, y = (p - x) / w;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }
  for (let p = 0; p < w * h; p++) if (bg[p]) rgba[p * 4 + 3] = 0;
  const trimmed = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 10 }).png().toBuffer();
  const tm = await sharp(trimmed).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.04);
  await sharp(trimmed).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88, alphaQuality: 95 }).toFile(filePath);
  console.log('Refined:', path.basename(filePath));
}

await cleanWarmBg(path.join(CUT, 'sports-boys-trouser.webp'), (r, g, b) => {
  const lum = r * 0.299 + g * 0.587 + b * 0.114;
  return (r - b) > 7 && lum > 85 && lum < 210;
});
await cleanWarmBg(path.join(CUT, 'daily-boys-shirt.webp'), (r, g, b) => {
  const lum = r * 0.299 + g * 0.587 + b * 0.114;
  return lum < 120 && r < 140; // remove dark brown door iron bars
});

// 2. Replace ALL 8 old AI-generated uniform images in public/images/uniforms/ with real ~/Desktop/grad studio flat-lays!
async function makeStudioCard(outName, pieces) {
  const W = 800, H = 600;
  const bgSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="g" cx="50%" cy="44%" r="65%">
          <stop offset="0%" stop-color="#194530"/>
          <stop offset="65%" stop-color="#0E2D1E"/>
          <stop offset="100%" stop-color="#071911"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      <ellipse cx="400" cy="530" rx="280" ry="34" fill="#000" fill-opacity="0.34"/>
    </svg>
  `);
  const comps = [];
  for (const pc of pieces) {
    const buf = await sharp(path.join(CUT, pc.file)).resize(pc.w, pc.h, { fit: 'inside' }).png().toBuffer();
    const m = await sharp(buf).metadata();
    comps.push({
      input: buf,
      left: Math.round(pc.cx - m.width / 2),
      top: Math.round(pc.cy - m.height / 2),
    });
  }
  await sharp(bgSvg).composite(comps).webp({ quality: 86 }).toFile(path.join(UNI, outName));
  console.log('Replaced old AI image ->', outName);
}

await makeStudioCard('boy-regular.webp', [
  { file: 'daily-boys-shirt.webp', w: 360, h: 360, cx: 250, cy: 295 },
  { file: 'daily-boys-trouser.webp', w: 320, h: 460, cx: 550, cy: 300 },
]);
await makeStudioCard('girl-regular-dress.webp', [
  { file: 'daily-girls-dress.webp', w: 350, h: 480, cx: 265, cy: 300 },
  { file: 'daily-girls-veil.webp', w: 340, h: 420, cx: 555, cy: 300 },
]);
await makeStudioCard('boy-sweater.webp', [
  { file: 'sweater-unisex.webp', w: 620, h: 480, cx: 400, cy: 300 },
]);
await makeStudioCard('girl-green-house.webp', [
  { file: 'sports-jidah-girls-front.webp', w: 310, h: 380, cx: 220, cy: 300 },
  { file: 'sports-girls-skirt-trouser.webp', w: 280, h: 420, cx: 430, cy: 310 },
  { file: 'sports-girls-veil.webp', w: 240, h: 320, cx: 635, cy: 300 },
]);
await makeStudioCard('girl-green-house-alt.webp', [
  { file: 'sports-jidah-girls-back.webp', w: 420, h: 480, cx: 400, cy: 300 },
]);
await makeStudioCard('boy-blue-house.webp', [
  { file: 'sports-riyadh-boys-front.webp', w: 350, h: 390, cx: 250, cy: 300 },
  { file: 'sports-boys-trouser.webp', w: 310, h: 450, cx: 555, cy: 305 },
]);
await makeStudioCard('boy-sport-orange.webp', [
  { file: 'sports-makkah-boys-back.webp', w: 340, h: 420, cx: 240, cy: 300 },
  { file: 'sports-madiinah-boys-back.webp', w: 340, h: 420, cx: 560, cy: 300 },
]);
await makeStudioCard('girl-weekend.webp', [
  { file: 'weekend-girls-dress.webp', w: 340, h: 470, cx: 265, cy: 300 },
  { file: 'weekend-girls-veil.webp', w: 320, h: 390, cx: 555, cy: 300 },
]);
console.log('All 8 public/images/uniforms/*.webp replaced with real grad cutouts!');
