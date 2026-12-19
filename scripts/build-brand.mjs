// Builds the official Jiddah crest as a strict TWO-TONE mark (Jiddah Emerald + Ivory White),
// plus optical micro favicons, touch icon and the UNEB footer seal.
// Source geometry: src/data/royalCrest.json (traced from the school's original crest).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const royal = JSON.parse(fs.readFileSync(path.resolve('src/data/royalCrest.json'), 'utf8'));
const OUT = path.resolve('public/brand');
const IMG = path.resolve('public/images');
const PUB = path.resolve('public');
fs.mkdirSync(OUT, { recursive: true });

const EMERALD = '#0B6B38';
const IVORY = '#FBF7EA';
const FOREST = '#0F2E20';

// Palettes: shell = outer shield + ribbon, ring = pinstripe, field = inner shield, ink = emblems & arch lettering
const PALETTES = {
  // On white / light surfaces: emerald shell, ivory pinstripe
  'duo-light': { shell: EMERALD, ring: IVORY, field: EMERALD, ink: IVORY, ribbonText: IVORY },
  // On dark / photo surfaces: ivory shell, emerald pinstripe
  'duo-dark': { shell: IVORY, ring: EMERALD, field: EMERALD, ink: IVORY, ribbonText: EMERALD },
  // Single-ink stamp
  forest: { shell: FOREST, ring: '#FFFFFF', field: FOREST, ink: '#FFFFFF', ribbonText: '#FFFFFF' },
  white: { shell: '#FFFFFF', ring: 'none', field: 'none', ink: '#FFFFFF', ribbonText: 'none' },
};

const buildCrestSvg = ({ mode = 'duo-light', detailed = true, viewBox = royal.viewBox }) => {
  const p = PALETTES[mode];
  const isWhite = mode === 'white';
  const text = detailed
    ? `
  <g fill="${p.ink}">${royal.archTitlePaths.join('')}${royal.archSubPaths.join('')}</g>`
    : '';
  const ribbonText = detailed && !isWhite
    ? `
  <g fill="${p.ribbonText}">${royal.ribbonTextPaths.join('')}</g>`
    : '';
  const emblemTransform = detailed ? '' : 'translate(-135 -165) scale(1.24)';
  const bookTransform = detailed ? '' : 'translate(0 -18)';
  const glow = mode.startsWith('duo')
    ? `<defs><radialGradient id="g-${mode}" cx="50%" cy="86%" r="68%"><stop offset="0%" stop-color="#F28A2E" stop-opacity="0.42"/><stop offset="55%" stop-color="#F28A2E" stop-opacity="0.13"/><stop offset="100%" stop-color="#F28A2E" stop-opacity="0"/></radialGradient></defs>`
    : '';
  const glowPath = glow ? `<path fill="url(#g-${mode})" d="${royal.innerShield}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Jiddah Islamic Schools Official Crest">
  <title>Jiddah Islamic Schools Official Crest</title>${glow}
  <path fill="${isWhite ? 'none' : p.shell}" stroke="${p.shell}" stroke-width="${isWhite ? 14 : 8}" stroke-linejoin="round" d="${royal.outerShield}"/>
  ${isWhite ? '' : `<path fill="none" stroke="${p.ring}" stroke-width="${detailed ? 9 : 12}" stroke-linejoin="round" d="${royal.midShield}"/>
  <path fill="${p.field}" d="${royal.innerShield}"/>${glowPath}
  <path fill="none" stroke="${p.ring}" stroke-width="${detailed ? 7 : 10}" stroke-linejoin="round" d="${royal.innerShield}"/>`}
  <g fill="${p.ink}" transform="${bookTransform}">${royal.bookPages.map((d) => `<path d="${d}"/>`).join('')}</g>
  <g fill="${p.ink}" transform="${emblemTransform}"><path d="${royal.crescent}"/><path d="${royal.star}"/><path d="${royal.quill}"/></g>${text}
  <g fill="${p.shell}" stroke="${p.shell}" stroke-width="6" stroke-linejoin="round">${royal.ribbons.map((d) => `<path d="${d}"/>`).join('')}</g>${ribbonText}
</svg>`;
};

