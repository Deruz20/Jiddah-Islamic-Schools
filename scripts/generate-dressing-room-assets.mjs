import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const MODELS_OUT = path.resolve('public/images/spirit-shop/models');
const CUTOUTS_OUT = path.resolve('public/images/spirit-shop/cutouts');
const VERIFY_DIR = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/models-verify';
fs.mkdirSync(MODELS_OUT, { recursive: true });
fs.mkdirSync(CUTOUTS_OUT, { recursive: true });
fs.mkdirSync(VERIFY_DIR, { recursive: true });

const crestSvg = fs.readFileSync(path.resolve('public/brand/favicon.svg'), 'utf8');
const crestUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const HOUSES = {
  jidah:    { name: 'JIDAH',    slogan: 'Every second counts',        fill: '#19C952', shade: '#0E8F38', light: '#57E884' },
  madiinah: { name: 'MADIINAH', slogan: 'We either win or they loose', fill: '#F02644', shade: '#B5152E', light: '#FF6B80' },
  makkah:   { name: 'MAKKAH',   slogan: 'House of Giants',             fill: '#FA5A19', shade: '#C13D09', light: '#FF8A54' },
  riyadh:   { name: 'RIYADH',   slogan: 'Together we can do more',     fill: '#1C6CFF', shade: '#1049B8', light: '#619BFF' },
};

/**
 * Generates an editorial, modest, completely fictional East African schoolchild fashion illustration SVG
 * Matching exact ~/Desktop/grad uniform colors, cuts, trims, crests, veils, skirt-trousers & sleeves.
 */
