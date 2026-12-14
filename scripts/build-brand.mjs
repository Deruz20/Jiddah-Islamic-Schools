// Builds the Jiddah Islamic Schools enterprise brand system from the authentic school crest
// (design/brand/JIDDAH-crest-original.pdf -> design/brand/jiddah-crest-source.svg).
//
// Outputs:
//   public/brand/jiddah-crest.svg         Full-color dimensional heraldic crest (gradients, gold trim, 3D ribbon)
//   public/brand/jiddah-crest-light.svg   Gold & emerald heritage footer crest
//   public/brand/jiddah-crest-forest.svg  Monochrome forest crest
//   public/brand/crest.svg                CSS-recolourable <symbol id="crest"> sprite
//   public/brand/favicon.svg (+ PNG/ICO)  Crisp iconic heraldic shield favicon legible at 16px, 32px & 180px
//   public/images/logo.svg                Monumental 2.33:1 hero lockup (dark backdrop)
//   public/images/logo-stuck.svg          Identical-geometry sticky lockup (white backdrop)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SRC = path.resolve('design/brand/jiddah-crest-source.svg');
const OUT = path.resolve('public/brand');
const IMG = path.resolve('public/images');
const PUB = path.resolve('public');
fs.mkdirSync(OUT, { recursive: true });

const raw = fs.readFileSync(SRC, 'utf8');
const [head, tail] = raw.split('</defs>');
const sourceDefs = head.slice(head.indexOf('<defs>') + 6);
let rawBody = tail.replace('</svg>', '').trim();

const GREEN = 'rgb(3.49884%, 59.599304%, 27.799988%)';
const WHITE = 'rgb(100%, 100%, 100%)';
const BLACK = 'rgb(0%, 0%, 0%)';
const esc = (s) => s.replace(/[()%,.]/g, '\\$&');

// Remove PDF black hairline artifacts behind the open book pages
const cleanRaw = rawBody.replace(new RegExp(`<path[^>]*fill="${esc(BLACK)}"[^>]*/>\\s*`, 'g'), '');

// Classify every semantic vector layer of the authentic crest while preserving exact path coordinates
let pathIdx = 0;
let gIdx = 0;
const semanticBody = cleanRaw
  .replace(/<path\b[^>]*>/g, (m) => {
    const idx = pathIdx++;
    // Path indices after stripping the 6 black shadow paths:
    // 0: outer shield rim (green)
    // 1: inner border trim (white -> gold trim)
    // 2: main inner shield field (green -> velvet emerald gradient)
    // 3..8: open book / Qur'an pages (white -> ivory pages)
    // 9: inner heraldic mini-shield (white -> pearl sheen)
    // 10: crescent moon (green -> royal emerald)
    // 11: 5-point star (green -> burnished gold)
    // 12: fountain pen / Qalam (green -> amber-orange/gold)
    // 13: bottom motto ribbon center (green -> deep emerald ribbon)
    // 14..15: ribbon swallowtail folds (green -> shaded deep forest)
    let cls = 'cr-field';
    if (idx === 0) cls = 'cr-rim';
    else if (idx === 1) cls = 'cr-trim';
    else if (idx === 2) cls = 'cr-field';
    else if (idx >= 3 && idx <= 8) cls = 'cr-book';
    else if (idx === 9) cls = 'cr-inner-shield';
    else if (idx === 10) cls = 'cr-crescent';
    else if (idx === 11) cls = 'cr-star';
    else if (idx === 12) cls = 'cr-pen';
    else if (idx === 13) cls = 'cr-ribbon';
    else if (idx === 14 || idx === 15) cls = 'cr-ribbon-fold';

    return m
      .replace(/fill="[^"]*"/, `class="${cls}"`)
      .replace(/ fill-opacity="1"/, '')
      .replace(/ fill-rule="nonzero"/, '');
  })
  .replace(new RegExp(`<g fill="${esc(WHITE)}" fill-opacity="1">`, 'g'), () => {
    const idx = gIdx++;
    // 0..14: "JIDDAH ISLAMIC / NUR.& PRI." arched text
    // 15..44: "Strive For Life And Here After" ribbon motto
    return idx < 15 ? '<g class="cr-title-text">' : '<g class="cr-motto-text">';
  });