// 1. Standalone vector crests
const lightSvg = buildCrestSvg({ mode: 'duo-light' });
fs.writeFileSync(path.join(OUT, 'jiddah-crest.svg'), lightSvg);
fs.writeFileSync(path.join(OUT, 'crest.svg'), lightSvg);
fs.writeFileSync(path.join(OUT, 'jiddah-crest-light.svg'), buildCrestSvg({ mode: 'duo-dark' }));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-forest.svg'), buildCrestSvg({ mode: 'forest' }));
fs.writeFileSync(path.join(OUT, 'jiddah-crest-white.svg'), buildCrestSvg({ mode: 'white' }));

// 2. Optical micro favicon (no tiny lettering): emerald shell reads on light AND dark browser tabs
const favSvgPath = path.join(OUT, 'favicon.svg');
fs.writeFileSync(favSvgPath, buildCrestSvg({ mode: 'duo-light', detailed: false, viewBox: '240 140 668 808' }));
execFileSync('rsvg-convert', ['-w', '32', '-h', '32', favSvgPath, '-o', path.join(OUT, 'favicon-32x32.png')]);
execFileSync('rsvg-convert', ['-w', '16', '-h', '16', favSvgPath, '-o', path.join(OUT, 'favicon-16x16.png')]);
execFileSync('convert', [path.join(OUT, 'favicon-32x32.png'), path.join(OUT, 'favicon-16x16.png'), path.join(PUB, 'favicon.ico')]);

// 3. Apple touch icon: ivory-shell crest on a flat emerald squircle (two colours only)
const inner = buildCrestSvg({ mode: 'duo-dark' }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const appleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="38" fill="${EMERALD}"/>
  <g transform="translate(27.5 14.5) scale(0.194)"><g transform="translate(-252 -146)">${inner}</g></g>
</svg>`;
const appleTmp = '/tmp/jiddah-apple-touch.svg';
fs.writeFileSync(appleTmp, appleSvg);
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', appleTmp, '-o', path.join(OUT, 'apple-touch-icon.png')]);

// 4. UNEB / MoES footer accreditation seal (monochrome)
const accreditationSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 216 112" width="216" height="112" role="img" aria-label="UNEB, MoES and UMEA Accredited Institution">
  <rect x="2" y="2" width="212" height="108" rx="4" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
  <circle cx="34" cy="40" r="19" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  <path d="M39 27 A13 13 0 1 0 39 53 A10 10 0 1 1 39 27 Z" fill="#FFFFFF"/>
  <polygon points="38,34 39.4,37.8 43.4,38 40.2,40.4 41.3,44.2 38,42 34.7,44.2 35.8,40.4 32.6,38 36.6,37.8" fill="#FFFFFF"/>
  <text x="64" y="37" fill="#FFFFFF" font-family="Georgia,serif" font-weight="700" font-size="21" letter-spacing="1.2">UNEB · MoES</text>
  <text x="65" y="54" fill="rgba(255,255,255,0.85)" font-family="Arial,sans-serif" font-weight="700" font-size="9.5" letter-spacing="1.8">UMEA &amp; IPLE CENTRE</text>
  <line x1="16" y1="68" x2="200" y2="68" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
  <text x="108" y="85" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="700" font-size="8.8" letter-spacing="1.1">DUAL NATIONAL &amp; ISLAMIC CURRICULUM</text>
  <text x="108" y="99" text-anchor="middle" fill="rgba(255,255,255,0.72)" font-family="Arial,sans-serif" font-weight="600" font-size="7.8" letter-spacing="1.4">NSAGGU · WAKISO DISTRICT · UGANDA</text>
</svg>`;
fs.writeFileSync(path.join(IMG, 'accreditation-badge.svg'), accreditationSvg);

console.log('Built two-tone Jiddah crest set (emerald + ivory), favicons, touch icon, UNEB seal.');