function buildModelSvg({ gender, age, setKey }) {
  const isGirl = gender === 'girl';
  const isYoung = age === 'young'; // Nursery/Lower (4-8): slightly shorter stature & fuller child proportions
  const scaleY = isYoung ? 0.89 : 1.0;
  const offsetY = isYoung ? 82 : 12;

  const isSports = setKey.startsWith('sports-');
  const houseKey = isSports ? setKey.replace('sports-', '') : null;
  const house = houseKey ? HOUSES[houseKey] : null;

  // Skin tones (fictional warm editorial palette, gentle & varied slightly between models)
  const skinMain = isGirl ? '#7A4B31' : '#6E4129';
  const skinShade = isGirl ? '#5C3520' : '#522E1C';
  const skinHighlight = isGirl ? '#946144' : '#855338';

  // Build garment layers
  let torsoLayer = '';
  let sleevesLayer = '';
  let bottomLayer = '';
  let headWearLayer = '';
  let socksShoesLayer = '';
  let crestPos = { x: 263, y: 286, size: 32 };

  if (setKey === 'daily') {
    if (isGirl) {
      // Vivid orange long-sleeve top + dark olive-forest pleated skirt + orange/green ruffled veil
      sleevesLayer = `
        <path d="M180 250 L132 396 L158 404 L196 294 Z" fill="url(#orangeGrad)"/>
        <path d="M320 250 L368 396 L342 404 L304 294 Z" fill="url(#orangeGrad)"/>
        <rect x="130" y="392" width="29" height="10" rx="4" transform="rotate(17 144 397)" fill="#D9450E"/>
        <rect x="341" y="392" width="29" height="10" rx="4" transform="rotate(-17 355 397)" fill="#D9450E"/>
      `;
      torsoLayer = `
        <path d="M182 246 Q250 236 318 246 L310 374 L190 374 Z" fill="url(#orangeGrad)"/>
        <path d="M250 250 L250 374" stroke="#D9450E" stroke-opacity="0.32" stroke-width="2"/>
      `;
      bottomLayer = `
        <path d="M190 368 L310 368 L342 586 Q250 600 158 586 Z" fill="url(#oliveSkirtGrad)"/>
        <!-- Crisp box pleats -->
        <path d="M214 370 L196 588 M238 370 L232 592 M262 370 L268 592 M286 370 L304 588" stroke="#183224" stroke-opacity="0.45" stroke-width="2.5"/>
        <path d="M190 368 L310 368" stroke="#183224" stroke-width="3"/>
      `;
      headWearLayer = `
        <!-- Vivid orange hood/crown covering hair completely -->
        <path d="M182 198 C178 122 212 96 250 96 C288 96 322 122 318 198 L334 252 L166 252 Z" fill="url(#orangeGrad)"/>
        <!-- Forest-green chest drape cape -->
        <path d="M168 232 Q250 218 332 232 L348 334 Q250 356 152 334 Z" fill="url(#veilGreenGrad)"/>
        <path d="M250 226 L262 342" stroke="#053827" stroke-opacity="0.45" stroke-width="2.2"/>
        <!-- Vivid orange pleated bottom ruffle -->
        <path d="M150 330 Q250 352 350 330 L358 364 Q250 388 142 364 Z" fill="url(#orangeGrad)"/>
        <path d="M174 337 L169 369 M202 342 L199 374 M230 345 L229 378 M258 345 L259 378 M286 342 L289 374 M314 337 L319 369" stroke="#C83E0A" stroke-opacity="0.55" stroke-width="2"/>
      `;
      crestPos = { x: 274, y: 274, size: 32 };
      socksShoesLayer = buildFormalLegsAndShoes(true, true);
    } else {
      // Boy Daily: Vivid orange short-sleeve collared button shirt + forest-teal tailored trousers + white kufi
      sleevesLayer = `
        <path d="M180 248 L142 326 L184 342 L202 284 Z" fill="url(#orangeGrad)"/>
        <path d="M320 248 L358 326 L316 342 L298 284 Z" fill="url(#orangeGrad)"/>
      `;
      torsoLayer = `
        <path d="M182 244 Q250 232 318 244 L312 394 L188 394 Z" fill="url(#orangeGrad)"/>
        <!-- Collar & placket -->
        <path d="M222 234 L250 264 L278 234 L268 228 L250 248 L232 228 Z" fill="#FF793D"/>
        <rect x="246" y="262" width="8" height="130" fill="#E64F14" fill-opacity="0.35"/>
        <circle cx="250" cy="286" r="3" fill="#FFF"/><circle cx="250" cy="314" r="3" fill="#FFF"/><circle cx="250" cy="342" r="3" fill="#FFF"/><circle cx="250" cy="370" r="3" fill="#FFF"/>
        <!-- Chest pocket -->
        <path d="M266 276 L300 276 L300 310 Q283 318 266 310 Z" fill="#F05115" stroke="#C83C08" stroke-width="1.2"/>
      `;
      bottomLayer = `
        <path d="M190 388 L310 388 L316 648 L266 648 L250 472 L234 648 L184 648 Z" fill="url(#boyTrouserGrad)"/>
        <rect x="190" y="384" width="120" height="14" rx="2" fill="#074F37"/>
        <path d="M214 402 L208 646 M286 402 L292 646" stroke="#053B28" stroke-opacity="0.38" stroke-width="2"/>
      `;
      headWearLayer = `
        <!-- Clean white Islamic kufi cap -->
        <path d="M204 148 C204 106 296 106 296 148 L294 162 Q250 154 206 162 Z" fill="#F7F9F8" stroke="#D2DCD6" stroke-width="1.5"/>
        <path d="M210 144 Q250 138 290 144" stroke="#E0E8E3" stroke-width="1.5" fill="none"/>
      `;
      crestPos = { x: 270, y: 278, size: 26 };
      socksShoesLayer = buildFormalLegsAndShoes(false, true);
    }
  } else if (setKey === 'sweater') {
    // Official Deep Forest-Green V-Neck Sweater with double orange + cream V-neck, cuffs & waist trim + white crest!
    sleevesLayer = `
      <path d="M178 248 L130 404 L162 412 L198 292 Z" fill="url(#sweaterGrad)"/>
      <path d="M322 248 L370 404 L338 412 L302 292 Z" fill="url(#sweaterGrad)"/>
      <!-- Orange & cream cuff bands -->
      <path d="M132 392 L162 400 L159 412 L129 404 Z" fill="#0A3A21"/>
      <path d="M132 396 L161 404" stroke="#F5661B" stroke-width="3.5"/>
      <path d="M131 401 L160 409" stroke="#F2D078" stroke-width="2"/>
      <path d="M368 392 L338 400 L341 412 L371 404 Z" fill="#0A3A21"/>
      <path d="M368 396 L339 404" stroke="#F5661B" stroke-width="3.5"/>
      <path d="M369 401 L340 409" stroke="#F2D078" stroke-width="2"/>
    `;
    torsoLayer = `
      <path d="M180 244 Q250 232 320 244 L314 398 L186 398 Z" fill="url(#sweaterGrad)"/>
      <!-- Inner orange shirt collar peeking at V-neck -->
      <polygon points="222,238 250,282 278,238" fill="#F95E1B"/>
      <polygon points="234,238 250,264 266,238" fill="#FFFFFF"/>
      <!-- Signature double orange & cream V-neck knit ribbing -->
      <polyline points="216,238 250,290 284,238" fill="none" stroke="#F5661B" stroke-width="6" stroke-linejoin="round"/>
      <polyline points="220,238 250,283 280,238" fill="none" stroke="#F2D078" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Waistband ribbing with double orange/cream stripes -->
      <rect x="186" y="382" width="128" height="18" rx="3" fill="#0A3820"/>
      <line x1="187" y1="388" x2="313" y2="388" stroke="#F5661B" stroke-width="3.2"/>
      <line x1="187" y1="394" x2="313" y2="394" stroke="#F2D078" stroke-width="1.8"/>
    `;
    crestPos = { x: 266, y: 278, size: 32 };
    if (isGirl) {
      bottomLayer = `
        <path d="M190 396 L310 396 L340 588 Q250 602 160 588 Z" fill="url(#oliveSkirtGrad)"/>
        <path d="M214 398 L196 588 M238 398 L232 592 M262 398 L268 592 M286 398 L304 588" stroke="#183224" stroke-opacity="0.45" stroke-width="2.5"/>
      `;
      headWearLayer = `
        <path d="M182 198 C178 122 212 96 250 96 C288 96 322 122 318 198 L330 248 L170 248 Z" fill="url(#orangeGrad)"/>
        <path d="M174 234 Q250 222 326 234 L334 272 Q250 286 166 272 Z" fill="url(#veilGreenGrad)"/>
        <path d="M164 268 Q250 284 336 268 L342 292 Q250 308 158 292 Z" fill="url(#orangeGrad)"/>
      `;
      crestPos = { x: 268, y: 312, size: 30 };
      socksShoesLayer = buildFormalLegsAndShoes(true, true);
    } else {
      bottomLayer = `
        <path d="M190 396 L310 396 L316 648 L266 648 L250 474 L234 648 L184 648 Z" fill="url(#boyTrouserGrad)"/>
        <path d="M214 402 L208 646 M286 402 L292 646" stroke="#053B28" stroke-opacity="0.38" stroke-width="2"/>
      `;
      headWearLayer = `<path d="M204 148 C204 106 296 106 296 148 L294 162 Q250 154 206 162 Z" fill="#F7F9F8" stroke="#D2DCD6" stroke-width="1.5"/>`;
      socksShoesLayer = buildFormalLegsAndShoes(false, true);
    }
  } else if (isSports && house) {
    // FOUR HOUSES SPORTSWEAR: Girls LONG sleeves + white cuffs + black skirt-trouser + B&W split veil; Boys SHORT sleeves + white cuffs + black track trousers!
    if (isGirl) {
      sleevesLayer = `
        <path d="M178 248 L130 402 L160 410 L198 292 Z" fill="url(#houseGrad)"/>
        <path d="M322 248 L370 402 L340 410 L302 292 Z" fill="url(#houseGrad)"/>
        <!-- Signature crisp white cuffs -->
        <path d="M132 392 L161 400 L158 414 L128 405 Z" fill="#FFFFFF" stroke="#D4DDD8" stroke-width="1"/>
        <path d="M368 392 L339 400 L342 414 L372 405 Z" fill="#FFFFFF" stroke="#D4DDD8" stroke-width="1"/>
      `;
      torsoLayer = `
        <path d="M180 244 Q250 234 320 244 L314 396 L186 396 Z" fill="url(#houseGrad)"/>
        <path d="M224 238 Q250 264 276 238" fill="none" stroke="${house.shade}" stroke-width="5"/>
      `;
      // Girls' Black Skirt-Trouser with curved white piped hem & triple white side stripes on track legs!
      bottomLayer = `
        <!-- Tapered black track trouser legs underneath -->
        <path d="M192 480 L308 480 L310 648 L268 648 L250 536 L232 648 L190 648 Z" fill="url(#trackBlackGrad)"/>
        <!-- Triple white athletic side stripes on legs -->
        <path d="M196 510 L194 646 M202 510 L200 646 M208 510 L206 646" stroke="#FFFFFF" stroke-width="2.3"/>
        <path d="M304 510 L306 646 M298 510 L300 646 M292 510 L294 646" stroke="#FFFFFF" stroke-width="2.3"/>
        <!-- Modest black sports skirt overlay with signature curved white hem trim -->
        <path d="M186 388 L314 388 L340 536 Q250 562 160 536 Z" fill="url(#trackBlackGrad)"/>
        <path d="M160 536 Q250 562 340 536" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M214 394 L198 544 M286 394 L302 544" stroke="#000" stroke-opacity="0.35" stroke-width="2"/>
      `;
      // Two-tone half-black / half-white split sports veil with green crest on white half!
      headWearLayer = `
        <!-- Right side (viewer left): solid deep black half -->
        <path d="M182 198 C178 120 212 96 250 96 L250 326 Q200 328 156 318 L168 232 Z" fill="#181C1B"/>
        <!-- Left side (viewer right): crisp white half -->
        <path d="M250 96 C288 96 322 120 318 198 L332 232 L344 318 Q300 328 250 326 Z" fill="#F8FAF9" stroke="#DCE3DF" stroke-width="1.2"/>
        <line x1="250" y1="224" x2="250" y2="326" stroke="#D0D8D4" stroke-width="1"/>
      `;
      crestPos = { x: 274, y: 266, size: 30 };
      socksShoesLayer = buildSneakers();
    } else {
      // Boys' SHORT-SLEEVE house sports shirt with white cuffs + black triple-striped track trousers!
      sleevesLayer = `
        <path d="M178 248 L142 322 L184 338 L202 284 Z" fill="url(#houseGrad)"/>
        <path d="M322 248 L358 322 L316 338 L298 284 Z" fill="url(#houseGrad)"/>
        <!-- Crisp white short-sleeve cuffs -->
        <path d="M144 312 L185 328 L181 341 L139 324 Z" fill="#FFFFFF" stroke="#D4DDD8" stroke-width="1"/>
        <path d="M356 312 L315 328 L319 341 L361 324 Z" fill="#FFFFFF" stroke="#D4DDD8" stroke-width="1"/>
      `;
      torsoLayer = `
        <path d="M180 244 Q250 234 320 244 L314 398 L186 398 Z" fill="url(#houseGrad)"/>
        <polyline points="222,238 250,268 278,238" fill="none" stroke="${house.shade}" stroke-width="6" stroke-linejoin="round"/>
      `;
      bottomLayer = `
        <path d="M188 394 L312 394 L314 648 L268 648 L250 478 L232 648 L186 648 Z" fill="url(#trackBlackGrad)"/>
        <path d="M192 400 L190 646 M198 400 L196 646 M204 400 L202 646" stroke="#FFFFFF" stroke-width="2.4"/>
        <path d="M308 400 L310 646 M302 400 L304 646 M296 400 L298 646" stroke="#FFFFFF" stroke-width="2.4"/>
      `;
      crestPos = { x: 266, y: 276, size: 30 };
      socksShoesLayer = buildSneakers();
    }
  } else if (setKey === 'weekend') {
    // BOARDING WEEKEND WEAR: All-Emerald Green!
    if (isGirl) {
      sleevesLayer = `
        <path d="M180 250 L132 398 L158 406 L196 294 Z" fill="url(#weekendGreenGrad)"/>
        <path d="M320 250 L368 398 L342 406 L304 294 Z" fill="url(#weekendGreenGrad)"/>
      `;
      torsoLayer = `<path d="M182 246 Q250 236 318 246 L310 374 L190 374 Z" fill="url(#weekendGreenGrad)"/>`;
      bottomLayer = `
        <path d="M190 368 L310 368 L342 590 Q250 606 158 590 Z" fill="url(#weekendGreenGrad)"/>
        <path d="M214 372 L198 590 M240 372 L235 596 M260 372 L265 596 M286 372 L302 590" stroke="#086E34" stroke-opacity="0.45" stroke-width="2.2"/>
      `;
      headWearLayer = `
        <path d="M182 198 C178 120 212 96 250 96 C288 96 322 120 318 198 L346 330 Q250 352 154 330 Z" fill="url(#weekendVeilGrad)"/>
        <path d="M250 226 L256 336" stroke="#066B33" stroke-opacity="0.4" stroke-width="2"/>
      `;
      crestPos = { x: 272, y: 268, size: 32 };
      socksShoesLayer = buildFormalLegsAndShoes(true, false);
    } else {
      sleevesLayer = `
        <path d="M180 248 L142 326 L184 342 L202 284 Z" fill="url(#weekendGreenGrad)"/>
        <path d="M320 248 L358 326 L316 342 L298 284 Z" fill="url(#weekendGreenGrad)"/>
      `;
      torsoLayer = `
        <path d="M182 244 Q250 232 318 244 L312 396 L188 396 Z" fill="url(#weekendGreenGrad)"/>
        <path d="M226 236 L250 264 L274 236" fill="none" stroke="#077036" stroke-width="4.5"/>
        <circle cx="250" cy="278" r="2.8" fill="#FFF"/><circle cx="250" cy="296" r="2.8" fill="#FFF"/>
      `;
      bottomLayer = `
        <path d="M190 390 L310 390 L316 648 L266 648 L250 474 L234 648 L184 648 Z" fill="url(#weekendGreenGrad)"/>
        <path d="M214 402 L208 646 M286 402 L292 646" stroke="#066630" stroke-opacity="0.38" stroke-width="2"/>
      `;
      headWearLayer = `<path d="M204 148 C204 106 296 106 296 148 L294 162 Q250 154 206 162 Z" fill="#F7F9F8" stroke="#D2DCD6" stroke-width="1.5"/>`;
      crestPos = { x: 266, y: 278, size: 30 };
      socksShoesLayer = buildFormalLegsAndShoes(false, false);
    }
  } else if (setKey === 'tahfeedh') {
    // TAHFEEDH CONCEPT PREVIEW (No official uniform exists yet — modest serene emerald & warm ivory concept!)
    if (isGirl) {
      sleevesLayer = `
        <path d="M176 250 L128 408 L162 416 L200 296 Z" fill="url(#tahfeedhEmeraldGrad)"/>
        <path d="M324 250 L372 408 L338 416 L300 296 Z" fill="url(#tahfeedhEmeraldGrad)"/>
        <path d="M130 400 L161 408" stroke="#E8B949" stroke-width="3"/>
        <path d="M370 400 L339 408" stroke="#E8B949" stroke-width="3"/>
      `;
      torsoLayer = `
        <path d="M178 246 Q250 236 322 246 L354 636 Q250 652 146 636 Z" fill="url(#tahfeedhEmeraldGrad)"/>
        <path d="M244 254 L256 254 L256 642 L244 642 Z" fill="#0B3B24" fill-opacity="0.35"/>
        <line x1="250" y1="254" x2="250" y2="642" stroke="#E8B949" stroke-opacity="0.65" stroke-width="1.8"/>
      `;
      headWearLayer = `
        <path d="M180 198 C176 118 212 94 250 94 C288 94 324 118 320 198 L350 352 Q250 376 150 352 Z" fill="url(#ivoryGrad)" stroke="#E3DCC8" stroke-width="1.5"/>
        <path d="M150 350 Q250 374 350 350" fill="none" stroke="#E8B949" stroke-width="3.5"/>
      `;
      crestPos = { x: 274, y: 276, size: 30 };
      socksShoesLayer = buildFormalLegsAndShoes(false, false);
    } else {
      sleevesLayer = `
        <path d="M178 248 L130 404 L162 412 L198 292 Z" fill="url(#ivoryGrad)" stroke="#E2DAC6" stroke-width="1.2"/>
        <path d="M322 248 L370 404 L338 412 L302 292 Z" fill="url(#ivoryGrad)" stroke="#E2DAC6" stroke-width="1.2"/>
        <path d="M132 396 L161 404" stroke="#0B6E3B" stroke-width="3"/>
        <path d="M368 396 L339 404" stroke="#0B6E3B" stroke-width="3"/>
      `;
      torsoLayer = `
        <path d="M180 244 Q250 232 320 244 L344 632 Q250 644 156 632 Z" fill="url(#ivoryGrad)" stroke="#E2DAC6" stroke-width="1.2"/>
        <!-- Emerald & gold modest collar placket -->
        <rect x="242" y="242" width="16" height="92" rx="4" fill="#0B5A31"/>
        <rect x="245" y="245" width="10" height="86" rx="3" fill="none" stroke="#E8B949" stroke-width="1.4"/>
      `;
      headWearLayer = `
        <path d="M202 148 C202 104 298 104 298 148 L296 164 Q250 156 204 164 Z" fill="#0B5A31"/>
        <path d="M205 156 Q250 149 295 156" stroke="#E8B949" stroke-width="2.5" fill="none"/>
      `;
      crestPos = { x: 274, y: 278, size: 28 };
      socksShoesLayer = buildFormalLegsAndShoes(false, false);
    }
  }

  // Hands
  const handsLayer = (setKey === 'daily' && !isGirl) || (isSports && !isGirl) || (setKey === 'weekend' && !isGirl)
    ? `<!-- Short sleeve forearms & hands -->
       <path d="M148 330 L132 426 Q142 438 156 426 L176 340 Z" fill="${skinMain}"/>
       <path d="M352 330 L368 426 Q358 438 344 426 L324 340 Z" fill="${skinMain}"/>`
    : `<!-- Long sleeve hands -->
       <ellipse cx="144" cy="418" rx="13" ry="18" transform="rotate(14 144 418)" fill="${skinMain}"/>
       <ellipse cx="356" cy="418" rx="13" ry="18" transform="rotate(-14 356 418)" fill="${skinMain}"/>`;

  // Fictional, warm, dignified stylized illustration face (completely non-photographic, never resembles any pupil!)
  const faceLayer = `
    <!-- Neck -->
    <rect x="234" y="208" width="32" height="36" rx="12" fill="${skinShade}"/>
    <!-- Head -->
    <ellipse cx="250" cy="176" rx="44" ry="50" fill="url(#skinGrad)"/>
    ${!isGirl ? `<!-- Short neat boy haircut & ears -->
      <ellipse cx="204" cy="178" rx="7" ry="11" fill="${skinMain}"/>
      <ellipse cx="296" cy="178" rx="7" ry="11" fill="${skinMain}"/>
      <path d="M206 162 C206 120 294 120 294 162 C280 144 220 144 206 162 Z" fill="#1C1917"/>
    ` : ''}
    <!-- Gentle stylized illustrated eyes, brows & warm smile -->
    <path d="M224 163 Q233 158 242 163" stroke="#231712" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M258 163 Q267 158 276 163" stroke="#231712" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="233" cy="174" rx="5.2" ry="4.6" fill="#1D1410"/>
    <ellipse cx="267" cy="174" rx="5.2" ry="4.6" fill="#1D1410"/>
    <circle cx="235" cy="172.5" r="1.6" fill="#FFFFFF"/>
    <circle cx="269" cy="172.5" r="1.6" fill="#FFFFFF"/>
    <path d="M246 186 Q250 190 254 186" stroke="${skinShade}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M235 198 Q250 210 265 198" stroke="#3B1D14" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M238 199 Q250 207 262 199" fill="#FFFFFF" fill-opacity="0.85"/>
  `;

  return `
  <svg viewBox="0 0 500 740" width="680" height="1006" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bgStage" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stop-color="#F8FAF7"/>
        <stop offset="68%" stop-color="#E7EFE9"/>
        <stop offset="100%" stop-color="#D5E2DA"/>
      </radialGradient>
      <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${skinHighlight}"/><stop offset="55%" stop-color="${skinMain}"/><stop offset="100%" stop-color="${skinShade}"/>
      </linearGradient>
      <linearGradient id="orangeGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF7838"/><stop offset="55%" stop-color="#F95E1B"/><stop offset="100%" stop-color="#D4430B"/>
      </linearGradient>
      <linearGradient id="oliveSkirtGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3E614D"/><stop offset="55%" stop-color="#2B4B39"/><stop offset="100%" stop-color="#1A3325"/>
      </linearGradient>
      <linearGradient id="boyTrouserGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#11865E"/><stop offset="55%" stop-color="#0B6D4B"/><stop offset="100%" stop-color="#064A32"/>
      </linearGradient>
      <linearGradient id="veilGreenGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0D7E5A"/><stop offset="60%" stop-color="#086043"/><stop offset="100%" stop-color="#043D2A"/>
      </linearGradient>
      <linearGradient id="sweaterGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#15633A"/><stop offset="55%" stop-color="#0D4B2B"/><stop offset="100%" stop-color="#08301B"/>
      </linearGradient>
      <linearGradient id="weekendGreenGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#22C46B"/><stop offset="55%" stop-color="#12A654"/><stop offset="100%" stop-color="#09783B"/>
      </linearGradient>
      <linearGradient id="weekendVeilGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#15B45B"/><stop offset="60%" stop-color="#0D9146"/><stop offset="100%" stop-color="#07632E"/>
      </linearGradient>
      <linearGradient id="trackBlackGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#373D3B"/><stop offset="50%" stop-color="#212624"/><stop offset="100%" stop-color="#121514"/>
      </linearGradient>
      <linearGradient id="tahfeedhEmeraldGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#135A35"/><stop offset="55%" stop-color="#0B4024"/><stop offset="100%" stop-color="#062816"/>
      </linearGradient>
      <linearGradient id="ivoryGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="60%" stop-color="#F6F2E7"/><stop offset="100%" stop-color="#E8DFCA"/>
      </linearGradient>
      ${house ? `<linearGradient id="houseGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${house.light}"/><stop offset="55%" stop-color="${house.fill}"/><stop offset="100%" stop-color="${house.shade}"/></linearGradient>` : ''}
    </defs>

    <!-- Architectural editorial dressing-room studio backdrop -->
    <rect width="500" height="740" fill="url(#bgStage)"/>
    <ellipse cx="250" cy="688" rx="145" ry="22" fill="#0B261A" fill-opacity="0.14"/>
    <ellipse cx="250" cy="688" rx="92" ry="12" fill="#0B261A" fill-opacity="0.16"/>
    <!-- Subtle architectural arch frame -->
    <path d="M56 700 L56 170 A194 140 0 0 1 444 170 L444 700" fill="none" stroke="#0B6E3B" stroke-opacity="0.09" stroke-width="2"/>

    <!-- Scaled Model Group (Ages 4-8 vs Ages 9-13) -->
    <g transform="translate(0, ${offsetY}) scale(1, ${scaleY})">
      ${socksShoesLayer}
      ${handsLayer}
      ${sleevesLayer}
      ${bottomLayer}
      ${torsoLayer}
      ${isGirl ? `${headWearLayer}${faceLayer}` : `${faceLayer}${headWearLayer}`}
      <!-- Authentic Jiddah School Crest Badge on Left Chest -->
      <image href="${crestUri}" x="${crestPos.x}" y="${crestPos.y}" width="${crestPos.size}" height="${crestPos.size}" />
    </g>
  </svg>`;
}

