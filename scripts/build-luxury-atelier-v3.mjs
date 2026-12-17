import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const BRAIN = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2';
const OUT_CUT = path.resolve('public/images/spirit-shop/cutouts');
const OUT_MOD = path.resolve('public/images/spirit-shop/models');
const SCRATCH = `${BRAIN}/scratch/atelier-v3-verify`;

fs.mkdirSync(OUT_CUT, { recursive: true });
fs.mkdirSync(OUT_MOD, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

const CREST_FULL = path.resolve('public/brand/jiddah-crest.svg');
const CREST_LIGHT = path.resolve('public/brand/jiddah-crest-light.svg');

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

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });

async function renderStudioAssetViaBrowser(html, width, height, dpr = 2) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: dpr });
  await page.setContent(html, { waitUntil: 'load' });
  const png = await page.screenshot({ omitBackground: true });
  await page.close();
  return png;
}

// ════════════════════════════════════════════════════════════════════════════
// PART 1: CLEAN 3D STUDIO-LIT BOYS' KUFI CAPS (WHITE & BLACK — NO FLOATING SHADOW!)
// ════════════════════════════════════════════════════════════════════════════
function makeKufiHtml(variant) {
  const isWhite = variant === 'white';
  const baseA = isWhite ? '#FCFBF8' : '#282D2B';
  const baseB = isWhite ? '#ECEAE2' : '#161A18';
  const baseC = isWhite ? '#D4CFC3' : '#0B0E0D';
  const stitch = isWhite ? 'rgba(170,164,150,0.36)' : 'rgba(255,255,255,0.14)';
  return `<!DOCTYPE html><html><body style="margin:0;background:transparent;">
  <canvas id="c" width="800" height="540" style="width:400px;height:270px;"></canvas>
  <script>
    const ctx = document.getElementById('c').getContext('2d');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(160, 444);
    ctx.bezierCurveTo(154, 338, 162, 232, 186, 178);
    ctx.bezierCurveTo(220, 118, 305, 92, 400, 92);
    ctx.bezierCurveTo(495, 92, 580, 118, 614, 178);
    ctx.bezierCurveTo(638, 232, 646, 338, 640, 444);
    ctx.bezierCurveTo(560, 492, 240, 492, 160, 444);
    ctx.closePath();

    const bodyG = ctx.createLinearGradient(155, 0, 645, 0);
    bodyG.addColorStop(0.0, '${baseC}');
    bodyG.addColorStop(0.22, '${baseA}');
    bodyG.addColorStop(0.45, '${baseA}');
    bodyG.addColorStop(0.76, '${baseB}');
    bodyG.addColorStop(1.0, '${baseC}');
    ctx.fillStyle = bodyG;
    ctx.fill();
    ctx.clip();

    ctx.strokeStyle = '${stitch}';
    ctx.lineWidth = 1;
    for (let y = 90; y < 500; y += 5) {
      ctx.beginPath();
      ctx.moveTo(150, y);
      ctx.bezierCurveTo(280, y + 18, 520, y + 18, 650, y);
      ctx.stroke();
    }
    for (let x = 160; x < 645; x += 9) {
      ctx.beginPath(); ctx.moveTo(x, 90); ctx.lineTo(x, 500); ctx.stroke();
    }

    // Subtle geometric embroidered kufi bands
    ctx.strokeStyle = '${isWhite ? "rgba(155,148,132,0.44)" : "rgba(255,255,255,0.22)"}';
    ctx.lineWidth = 2;
    for (let row = 0; row < 3; row++) {
      const yBase = 235 + row * 46;
      ctx.beginPath();
      for (let x = 155; x <= 645; x += 24) {
        const curve = Math.sin(((x - 160) / 480) * Math.PI) * 20;
        const zig = ((x / 24) % 2 === 0) ? -8 : 8;
        if (x === 155) ctx.moveTo(x, yBase + curve + zig);
        else ctx.lineTo(x, yBase + curve + zig);
      }
      ctx.stroke();
    }

    function drawRim(yOff, color, lw) {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(154, 442 + yOff);
      ctx.bezierCurveTo(240, 490 + yOff, 560, 490 + yOff, 646, 442 + yOff);
      ctx.stroke();
    }
    drawRim(-14, '#0B6E3B', 8);
    drawRim(-6, '#E57217', 4.5);
    drawRim(-2, '#D4A534', 2);

    const crownG = ctx.createRadialGradient(350, 145, 16, 390, 170, 210);
    crownG.addColorStop(0, '${isWhite ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.16)"}');
    crownG.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = crownG;
    ctx.fillRect(150, 88, 500, 240);

    const rimSh = ctx.createLinearGradient(0, 430, 0, 496);
    rimSh.addColorStop(0, 'rgba(0,0,0,0)');
    rimSh.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = rimSh;
    ctx.fillRect(150, 430, 500, 70);
    ctx.restore();

    ctx.strokeStyle = '${isWhite ? "rgba(13,38,24,0.16)" : "rgba(255,255,255,0.14)"}';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(160, 444);
    ctx.bezierCurveTo(154, 338, 162, 232, 186, 178);
    ctx.bezierCurveTo(220, 118, 305, 92, 400, 92);
    ctx.bezierCurveTo(495, 92, 580, 118, 614, 178);
    ctx.bezierCurveTo(638, 232, 646, 338, 640, 444);
    ctx.bezierCurveTo(560, 492, 240, 492, 160, 444);
    ctx.closePath();
    ctx.stroke();
  </script></body></html>`;
}