// Simple 2-class body for CSS sprite
const spriteBody = cleanRaw
  .replace(new RegExp(`<path[^>]*fill="${esc(GREEN)}"[^>]*/>`, 'g'), (m) =>
    m.replace(/fill="[^"]*"/, 'class="ca"').replace(/ fill-opacity="1"/, '').replace(/ fill-rule="nonzero"/, '')
  )
  .replace(new RegExp(`<path[^>]*fill="${esc(WHITE)}"[^>]*/>`, 'g'), (m) =>
    m.replace(/fill="[^"]*"/, 'class="cw"').replace(/ fill-opacity="1"/, '').replace(/ fill-rule="nonzero"/, '')
  )
  .replace(new RegExp(`<g fill="${esc(WHITE)}" fill-opacity="1">`, 'g'), '<g class="cw">');

const VB = '266 158 618 774';

// Shared rich metallic & emerald gradient definitions (parameterised by prefix so multiple SVGs never collide)
function heraldicDefs(p = 'g', mode = 'full') {
  if (mode === 'gold') {
    return `
    <linearGradient id="${p}Rim" x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stop-color="#FFE99E"/>
      <stop offset="50%" stop-color="#F2B830"/>
      <stop offset="100%" stop-color="#B97B08"/>
    </linearGradient>
    <linearGradient id="${p}Trim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0C4929"/>
      <stop offset="100%" stop-color="#062415"/>
    </linearGradient>
    <linearGradient id="${p}Field" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#F7C948"/>
      <stop offset="55%" stop-color="#E5A81F"/>
      <stop offset="100%" stop-color="#B87A09"/>
    </linearGradient>
    <linearGradient id="${p}Shield" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFF7E2"/>
    </linearGradient>
    <linearGradient id="${p}Cres" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F8B45"/>
      <stop offset="100%" stop-color="#064522"/>
    </linearGradient>
    <linearGradient id="${p}Star" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59B38"/>
      <stop offset="100%" stop-color="#D4600C"/>
    </linearGradient>
    <linearGradient id="${p}Pen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F8B45"/>
      <stop offset="100%" stop-color="#064522"/>
    </linearGradient>
    <linearGradient id="${p}Rib" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D18E0E"/>
      <stop offset="50%" stop-color="#F5C33B"/>
      <stop offset="100%" stop-color="#C2810A"/>
    </linearGradient>
    <linearGradient id="${p}Fold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9A6406"/>
      <stop offset="100%" stop-color="#704703"/>
    </linearGradient>`;
  }

  return `
  <linearGradient id="${p}Rim" x1="15%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#17C462"/>
    <stop offset="48%" stop-color="#099847"/>
    <stop offset="100%" stop-color="#055C2B"/>
  </linearGradient>
  <linearGradient id="${p}Trim" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FFF0B3"/>
    <stop offset="45%" stop-color="#F2B830"/>
    <stop offset="100%" stop-color="#C4860A"/>
  </linearGradient>
  <linearGradient id="${p}Field" x1="20%" y1="0%" x2="80%" y2="100%">
    <stop offset="0%" stop-color="#0EA851"/>
    <stop offset="52%" stop-color="#087E3B"/>
    <stop offset="100%" stop-color="#044A23"/>
  </linearGradient>
  <linearGradient id="${p}Shield" x1="50%" y1="0%" x2="50%" y2="100%">
    <stop offset="0%" stop-color="#FFFFFF"/>
    <stop offset="100%" stop-color="#EEF6F1"/>
  </linearGradient>
  <linearGradient id="${p}Cres" x1="10%" y1="0%" x2="90%" y2="100%">
    <stop offset="0%" stop-color="#11B057"/>
    <stop offset="100%" stop-color="#065E2C"/>
  </linearGradient>
  <linearGradient id="${p}Star" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FFE17D"/>
    <stop offset="55%" stop-color="#F2B830"/>
    <stop offset="100%" stop-color="#D97B0C"/>
  </linearGradient>
  <linearGradient id="${p}Pen" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FF9C3E"/>
    <stop offset="55%" stop-color="#E57217"/>
    <stop offset="100%" stop-color="#B04D08"/>
  </linearGradient>
  <linearGradient id="${p}Rib" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#065B2A"/>
    <stop offset="50%" stop-color="#0C9E4C"/>
    <stop offset="100%" stop-color="#065B2A"/>
  </linearGradient>
  <linearGradient id="${p}Fold" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#054520"/>
    <stop offset="100%" stop-color="#032C14"/>
  </linearGradient>`;
}