function buildFormalLegsAndShoes(showSocks, orangeStripes) {
  return `
    ${showSocks ? `
      <rect x="206" y="576" width="26" height="88" rx="8" fill="#0B4F30"/>
      <rect x="268" y="576" width="26" height="88" rx="8" fill="#0B4F30"/>
      ${orangeStripes ? `
        <rect x="206" y="592" width="26" height="5" fill="#F95E1B"/><rect x="206" y="601" width="26" height="5" fill="#F95E1B"/>
        <rect x="268" y="592" width="26" height="5" fill="#F95E1B"/><rect x="268" y="601" width="26" height="5" fill="#F95E1B"/>
      ` : ''}
    ` : ''}
    <!-- Polished black leather school shoes -->
    <path d="M188 666 Q190 652 218 652 L236 654 L236 676 Q208 680 186 674 Z" fill="#181C1A"/>
    <path d="M312 666 Q310 652 282 652 L264 654 L264 676 Q292 680 314 674 Z" fill="#181C1A"/>
    <ellipse cx="206" cy="662" rx="10" ry="3" fill="#FFFFFF" fill-opacity="0.16"/>
    <ellipse cx="294" cy="662" rx="10" ry="3" fill="#FFFFFF" fill-opacity="0.16"/>
  `;
}

function buildSneakers() {
  return `
    <path d="M182 664 Q188 648 218 648 L236 652 L236 676 Q206 680 180 673 Z" fill="#1B2220"/>
    <path d="M180 671 Q208 677 236 673" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
    <path d="M318 664 Q312 648 282 648 L264 652 L264 676 Q294 680 320 673 Z" fill="#1B2220"/>
    <path d="M320 671 Q292 677 264 673" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
  `;
}