const kufiWhitePng = await sharp(await renderStudioAssetViaBrowser(makeKufiHtml('white'), 400, 270, 2))
  .trim({ threshold: 8 })
  .extend({ top: 28, bottom: 28, left: 28, right: 28, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toBuffer();
const kufiBlackPng = await sharp(await renderStudioAssetViaBrowser(makeKufiHtml('black'), 400, 270, 2))
  .trim({ threshold: 8 })
  .extend({ top: 28, bottom: 28, left: 28, right: 28, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toBuffer();

await sharp(kufiWhitePng).webp({ quality: 92, alphaQuality: 96 }).toFile(path.join(OUT_CUT, 'boys-kufi-white.webp'));
await sharp(kufiBlackPng).webp({ quality: 92, alphaQuality: 96 }).toFile(path.join(OUT_CUT, 'boys-kufi-black.webp'));

// ════════════════════════════════════════════════════════════════════════════
// PART 2: ULTRA-CLEAN KANZU SILHOUETTE EXTRACTION (ZERO WALL/FLOOR SHADOW!)
// ════════════════════════════════════════════════════════════════════════════
async function extractCleanKanzuMaster() {
  // Crop out the far-right wall shadow & bottom floor shadow cleanly BEFORE border flood-fill!
  const src = `${BRAIN}/hd_tahfeedh_concept_v2_1797471601882.jpg`;
  const meta = await sharp(src).rotate().metadata();
  const { data, info } = await sharp(src)
    .rotate()
    .extract({
      left: Math.round(meta.width * 0.18),
      top: Math.round(meta.height * 0.06),
      width: Math.round(meta.width * 0.64),
      height: Math.round(meta.height * 0.838),
    })
    .resize(900, 900, { fit: 'inside' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width, h = info.height;
  const rgba = new Uint8Array(data);
  const bgRef = [rgba[8], rgba[9], rgba[10]];

  const isBg = (idx, x, y) => {
    const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
    const dist = Math.hypot(r - bgRef[0], g - bgRef[1], b - bgRef[2]);
    if (dist <= 13) return true;
    // Also remove any soft studio shadow in the outer margins below sleeves (x < 0.25 or x > 0.75 when y > 0.56)
    const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
    const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
    if ((x < w * 0.25 || x > w * 0.75) && y > h * 0.56 && sat < 0.12) return true;
    return false;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;
  const push = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4, x, y)) { visited[p] = 1; queue[tail++] = p; }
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
  for (let p = 0; p < w * h; p++) if (visited[p]) rgba[p * 4 + 3] = 0;

  // Keep ONLY the single largest connected component (the Kanzu garment itself — zero stray shadow blobs!)
  const fg = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) if (rgba[p * 4 + 3] > 0) fg[p] = 1;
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

  const trimmed = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 10 }).png().toBuffer();
  const tm = await sharp(trimmed).metadata();
  const pad = Math.round(Math.max(tm.width, tm.height) * 0.04);
  return sharp(trimmed)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(900, 900, { fit: 'inside' })
    .png()
    .toBuffer();
}

const cleanKanzuMaster = await extractCleanKanzuMaster();
const crestFullSmall = await sharp(CREST_FULL).resize(54, 62, { fit: 'inside' }).png().toBuffer();
const crestLightSmall = await sharp(CREST_LIGHT).resize(54, 62, { fit: 'inside' }).png().toBuffer();

async function styleBrandedKanzu(variant) {
  const { data, info } = await sharp(cleanKanzuMaster).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const out = new Uint8Array(data);

  // Locate exact horizontal center of the green chest placket automatically so piping aligns pixel-perfectly!
  let pMinX = w, pMaxX = 0, pMaxY = 0;
  for (let y = Math.round(h * 0.12); y < Math.round(h * 0.38); y++) {
    for (let x = Math.round(w * 0.40); x < Math.round(w * 0.60); x++) {
      const idx = (y * w + x) * 4;
      const [hue, sat, lum] = rgbToHsl(out[idx], out[idx + 1], out[idx + 2]);
      if (hue >= 95 && hue <= 185 && sat > 0.22 && lum < 0.42) {
        if (x < pMinX) pMinX = x;
        if (x > pMaxX) pMaxX = x;
        if (y > pMaxY) pMaxY = y;
      }
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (out[idx + 3] < 20) continue;
      const r = out[idx], g = out[idx + 1], b = out[idx + 2];
      const [hue, sat, lum] = rgbToHsl(r, g, b);
      const isTrim = hue >= 95 && hue <= 185 && sat > 0.22 && lum < 0.42;
      const inPlacketBand = x > w * 0.36 && x < w * 0.64 && y < h * 0.36;
      const isGoldEdge = inPlacketBand && hue >= 28 && hue <= 62 && sat > 0.22 && lum < 0.72;

      if (variant === 'ivory') {
        if (isGoldEdge) { out[idx] = 229; out[idx + 1] = 114; out[idx + 2] = 23; }
        else if (isTrim && y > h * 0.42) { out[idx] = 229; out[idx + 1] = 114; out[idx + 2] = 23; }
      } else if (variant === 'emerald') {
        if (isTrim || isGoldEdge) {
          const shade = Math.max(0.72, Math.min(1.12, 0.80 + lum * 0.75));
          out[idx] = Math.min(248, Math.round(229 * shade));
          out[idx + 1] = Math.min(165, Math.round(114 * shade));
          out[idx + 2] = Math.min(55, Math.round(23 * shade));
        } else {
          const f = Math.max(0.30, Math.min(1.15, (lum - 0.36) * 1.65 + 0.56));
          out[idx] = Math.round(13 * f);
          out[idx + 1] = Math.round(76 * f);
          out[idx + 2] = Math.round(45 * f);
        }
      } else if (variant === 'white') {
        if (isGoldEdge) { out[idx] = 229; out[idx + 1] = 114; out[idx + 2] = 23; }
        else if (!isTrim) {
          const v = Math.max(202, Math.min(252, Math.round(lum * 268)));
          out[idx] = v; out[idx + 1] = v; out[idx + 2] = Math.min(254, v + 2);
        }
      }
    }
  }

  // Paint crisp symmetrical 3px burnt-orange piping directly hugging the left & right edges of the detected placket!
  if ((variant === 'ivory' || variant === 'white') && pMaxX > pMinX) {
    for (let y = Math.round(h * 0.085); y <= pMaxY; y++) {
      for (const x of [pMinX - 2, pMinX - 1, pMaxX + 1, pMaxX + 2]) {
        if (x >= 0 && x < w && out[(y * w + x) * 4 + 3] > 200) {
          out[(y * w + x) * 4] = 229;
          out[(y * w + x) * 4 + 1] = 114;
          out[(y * w + x) * 4 + 2] = 23;
        }
      }
    }
  }

  const baseBuf = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  const crest = variant === 'emerald' ? crestLightSmall : crestFullSmall;
  return sharp(baseBuf)
    .composite([{ input: crest, left: Math.round(w * 0.585), top: Math.round(h * 0.185) }])
    .png()
    .toBuffer();
}

const kanzuIvoryPng = await styleBrandedKanzu('ivory');
const kanzuEmeraldPng = await styleBrandedKanzu('emerald');
const kanzuWhitePng = await styleBrandedKanzu('white');

await sharp(kanzuIvoryPng).webp({ quality: 90, alphaQuality: 96 }).toFile(path.join(OUT_CUT, 'tahfeedh-boys-ivory.webp'));
await sharp(kanzuEmeraldPng).webp({ quality: 90, alphaQuality: 96 }).toFile(path.join(OUT_CUT, 'tahfeedh-boys-emerald.webp'));
await sharp(kanzuWhitePng).webp({ quality: 90, alphaQuality: 96 }).toFile(path.join(OUT_CUT, 'tahfeedh-boys-white.webp'));
await sharp(kanzuIvoryPng).webp({ quality: 90, alphaQuality: 96 }).toFile(path.join(OUT_CUT, 'tahfeedh-concept.webp'));

// ════════════════════════════════════════════════════════════════════════════
// PART 3: POLISHED FOOTWEAR & REFINED SAVILE-ROW ATELIER MANNEQUIN BACKDROPS
// ════════════════════════════════════════════════════════════════════════════
function makeShoesHtml(type) {
  const isLeather = type === 'leather';
  return `<!DOCTYPE html><html><body style="margin:0;background:transparent;">
  <canvas id="c" width="520" height="220" style="width:260px;height:110px;"></canvas>
  <script>
    const ctx = document.getElementById('c').getContext('2d');
    function drawShoe(cx, cy, flip) {
      ctx.save();
      ctx.translate(cx, cy);
      if (flip) ctx.scale(-1, 1);
      const sh = ctx.createRadialGradient(0, 44, 6, 0, 44, 78);
      sh.addColorStop(0, 'rgba(13,38,24,0.34)');
      sh.addColorStop(1, 'rgba(13,38,24,0)');
      ctx.fillStyle = sh;
      ctx.beginPath(); ctx.ellipse(6, 44, 76, 16, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '${isLeather ? "#0D100F" : "#E9ECEB"}';
      ctx.beginPath(); ctx.roundRect(-52, 26, 118, 17, 8); ctx.fill();
      ${isLeather ? "" : "ctx.strokeStyle='rgba(13,38,24,0.16)'; ctx.lineWidth=1.5; ctx.stroke();"}

      const upG = ctx.createLinearGradient(-45, -24, 58, 30);
      ${isLeather
        ? `upG.addColorStop(0, '#121514'); upG.addColorStop(0.38, '#363C39'); upG.addColorStop(0.6, '#141816'); upG.addColorStop(1, '#090B0A');`
        : `upG.addColorStop(0, '#FFFFFF'); upG.addColorStop(0.55, '#F2F4F2'); upG.addColorStop(1, '#DFE4E1');`}
      ctx.fillStyle = upG;
      ctx.beginPath();
      ctx.moveTo(-46, 28); ctx.lineTo(-44, -18);
      ctx.quadraticCurveTo(-22, -26, 2, -16);
      ctx.bezierCurveTo(22, -4, 58, 2, 64, 22);
      ctx.lineTo(64, 28); ctx.closePath(); ctx.fill();

      ${isLeather
        ? `ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(36, 10, 16, 5, 0.25, 0, Math.PI * 2); ctx.fill();`
        : `ctx.fillStyle = '#0B6E3B'; ctx.beginPath(); ctx.roundRect(-44, -15, 16, 18, 4); ctx.fill();
           ctx.strokeStyle = 'rgba(13,38,24,0.25)'; ctx.lineWidth = 2.4;
           for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-4 + i*7, 14); ctx.lineTo(10 + i*7, -2); ctx.stroke(); }`}
      ctx.restore();
    }
    drawShoe(180, 126, true);
    drawShoe(336, 134, false);
  </script></body></html>`;
}