function heraldicStyles(p = 'g', mode = 'full') {
  const titleFill = mode === 'gold' ? '#072214' : '#FFFFFF';
  const mottoFill = mode === 'gold' ? '#072214' : '#FFF8E1';
  const bookFill = mode === 'gold' ? '#FFF8E4' : '#FFFDF7';
  const rimStroke = mode === 'gold' ? '#FFF0B5' : '#F2B830';
  return `
  .cr-rim{fill:url(#${p}Rim);stroke:${rimStroke};stroke-width:6;stroke-linejoin:round}
  .cr-trim{fill:url(#${p}Trim)}
  .cr-field{fill:url(#${p}Field)}
  .cr-inner-shield{fill:url(#${p}Shield);stroke:#D7A325;stroke-width:4}
  .cr-book{fill:${bookFill}}
  .cr-crescent{fill:url(#${p}Cres)}
  .cr-star{fill:url(#${p}Star)}
  .cr-pen{fill:url(#${p}Pen)}
  .cr-ribbon{fill:url(#${p}Rib);stroke:${rimStroke};stroke-width:4;stroke-linejoin:round}
  .cr-ribbon-fold{fill:url(#${p}Fold);stroke:${rimStroke};stroke-width:3;stroke-linejoin:round}
  .cr-title-text{fill:${titleFill}}
  .cr-motto-text{fill:${mottoFill}}`;
}