// Bespoke Tahfeedh Concept Preview Garment Cutout (transparent PNG/WebP for 3D Showroom)
function buildTahfeedhConceptCutoutSvg() {
  return `
  <svg viewBox="0 0 600 720" width="760" height="912" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="thobeIvory" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="55%" stop-color="#F6F1E4"/><stop offset="100%" stop-color="#E3D9C1"/>
      </linearGradient>
      <linearGradient id="thobeEmerald" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#13683C"/><stop offset="60%" stop-color="#0B4728"/><stop offset="100%" stop-color="#062917"/>
      </linearGradient>
    </defs>
    <!-- Ghost-mannequin modest ivory jubbah/thobe with emerald & gold placket + matching kufi -->
    <g>
      <!-- Matching emerald & gold kufi floating gently above collar -->
      <path d="M244 82 C244 36 356 36 356 82 L354 102 Q300 94 246 102 Z" fill="url(#thobeEmerald)"/>
      <path d="M248 92 Q300 84 352 92" stroke="#F2B830" stroke-width="4" fill="none"/>
      <!-- Sleeves -->
      <path d="M196 154 L102 418 L156 434 L224 236 Z" fill="url(#thobeIvory)" stroke="#DDD3BA" stroke-width="2"/>
      <path d="M404 154 L498 418 L444 434 L376 236 Z" fill="url(#thobeIvory)" stroke="#DDD3BA" stroke-width="2"/>
      <path d="M106 404 L158 419" stroke="#0B5E34" stroke-width="9"/>
      <path d="M104 414 L156 429" stroke="#F2B830" stroke-width="3"/>
      <path d="M494 404 L442 419" stroke="#0B5E34" stroke-width="9"/>
      <path d="M496 414 L444 429" stroke="#F2B830" stroke-width="3"/>
      <!-- Main modest long body -->
      <path d="M196 150 Q300 132 404 150 L446 664 Q300 688 154 664 Z" fill="url(#thobeIvory)" stroke="#DDD3BA" stroke-width="2"/>
      <!-- Soft vertical drape folds -->
      <path d="M224 240 L196 664 M376 240 L404 664" stroke="#D8CDB4" stroke-opacity="0.55" stroke-width="3"/>
      <!-- Inner hollow collar -->
      <path d="M246 144 Q300 174 354 144 Q300 130 246 144 Z" fill="#093820"/>
      <!-- Signature emerald & gold embroidered front placket -->
      <rect x="284" y="156" width="32" height="164" rx="6" fill="url(#thobeEmerald)"/>
      <rect x="289" y="161" width="22" height="154" rx="4" fill="none" stroke="#F2B830" stroke-width="2"/>
      <circle cx="300" cy="192" r="3.5" fill="#F2B830"/><circle cx="300" cy="224" r="3.5" fill="#F2B830"/><circle cx="300" cy="256" r="3.5" fill="#F2B830"/>
      <!-- Jiddah crest -->
      <image href="${crestUri}" x="336" y="210" width="46" height="46" />
    </g>
  </svg>`;
}

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 680, height: 1006 } });