const leatherShoesPng = await renderStudioAssetViaBrowser(makeShoesHtml('leather'), 260, 110, 2);
const sneakersPng = await renderStudioAssetViaBrowser(makeShoesHtml('sneakers'), 260, 110, 2);

function makeAtelierMannequinBgHtml(age, mode) {
  // mode: 'boy-short' (shows forearms), 'boy-long' (no bare forearms), 'girl-veiled' (compact veiled head + legs), 'girl-abaya' (no exposed legs!)
  const isYoung = age === 'young';
  const s = isYoung ? 0.90 : 1.0;
  return `<!DOCTYPE html><html><body style="margin:0;background:transparent;">
  <canvas id="c" width="720" height="960" style="width:720px;height:960px;"></canvas>
  <script>
    const ctx = document.getElementById('c').getContext('2d');
    const W = 720, H = 960;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#FBFBF8');
    bg.addColorStop(0.68, '#F4F2EC');
    bg.addColorStop(0.84, '#ECE8DF');
    bg.addColorStop(1, '#E4DFD4');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const spot = ctx.createRadialGradient(W/2, 340, 40, W/2, 340, 420);
    spot.addColorStop(0, 'rgba(255,255,255,0.92)');
    spot.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(200,155,43,0.26)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(96, 868); ctx.lineTo(96, 268);
    ctx.arc(W/2, 268, 264, Math.PI, 0, false);
    ctx.lineTo(624, 868); ctx.stroke();

    const pY = 876;
    const sh = ctx.createRadialGradient(W/2, pY + 12, 20, W/2, pY + 12, 240);
    sh.addColorStop(0, 'rgba(13,38,24,0.22)');
    sh.addColorStop(0.65, 'rgba(13,38,24,0.06)');
    sh.addColorStop(1, 'rgba(13,38,24,0)');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.ellipse(W/2, pY + 12, 235, 30, 0, 0, Math.PI * 2); ctx.fill();

    const discG = ctx.createLinearGradient(160, pY - 22, 560, pY + 20);
    discG.addColorStop(0, '#ECE8DF'); discG.addColorStop(0.5, '#F9F7F2'); discG.addColorStop(1, '#E3DED4');
    ctx.fillStyle = discG;
    ctx.beginPath(); ctx.ellipse(W/2, pY, 198, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(200,155,43,0.58)'; ctx.lineWidth = 2; ctx.stroke();

    ctx.save();
    ctx.translate(W/2, ${isYoung ? 48 : 0});
    ctx.scale(${s}, ${s});

    const linG = ctx.createLinearGradient(-90, 0, 90, 0);
    linG.addColorStop(0, '#CFC6B6');
    linG.addColorStop(0.32, '#EAE4D8');
    linG.addColorStop(0.68, '#DFD7C8');
    linG.addColorStop(1, '#C2B8A6');

    // Brushed brass stand spine
    const brassG = ctx.createLinearGradient(-5, 0, 5, 0);
    brassG.addColorStop(0, '#9E7920'); brassG.addColorStop(0.45, '#DFBC5E'); brassG.addColorStop(1, '#8C6A1A');
    ctx.fillStyle = brassG;
    ctx.fillRect(-3.5, 795, 7, 82);

    // Sculpted legs (omitted for full-length ankle abaya so zero leg sticks out!)
    ${mode !== 'girl-abaya' ? `
      ctx.fillStyle = linG;
      ctx.beginPath();
      ctx.roundRect(-48, 460, 38, 342, 16);
      ctx.roundRect(10, 460, 38, 342, 16);
      ctx.fill();
    ` : ''}

    // Sculpted linen torso core & neck (omitted for full-length hooded Sharia so zero shoulder peeks behind the Jilbab!)
    ${mode !== 'girl-abaya' ? `
      ctx.fillStyle = linG;
      ctx.beginPath();
      ctx.moveTo(-76, 215); ctx.quadraticCurveTo(-82, 340, -66, 468);
      ctx.lineTo(66, 468); ctx.quadraticCurveTo(82, 340, 76, 215);
      ctx.quadraticCurveTo(0, 195, -76, 215); ctx.closePath(); ctx.fill();
    ` : ''}

    // Sculpted forearms ONLY for boys' short-sleeve shirts
    ${mode === 'boy-short' ? `
      ctx.fillStyle = linG;
      ctx.beginPath();
      ctx.moveTo(-102, 248); ctx.lineTo(-124, 468); ctx.arc(-112, 472, 12, Math.PI, 0, true); ctx.lineTo(-80, 260); ctx.closePath();
      ctx.moveTo(102, 248); ctx.lineTo(124, 468); ctx.arc(112, 472, 12, 0, Math.PI, false); ctx.lineTo(80, 260); ctx.closePath();
      ctx.fill();
    ` : ''}

    // Sculpted neck + minimalist champagne-linen head form (omitted for full hooded Sharia so zero crown peeks behind!)
    ${mode !== 'girl-abaya' ? `
      ctx.fillStyle = linG;
      ctx.beginPath(); ctx.roundRect(-22, 152, 44, 64, 14); ctx.fill();

      const headG = ctx.createRadialGradient(-14, 106, 8, 0, 118, 56);
      headG.addColorStop(0, '#F3EFE6'); headG.addColorStop(0.55, '#E2DACB'); headG.addColorStop(1, '#C5BBA8');
      ctx.fillStyle = headG;
      ctx.beginPath();
      ctx.ellipse(0, ${mode.startsWith('girl') ? 124 : 118}, ${mode.startsWith('girl') ? 32 : 42}, ${mode.startsWith('girl') ? 42 : 52}, 0, 0, Math.PI * 2);
      ctx.fill();
    ` : ''}
    ctx.restore();
  </script></body></html>`;
}