// 1. Sprite + Dimensional Crest Colourways
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style>.ca{fill:var(--cr-a,#099847)}.cw{fill:var(--cr-w,#fff)}</style><symbol id="crest" viewBox="${VB}"><defs>${sourceDefs}</defs>${spriteBody}</symbol></svg>`;
fs.writeFileSync(path.join(OUT, 'crest.svg'), sprite);

const buildStandaloneCrest = (mode, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${VB}" role="img" aria-label="${title}">
<defs>
${heraldicDefs('c', mode)}
<filter id="crShadow" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#04150C" flood-opacity="0.28"/></filter>
${sourceDefs}
</defs>
<style>${heraldicStyles('c', mode)}</style>
<g filter="url(#crShadow)">${semanticBody}</g>
</svg>`;

fs.writeFileSync(path.join(OUT, 'jiddah-crest.svg'), buildStandaloneCrest('full', 'Jiddah Islamic Schools Crest'));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-light.svg'), buildStandaloneCrest('gold', 'Jiddah Islamic Schools Gold Crest'));

const crestForest = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${VB}" role="img" aria-label="Jiddah Islamic Schools Crest"><style>.ca{fill:#0A2819}.cw{fill:#FFFFFF}</style><defs>${sourceDefs}</defs>${spriteBody}</svg>`;
fs.writeFileSync(path.join(OUT, 'jiddah-crest-forest.svg'), crestForest);

// 2. Purpose-Built Iconic Heraldic Favicon (ultra-crisp at 16x16, 32x32, and 180x180!)
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Jiddah Islamic Schools">
<defs>
  <linearGradient id="fbBg" x1="12%" y1="0%" x2="88%" y2="100%">
    <stop offset="0%" stop-color="#14B85B"/>
    <stop offset="52%" stop-color="#098840"/>
    <stop offset="100%" stop-color="#054722"/>
  </linearGradient>
  <linearGradient id="fbGold" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FFF0A8"/>
    <stop offset="50%" stop-color="#F2B830"/>
    <stop offset="100%" stop-color="#C28109"/>
  </linearGradient>
  <linearGradient id="fbOrange" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FFA54C"/>
    <stop offset="100%" stop-color="#E57217"/>
  </linearGradient>
</defs>
<!-- Heraldic rounded badge with metallic gold border -->
<rect x="2.5" y="2.5" width="59" height="59" rx="14" fill="url(#fbBg)" stroke="url(#fbGold)" stroke-width="3.6"/>
<rect x="7" y="7" width="50" height="50" rx="10" fill="none" stroke="rgba(255,244,200,0.28)" stroke-width="1"/>
<!-- Bold white Crescent -->
<path d="M37.5 16.5 A13.5 13.5 0 1 0 37.5 41.5 A10.6 10.6 0 1 1 37.5 16.5 Z" fill="#FFFFFF"/>
<!-- Radiant Gold 5-point Star -->
<polygon points="36.5,21.5 38.4,26.6 43.8,26.8 39.5,30.1 41.0,35.3 36.5,32.2 32.0,35.3 33.5,30.1 29.2,26.8 34.6,26.6" fill="url(#fbGold)"/>
<!-- Open Qur'an / Book chevron accent at base -->
<path d="M16 46.5 Q24 43 32 47.5 Q40 43 48 46.5 L48 50.5 Q40 47.2 32 51.5 Q24 47.2 16 50.5 Z" fill="url(#fbOrange)"/>
</svg>`;

const favSvgPath = path.join(OUT, 'favicon.svg');
fs.writeFileSync(favSvgPath, faviconSvg);
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', favSvgPath, '-o', path.join(OUT, 'apple-touch-icon.png')]);
execFileSync('rsvg-convert', ['-w', '32', '-h', '32', favSvgPath, '-o', path.join(OUT, 'favicon-32x32.png')]);
execFileSync('rsvg-convert', ['-w', '16', '-h', '16', favSvgPath, '-o', path.join(OUT, 'favicon-16x16.png')]);
execFileSync('convert', [path.join(OUT, 'favicon-32x32.png'), path.join(OUT, 'favicon-16x16.png'), path.join(PUB, 'favicon.ico')]);

// 3. Monumental Architectural Logo Lockups (344x146, 2.36:1 — precision gradients, diamond finials & identical scroll geometry)
const W = 344;
const H = 146;
const fontBold = fs.readFileSync('public/fonts/5720418/899ea844-d2fe-40af-890e-71ab863c3b0c.woff2').toString('base64');
const fontSans = fs.readFileSync('public/fonts/museo-sans/museo-sans-7.woff2').toString('base64');

function buildLockup(variant) {
  const isLight = variant === 'stuck';
  const p = isLight ? 'ls' : 'ld';

  const titleGrad = isLight
    ? `<linearGradient id="${p}Title" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0D3B23"/><stop offset="100%" stop-color="#061D11"/></linearGradient>`
    : `<linearGradient id="${p}Title" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E7F2EC"/></linearGradient>`;

  const islamicGrad = isLight
    ? `<linearGradient id="${p}Isl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#076B33"/><stop offset="50%" stop-color="#0CA04E"/><stop offset="100%" stop-color="#076B33"/></linearGradient>`
    : `<linearGradient id="${p}Isl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#E8A91D"/><stop offset="50%" stop-color="#FFE694"/><stop offset="100%" stop-color="#E8A91D"/></linearGradient>`;

  const beamGrad = isLight
    ? `<linearGradient id="${p}Beam" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#C95C09"/><stop offset="32%" stop-color="#E57217"/><stop offset="50%" stop-color="#F2B830"/><stop offset="68%" stop-color="#E57217"/><stop offset="100%" stop-color="#C95C09"/></linearGradient>`
    : `<linearGradient id="${p}Beam" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#C9880B"/><stop offset="30%" stop-color="#F2B830"/><stop offset="50%" stop-color="#FFF0AD"/><stop offset="70%" stop-color="#F2B830"/><stop offset="100%" stop-color="#C9880B"/></linearGradient>`;

  const subColor = isLight ? '#C95E0B' : '#FFA447';
  const dotColor = isLight ? '#099847' : '#F2B830';
  const textShadow = isLight
    ? `<filter id="${p}TxtSh"><feDropShadow dx="0" dy="1" stdDeviation="0.6" flood-color="#061A10" flood-opacity="0.12"/></filter>`
    : `<filter id="${p}TxtSh"><feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#03120A" flood-opacity="0.65"/></filter>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Jiddah Islamic Nursery and Primary School">
<style>
@font-face{font-family:JL;src:url(data:font/woff2;base64,${fontBold}) format("woff2");font-weight:700}
@font-face{font-family:MS;src:url(data:font/woff2;base64,${fontSans}) format("woff2");font-weight:700}
${heraldicStyles(p, 'full')}
.t1{font:700 43px/1 JL,Georgia,serif;fill:url(#${p}Title);letter-spacing:2.2px}
.t2{font:700 15.8px/1 JL,Georgia,serif;fill:url(#${p}Isl);letter-spacing:2.6px}
.t3{font:700 8.9px/1 MS,sans-serif;fill:${subColor};letter-spacing:1.65px}
</style>
<defs>
  ${heraldicDefs(p, 'full')}
  ${titleGrad}
  ${islamicGrad}
  ${beamGrad}
  ${textShadow}
  <filter id="${p}CrSh" x="-12%" y="-12%" width="124%" height="128%">
    <feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#03120A" flood-opacity="${isLight ? '0.18' : '0.48'}"/>
  </filter>
  ${sourceDefs}
</defs>

<!-- Dimensional Reconstructed Jiddah Heraldic Crest -->
<g filter="url(#${p}CrSh)">
  <svg x="2" y="3" width="112" height="140" viewBox="${VB}">${semanticBody}</svg>
</g>

<!-- Top Sculpted Tapered Gold/Amber Arch Beam + Diamond Finials -->
<path d="M126 21 C192 25.5 264 25.5 330 21 L330 25.8 C264 28.4 192 28.4 126 25.8 Z" fill="url(#${p}Beam)"/>
<polygon points="122,23.4 125.5,20.2 129,23.4 125.5,26.6" fill="url(#${p}Beam)"/>
<polygon points="327,23.4 330.5,20.2 334,23.4 330.5,26.6" fill="url(#${p}Beam)"/>

<!-- Monumental Wordmark -->
<g filter="url(#${p}TxtSh)">
  <text class="t1" x="228" y="68" text-anchor="middle">JIDDAH</text>
  <text class="t2" x="228" y="90.5" text-anchor="middle">ISLAMIC SCHOOLS</text>
</g>

<!-- Bottom Sculpted Tapered Beam + Diamond Finials -->
<path d="M126 101 C192 98.4 264 98.4 330 101 L330 105.8 C264 102.2 192 102.2 126 105.8 Z" fill="url(#${p}Beam)"/>
<polygon points="122,103.4 125.5,100.2 129,103.4 125.5,106.6" fill="url(#${p}Beam)"/>
<polygon points="327,103.4 330.5,100.2 334,103.4 330.5,106.6" fill="url(#${p}Beam)"/>

<!-- Subtitle with Heraldic Diamond Dividers -->
<text class="t3" x="228" y="126.5" text-anchor="middle">
  NURSERY <tspan fill="${dotColor}" font-size="7.5">◆</tspan> PRIMARY <tspan fill="${dotColor}" font-size="7.5">◆</tspan> TAHFEEDH
</text>
</svg>`;
}

fs.writeFileSync(path.join(IMG, 'logo.svg'), buildLockup('hero'));
fs.writeFileSync(path.join(IMG, 'logo-stuck.svg'), buildLockup('stuck'));

console.log('Precision brand crest, lockups & favicons built:', { W, H, aspect: (W / H).toFixed(2) });