const GENDERS = ['girl', 'boy'];
const AGES = ['young', 'senior'];
const SETS = ['daily', 'sweater', 'sports-jidah', 'sports-madiinah', 'sports-makkah', 'sports-riyadh', 'weekend', 'tahfeedh'];

let count = 0;
for (const gender of GENDERS) {
  for (const age of AGES) {
    for (const setKey of SETS) {
      const svg = buildModelSvg({ gender, age, setKey });
      await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent;">${svg}</body></html>`);
      const png = await page.screenshot({ type: 'png' });
      const outPath = path.join(MODELS_OUT, `${gender}-${age}-${setKey}.webp`);
      await sharp(png).resize(540, 800).webp({ quality: 86 }).toFile(outPath);
      count++;
    }
  }
}

// Render transparent Tahfeedh Concept Preview cutout
await page.setViewportSize({ width: 760, height: 912 });
await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent;">${buildTahfeedhConceptCutoutSvg()}</body></html>`);
const conceptPng = await page.screenshot({ type: 'png', omitBackground: true });
await sharp(conceptPng).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(CUTOUTS_OUT, 'tahfeedh-concept.webp'));

await browser.close();

// Build verification contact sheet of key looks (Girl & Boy across Daily, Sweater, Sports Jidah, Sports Makkah, Weekend, Tahfeedh)
const sampleFiles = [
  'girl-senior-daily.webp', 'boy-senior-daily.webp', 'girl-senior-sweater.webp', 'boy-senior-sweater.webp',
  'girl-senior-sports-jidah.webp', 'boy-senior-sports-makkah.webp', 'girl-young-weekend.webp', 'boy-young-tahfeedh.webp',
];
const comps = [];
for (let i = 0; i < sampleFiles.length; i++) {
  const b = await sharp(path.join(MODELS_OUT, sampleFiles[i])).resize(270, 400).jpeg({ quality: 86 }).toBuffer();
  comps.push({ input: b, left: (i % 4) * 280 + 5, top: Math.floor(i / 4) * 410 + 5 });
}
await sharp({ create: { width: 1120, height: 820, channels: 3, background: { r: 11, g: 38, b: 26 } } })
  .composite(comps).jpeg({ quality: 88 }).toFile(path.join(VERIFY_DIR, 'models-sheet.jpg'));

console.log(`Generated ${count} pre-rendered Virtual Dressing Room looks + tahfeedh-concept.webp!`);