const bgMap = {};
for (const age of ['young', 'senior']) {
  for (const mode of ['boy-short', 'boy-long', 'girl-veiled', 'girl-abaya']) {
    bgMap[`${age}-${mode}`] = await renderStudioAssetViaBrowser(makeAtelierMannequinBgHtml(age, mode), 720, 960, 1);
  }
}

async function loadCut(name) {
  return sharp(path.join(OUT_CUT, `${name}.webp`)).png().toBuffer();
}

const C = {
  dailyGirlsDress: await loadCut('daily-girls-dress'),
  dailyGirlsVeil: await loadCut('daily-girls-veil'),
  dailyBoysShirt: await loadCut('daily-boys-shirt'),
  dailyBoysTrouser: await loadCut('daily-boys-trouser'),
  sweater: await loadCut('sweater-unisex'),
  socksDaily: await loadCut('socks-green-orange'),
  socksSports: await loadCut('socks-sports-white-black'),
  weekendGirlsDress: await loadCut('weekend-girls-dress'),
  weekendGirlsVeil: await loadCut('weekend-girls-veil'),
  weekendBoysShirt: await loadCut('weekend-boys-shirt'),
  weekendBoysTrouser: await loadCut('weekend-boys-trouser'),
  sportsGirlsVeil: await loadCut('sports-girls-veil'),
  sportsGirlsSkirtTrouser: await loadCut('sports-girls-skirt-trouser'),
  sportsBoysTrouser: await loadCut('sports-boys-trouser'),
  kufiWhite: kufiWhitePng,
  kufiBlack: kufiBlackPng,
  tahBoysIvory: kanzuIvoryPng,
  tahBoysEmerald: kanzuEmeraldPng,
  tahBoysWhite: kanzuWhitePng,
  tahGirlsEmeraldIvory: await loadCut('tahfeedh-girls-emerald-ivory'),
  tahGirlsObsidianEmerald: await loadCut('tahfeedh-girls-obsidian-emerald'),
};
for (const h of ['jidah', 'madiinah', 'makkah', 'riyadh']) {
  C[`sports_${h}_girl`] = await loadCut(`sports-${h}-girls-front`);
  C[`sports_${h}_boy`] = await loadCut(`sports-${h}-boys-front`);
}

