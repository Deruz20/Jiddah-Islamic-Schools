// Builds the Jiddah brand system from the school's own crest (JIDDA ISLAMIC.pdf, vectorised with pdftocairo).
// Outputs:
//   public/brand/crest.svg                CSS-recolourable <symbol id="crest"> sprite
//   public/brand/favicon.svg (+ PNG/ICO)  Multi-resolution browser tab & mobile touch icons
//   public/brand/jiddah-crest*.svg        Static crest colourways (emerald, forest, gold)
//   public/images/logo.svg & logo-stuck.svg  Monumental 2.26:1 Bishop Foley-proportioned architectural lockups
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
const defs = head.slice(head.indexOf('<defs>') + 6);
let body = tail.replace('</svg>', '').trim();

const GREEN = 'rgb(3.49884%, 59.599304%, 27.799988%)';
const WHITE = 'rgb(100%, 100%, 100%)';
const BLACK = 'rgb(0%, 0%, 0%)';
const esc = (s) => s.replace(/[()%,.]/g, '\\$&');
const tag = (cls) => (m) =>
  m.replace(/fill="[^"]*"/, `class="${cls}"`).replace(/ fill-opacity="1"/, '').replace(/ fill-rule="nonzero"/, '');

body = body.replace(new RegExp(`<path[^>]*fill="${esc(BLACK)}"[^>]*/>\\s*`, 'g'), '');
body = body
  .replace(new RegExp(`<path[^>]*fill="${esc(GREEN)}"[^>]*/>`, 'g'), tag('ca'))
  .replace(new RegExp(`<path[^>]*fill="${esc(WHITE)}"[^>]*/>`, 'g'), tag('cw'))
  .replace(new RegExp(`<g fill="${esc(WHITE)}" fill-opacity="1">`, 'g'), '<g class="cw">');

const VB = '272 164 606 762';
const BRAND_GREEN = '#099847';

// 1. Sprite + static crest colourways
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style>.ca{fill:var(--cr-a,#099847)}.cw{fill:var(--cr-w,#fff)}</style><symbol id="crest" viewBox="${VB}"><defs>${defs}</defs>${body}</symbol></svg>`;
fs.writeFileSync(path.join(OUT, 'crest.svg'), sprite);

const crestStatic = (a, w, { pad = 0, title = 'Jiddah Islamic Schools' } = {}) => {
  const [vx, vy, vw, vh] = VB.split(' ').map(Number);
  // For square favicons, frame cleanly in a square canvas centered horizontally
  const box = pad
    ? `${vx - (vh - vw) / 2 - pad} ${vy - pad} ${vh + pad * 2} ${vh + pad * 2}`
    : VB;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${box}" role="img" aria-label="${title}"><style>.ca{fill:${a}}.cw{fill:${w}}</style><defs>${defs}</defs>${body}</svg>`;
};

const favSvgPath = path.join(OUT, 'favicon.svg');
fs.writeFileSync(favSvgPath, crestStatic(BRAND_GREEN, '#ffffff', { pad: 22 }));
fs.writeFileSync(path.join(OUT, 'jiddah-crest.svg'), crestStatic(BRAND_GREEN, '#ffffff'));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-forest.svg'), crestStatic('#0A2819', '#ffffff'));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-light.svg'), crestStatic('#F2B830', '#ffffff'));

// Rasterize multi-resolution PNG + ICO favicons for crisp browser tabs & Apple touch icons
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', '-b', '#0A2819', favSvgPath, '-o', path.join(OUT, 'apple-touch-icon.png')]);
execFileSync('rsvg-convert', ['-w', '32', '-h', '32', favSvgPath, '-o', path.join(OUT, 'favicon-32x32.png')]);
execFileSync('rsvg-convert', ['-w', '16', '-h', '16', favSvgPath, '-o', path.join(OUT, 'favicon-16x16.png')]);
execFileSync('convert', [path.join(OUT, 'favicon-32x32.png'), path.join(OUT, 'favicon-16x16.png'), path.join(PUB, 'favicon.ico')]);

// 2. Monumental 2.26:1 Architectural Logo Lockups (matches Bishop Foley's 277x140 gravity + smooth CSS scroll shrink)
const W = 330;
const H = 146;
const fontBold = fs.readFileSync('public/fonts/5720418/899ea844-d2fe-40af-890e-71ab863c3b0c.woff2').toString('base64');
const fontSans = fs.readFileSync('public/fonts/museo-sans/museo-sans-7.woff2').toString('base64');

const lockup = ({ crestA, crestW, titleColor, islamicColor, beamColor, subColor }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Jiddah Islamic Nursery and Primary School">
<style>
@font-face{font-family:JL;src:url(data:font/woff2;base64,${fontBold}) format("woff2");font-weight:700}
@font-face{font-family:MS;src:url(data:font/woff2;base64,${fontSans}) format("woff2");font-weight:700}
.ca{fill:${crestA}} .cw{fill:${crestW}}
.t1{font:700 42px/1 JL,Georgia,serif;fill:${titleColor};letter-spacing:1.6px}
.t2{font:700 16.2px/1 JL,Georgia,serif;fill:${islamicColor};letter-spacing:2.3px}
.t3{font:700 9.1px/1 MS,sans-serif;fill:${subColor};letter-spacing:1.55px}
</style>
<defs>${defs}</defs>
<svg x="2" y="4" width="108" height="136" viewBox="${VB}">${body}</svg>
<path d="M118 20 C186 24 254 24 322 20 L322 25.5 C254 27.6 186 27.6 118 25.5 Z" fill="${beamColor}"/>
<text class="t1" x="220" y="67" text-anchor="middle">JIDDAH</text>
<text class="t2" x="220" y="90" text-anchor="middle">ISLAMIC SCHOOLS</text>
<path d="M118 100 C186 98 254 98 322 100 L322 105.5 C254 102.5 186 102.5 118 105.5 Z" fill="${beamColor}"/>
<text class="t3" x="220" y="126" text-anchor="middle">NURSERY · PRIMARY · TAHFEEDH</text>
</svg>`;

// Unscrolled dark-hero state: real emerald/white crest + pure white JIDDAH + gold ISLAMIC SCHOOLS + gold arched beams + warm orange subtitle
fs.writeFileSync(
  path.join(IMG, 'logo.svg'),
  lockup({
    crestA: '#0CA350',
    crestW: '#FFFFFF',
    titleColor: '#FFFFFF',
    islamicColor: '#F2B830',
    beamColor: '#F2B830',
    subColor: '#F59B42',
  })
);

// Scrolled white sticky bar state: emerald/white crest + obsidian JIDDAH + emerald ISLAMIC SCHOOLS + amber-orange beams & subtitle
fs.writeFileSync(
  path.join(IMG, 'logo-stuck.svg'),
  lockup({
    crestA: BRAND_GREEN,
    crestW: '#FFFFFF',
    titleColor: '#0A2819',
    islamicColor: BRAND_GREEN,
    beamColor: '#E57217',
    subColor: '#E57217',
  })
);

console.log('Brand lockups & favicons built cleanly:', { W, H, aspect: (W / H).toFixed(2) });
