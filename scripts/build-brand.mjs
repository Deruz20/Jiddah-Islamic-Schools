// Builds crisp SVG, multi-res PNG & ICO favicons + static fallback crest SVGs + clean UNEB footer seal
// directly from Claude's precision heraldic vector (/home/hassan-hatim/Downloads/files (3)/jiddah-logo.svg).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const CLAUDE_SVG = '/home/hassan-hatim/Downloads/files (3)/jiddah-logo.svg';
const OUT = path.resolve('public/brand');
const IMG = path.resolve('public/images');
const PUB = path.resolve('public');
fs.mkdirSync(OUT, { recursive: true });

let raw = fs.readFileSync(CLAUDE_SVG, 'utf8');
// Strip C2PA provenance XML block so clean production SVG stays lightweight (<35KB)
raw = raw.replace(/<metadata>[\s\S]*?<\/metadata>/, '');

const buildVariant = (color, bgTile = null) => {
  const tile = bgTile
    ? `<rect x="240" y="132" width="670" height="824" rx="132" fill="${bgTile}" stroke="#F2B830" stroke-width="18"/>`
    : '';
  let svg = raw
    .replace('viewBox="268.5 160.5 612.5 767.5"', 'viewBox="226 118 698 852"')
    .replace('fill:var(--jd-color,currentColor)', `fill:${color}`)
    .replace('stroke:var(--jd-color,currentColor);stroke-width:var(--jd-line,6px)', `stroke:${color};stroke-width:7px`);
  if (tile) {
    svg = svg.replace('</defs>', `</defs>\n${tile}`);
  }
  return svg;
};

// 1. Standalone static vector crests matching jiddah-logo-on-backgrounds.png
fs.writeFileSync(path.join(OUT, 'jiddah-crest.svg'), buildVariant('#099847'));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-forest.svg'), buildVariant('#0A2819'));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-light.svg'), buildVariant('#F2B830'));

// 2. Iconic square favicon (deep emerald tile + burnished gold frame + clean high-contrast white crest/emblem!)
// Notice: at 16px/32px, a filled forest-emerald badge with crisp white crescent/star/shield stays legible!
const faviconTileSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Jiddah Islamic Schools">
  <rect x="2" y="2" width="60" height="60" rx="14" fill="#098A42" stroke="#F2B830" stroke-width="3.5"/>
  <path d="M32,10 C38,14 44,15 50,14 L54,20 C51,26 52,33 53,41 C54,49 49,54 32,57 C15,54 10,49 11,41 C12,33 13,26 10,20 L14,14 C20,15 26,14 32,10 Z" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M35.5,21 A10.5,10.5 0 1,0 35.5,40.5 A8.2,8.2 0 1,1 35.5,21 Z" fill="#FFFFFF"/>
  <polygon points="34.5,25.2 36,29 40,29.2 36.8,31.6 38,35.4 34.5,33.1 31,35.4 32.2,31.6 29,29.2 33,29" fill="#F2B830"/>
  <path d="M21,44.5 Q26.5,42 32,45.5 Q37.5,42 43,44.5 L43,47.8 Q37.5,45.2 32,48.6 Q26.5,45.2 21,47.8 Z" fill="#E57217"/>
</svg>`;

const favPath = path.join(OUT, 'favicon.svg');
fs.writeFileSync(favPath, faviconTileSvg);
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', favPath, '-o', path.join(OUT, 'apple-touch-icon.png')]);
execFileSync('rsvg-convert', ['-w', '32', '-h', '32', favPath, '-o', path.join(OUT, 'favicon-32x32.png')]);
execFileSync('rsvg-convert', ['-w', '16', '-h', '16', favPath, '-o', path.join(OUT, 'favicon-16x16.png')]);
execFileSync('convert', [path.join(OUT, 'favicon-32x32.png'), path.join(OUT, 'favicon-16x16.png'), path.join(PUB, 'favicon.ico')]);

// 3. Clean Monochrome White + Subtle Gold UNEB/MoES Footer Seal matching Bishop Foley NCEA_logo2.png (207x120)
const accreditationSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 216 112" width="216" height="112" role="img" aria-label="UNEB, MoES and UMEA Accredited Institution">
  <rect x="2" y="2" width="212" height="108" rx="4" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
  <circle cx="34" cy="40" r="19" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  <path d="M39 27 A13 13 0 1 0 39 53 A10 10 0 1 1 39 27 Z" fill="#FFFFFF"/>
  <polygon points="38,34 39.4,37.8 43.4,38 40.2,40.4 41.3,44.2 38,42 34.7,44.2 35.8,40.4 32.6,38 36.6,37.8" fill="#F2B830"/>
  <text x="64" y="37" fill="#FFFFFF" font-family="Georgia,serif" font-weight="700" font-size="21" letter-spacing="1.2">UNEB · MoES</text>
  <text x="65" y="54" fill="rgba(255,255,255,0.85)" font-family="Arial,sans-serif" font-weight="700" font-size="9.5" letter-spacing="1.8">UMEA &amp; IPLE CENTRE</text>
  <line x1="16" y1="68" x2="200" y2="68" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
  <text x="108" y="85" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="700" font-size="8.8" letter-spacing="1.1">DUAL NATIONAL &amp; ISLAMIC CURRICULUM</text>
  <text x="108" y="99" text-anchor="middle" fill="rgba(255,255,255,0.72)" font-family="Arial,sans-serif" font-weight="600" font-size="7.8" letter-spacing="1.4">NSAGGU · WAKISO DISTRICT · UGANDA</text>
</svg>`;
fs.writeFileSync(path.join(IMG, 'accreditation-badge.svg'), accreditationSvg);

console.log('Rebuilt crisp Claude-crest static variants, favicons & clean UNEB accreditation seal!');