const dgdMeta = await sharp(C.dailyGirlsDress).metadata();
const dailyGirlsSkirtOnly = await sharp(C.dailyGirlsDress)
  .extract({
    left: Math.round(dgdMeta.width * 0.14),
    top: Math.round(dgdMeta.height * 0.36),
    width: Math.round(dgdMeta.width * 0.72),
    height: dgdMeta.height - Math.round(dgdMeta.height * 0.36),
  })
  .png().toBuffer();

const dbsMeta = await sharp(C.dailyBoysShirt).metadata();
const boysOrangeCollarOnly = await sharp(C.dailyBoysShirt)
  .extract({
    left: Math.round(dbsMeta.width * 0.28),
    top: 0,
    width: Math.round(dbsMeta.width * 0.44),
    height: Math.round(dbsMeta.height * 0.34),
  })
  .png().toBuffer();

async function buildMannequinLook(gender, age, setKey, outFile) {
  const W = 720, H = 960;
  const isYoung = age === 'young';
  const s = isYoung ? 0.90 : 1.0;
  const yShift = isYoung ? 48 : 0;

  let mode = 'boy-short';
  if (gender === 'girl') {
    mode = setKey.startsWith('tahfeedh') || setKey === 'weekend' ? 'girl-abaya' : 'girl-veiled';
  } else {
    mode = setKey.startsWith('tahfeedh') || setKey.startsWith('sweater') ? 'boy-long' : 'boy-short';
  }

  const layers = [{ input: bgMap[`${age}-${mode}`], left: 0, top: 0 }];

  async function place(buf, maxW, maxH, centerX, topY) {
    const b = await sharp(buf).resize(Math.round(maxW * s), Math.round(maxH * s), { fit: 'inside' }).png().toBuffer();
    const m = await sharp(b).metadata();
    layers.push({
      input: b,
      left: Math.round(centerX - m.width / 2),
      top: Math.round(topY * s + yShift),
    });
  }

  if (setKey === 'daily' || setKey === 'daily-blackcap') {
    if (gender === 'girl') {
      await place(C.socksDaily, 152, 192, W / 2 + 4, 668);
      await place(leatherShoesPng, 224, 96, W / 2, 790);
      await place(C.dailyGirlsDress, 430, 560, W / 2, 196);
      await place(C.dailyGirlsVeil, 298, 292, W / 2, 54);
    } else {
      await place(C.socksDaily, 145, 185, W / 2 + 6, 680);
      await place(leatherShoesPng, 224, 96, W / 2, 792);
      await place(C.dailyBoysTrouser, 292, 442, W / 2, 388);
      await place(C.dailyBoysShirt, 368, 368, W / 2, 174);
      await place(setKey === 'daily-blackcap' ? C.kufiBlack : C.kufiWhite, 92, 72, W / 2, 62);
    }
  } else if (setKey === 'sweater' || setKey === 'sweater-blackcap') {
    if (gender === 'girl') {
      await place(C.socksDaily, 152, 192, W / 2 + 4, 670);
      await place(leatherShoesPng, 224, 96, W / 2, 792);
      await place(dailyGirlsSkirtOnly, 330, 390, W / 2, 392);
      await place(C.sweater, 395, 355, W / 2, 188);
      await place(C.dailyGirlsVeil, 290, 280, W / 2, 54);
    } else {
      await place(C.socksDaily, 145, 185, W / 2 + 6, 680);
      await place(leatherShoesPng, 224, 96, W / 2, 792);
      await place(C.dailyBoysTrouser, 292, 442, W / 2, 390);
      await place(boysOrangeCollarOnly, 148, 120, W / 2, 174);
      await place(C.sweater, 395, 365, W / 2, 184);
      await place(setKey === 'sweater-blackcap' ? C.kufiBlack : C.kufiWhite, 92, 72, W / 2, 62);
    }
  } else if (setKey.startsWith('sports-')) {
    const house = setKey.replace('sports-', '');
    if (gender === 'girl') {
      await place(C.socksSports, 145, 185, W / 2 + 4, 672);
      await place(sneakersPng, 228, 96, W / 2, 792);
      await place(C.sportsGirlsSkirtTrouser, 355, 435, W / 2, 376);
      await place(C[`sports_${house}_girl`], 395, 320, W / 2, 176);
      await place(C.sportsGirlsVeil, 278, 268, W / 2, 50);
    } else {
      await place(C.socksSports, 145, 185, W / 2 + 6, 676);
      await place(sneakersPng, 228, 96, W / 2, 792);
      await place(C.sportsBoysTrouser, 300, 425, W / 2, 386);
      await place(C[`sports_${house}_boy`], 370, 345, W / 2, 166);
    }
  } else if (setKey === 'weekend' || setKey === 'weekend-blackcap') {
    if (gender === 'girl') {
      await place(C.socksDaily, 148, 185, W / 2 + 4, 672);
      await place(leatherShoesPng, 220, 94, W / 2, 792);
      await place(C.weekendGirlsDress, 470, 665, W / 2, 186);
      await place(C.weekendGirlsVeil, 292, 286, W / 2, 52);
    } else {
      await place(C.socksDaily, 145, 185, W / 2 + 6, 680);
      await place(leatherShoesPng, 224, 96, W / 2, 792);
      await place(C.weekendBoysTrouser, 295, 445, W / 2, 390);
      await place(C.weekendBoysShirt, 368, 358, W / 2, 172);
      await place(setKey === 'weekend-blackcap' ? C.kufiBlack : C.kufiWhite, 92, 72, W / 2, 62);
    }
  } else if (setKey.startsWith('tahfeedh')) {
    await place(leatherShoesPng, 222, 94, W / 2, 796);
    if (gender === 'girl') {
      // Trim transparent margins first so full modest ankle-length Sharia & Jilbab flows seamlessly down to black leather shoes!
      const gBuf = setKey === 'tahfeedh-obsidian' ? C.tahGirlsObsidianEmerald : C.tahGirlsEmeraldIvory;
      const gTrim = await sharp(gBuf).trim({ threshold: 10 }).png().toBuffer();
      const gResized = await sharp(gTrim)
        .resize(Math.round(520 * s), Math.round(770 * s), { fit: 'inside' })
        .png()
        .toBuffer();
      const gm = await sharp(gResized).metadata();
      layers.push({
        input: gResized,
        left: Math.round(W / 2 - gm.width / 2),
        top: Math.round(58 * s + yShift),
      });
    } else {
      const kBuf =
        setKey === 'tahfeedh-emerald'
          ? C.tahBoysEmerald
          : setKey === 'tahfeedh-white'
          ? C.tahBoysWhite
          : C.tahBoysIvory;
      const capBuf = setKey === 'tahfeedh-emerald' ? C.kufiBlack : C.kufiWhite;
      await place(kBuf, 540, 692, W / 2, 158);
      await place(capBuf, 92, 72, W / 2, 62);
    }
  }

  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 246, g: 245, b: 241, alpha: 1 } } })
    .composite(layers)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_MOD, outFile));
}

const GIRL_SETS = [
  'daily', 'sweater',
  'sports-jidah', 'sports-madiinah', 'sports-makkah', 'sports-riyadh',
  'weekend',
  'tahfeedh', 'tahfeedh-emerald-ivory', 'tahfeedh-obsidian',
];
const BOY_SETS = [
  'daily', 'daily-blackcap',
  'sweater', 'sweater-blackcap',
  'sports-jidah', 'sports-madiinah', 'sports-makkah', 'sports-riyadh',
  'weekend', 'weekend-blackcap',
  'tahfeedh', 'tahfeedh-ivory', 'tahfeedh-emerald', 'tahfeedh-white',
];

let count = 0;
for (const age of ['young', 'senior']) {
  for (const s of GIRL_SETS) { await buildMannequinLook('girl', age, s, `girl-${age}-${s}.webp`); count++; }
  for (const s of BOY_SETS) { await buildMannequinLook('boy', age, s, `boy-${age}-${s}.webp`); count++; }
}
console.log(`Rebuilt ${count} spotless luxury atelier mannequin looks!`);

const newCutNames = [
  'boys-kufi-white', 'boys-kufi-black',
  'tahfeedh-boys-ivory', 'tahfeedh-boys-emerald', 'tahfeedh-boys-white',
  'tahfeedh-girls-emerald-ivory', 'tahfeedh-girls-obsidian-emerald',
];
const cComps = [];
for (let i = 0; i < newCutNames.length; i++) {
  const b = await sharp(path.join(OUT_CUT, `${newCutNames[i]}.webp`)).resize(240, 290, { fit: 'inside' }).png().toBuffer();
  const m = await sharp(b).metadata();
  const col = i % 4, row = Math.floor(i / 4);
  cComps.push({ input: b, left: col * 260 + Math.round((260 - m.width) / 2), top: row * 330 + Math.round((300 - m.height) / 2) });
  const lbl = Buffer.from(`<svg width="260" height="26"><rect width="260" height="26" fill="#ECE9E2"/><text x="8" y="17" font-family="Arial" font-size="11" font-weight="bold" fill="#0D2618">${newCutNames[i]}</text></svg>`);
  cComps.push({ input: lbl, left: col * 260, top: row * 330 + 304 });
}
await sharp({ create: { width: 4 * 260, height: 2 * 330, channels: 4, background: { r: 246, g: 245, b: 242, alpha: 1 } } })
  .composite(cComps).jpeg({ quality: 92 }).toFile(`${SCRATCH}/new-branded-pieces.jpg`);

const sampleLooks = [
  'boy-young-daily.webp', 'girl-senior-sweater.webp',
  'girl-young-sports-jidah.webp', 'boy-senior-sports-jidah.webp',
  'boy-senior-tahfeedh-ivory.webp', 'boy-senior-tahfeedh-emerald.webp',
  'girl-senior-tahfeedh-emerald-ivory.webp', 'girl-senior-tahfeedh-obsidian.webp',
];
const lComps = [];
for (let i = 0; i < sampleLooks.length; i++) {
  const b = await sharp(path.join(OUT_MOD, sampleLooks[i])).resize(270, 360).png().toBuffer();
  const col = i % 4, row = Math.floor(i / 4);
  lComps.push({ input: b, left: col * 280 + 5, top: row * 370 + 5 });
}
await sharp({ create: { width: 4 * 280, height: 2 * 370, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
  .composite(lComps).jpeg({ quality: 92 }).toFile(`${SCRATCH}/atelier-mannequin-sheet.jpg`);

await browser.close();
