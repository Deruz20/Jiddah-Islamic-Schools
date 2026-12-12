import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

fs.mkdirSync('public/images/real', { recursive: true });
fs.mkdirSync('public/images/home', { recursive: true });
fs.mkdirSync('public/images/megamenu', { recursive: true });

// 1. Extract high-res still frames from real 2026 Jiddah videos (0319 campus pan, 0317 podium speech, IFTAR, grad)
const videoFrames = [
  ['/mnt/backup/old-pc_desktop/jiddah_unique/0319.mp4', '00:00:02', '/tmp/frame_campus_sky.jpg'],
  ['/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/0317 (2).mp4', '00:00:03', '/tmp/frame_podium_scholar.jpg'],
  ['/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/IFTAR.mp4', '00:00:02', '/tmp/frame_iftar_fruits.jpg'],
  ['/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/IFTAR 1.mp4', '00:00:04', '/tmp/frame_iftar_hall.jpg'],
  ['/mnt/backup/old-pc_desktop/grad/VID20261013121347.mp4', '00:00:02', '/tmp/frame_grad_banner.jpg'],
  ['/mnt/backup/old-pc_desktop/grad/VID20261013121022.mp4', '00:00:03', '/tmp/frame_grad_procession.jpg'],
  ['/mnt/backup/old-pc_desktop/grad/VID20261013122241.mp4', '00:00:02', '/tmp/frame_grad_2026.jpg'],
];
for (const [vid, ts, out] of videoFrames) {
  if (fs.existsSync(vid)) {
    try {
      execFileSync('ffmpeg', ['-y', '-ss', ts, '-i', vid, '-frames:v', '1', '-q:v', '2', out], { stdio: 'ignore' });
    } catch {}
  }
}

// 2. Real Jiddah photo sources (STRICTLY 2026 Jiddah files — ZERO BURST250725 files)
const realSources = {
  'campus-sky': '/tmp/frame_campus_sky.jpg',
  'campus-facade': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/STORYPIC_00003285_BURST260312171156.jpg',
  'assembly-lineup': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/STORYPIC_00090917_BURST260223171217.jpg',
  'assembly-uniforms': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/STORYPIC_00118715_BURST260223171217.jpg',
  'courtyard-morning': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/images/STORYPIC_00032677_BURST260223171217.jpg',
  'nursery-circle': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/images/STORYPIC_00003547_BURST260224071830.jpg',
  'nursery-play': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/images/STORYPIC_00023273_BURST260224071830.jpg',
  'nursery-teacher': '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/images/STORYPIC_00044234_BURST260224071830.jpg',
  'podium-scholar': '/tmp/frame_podium_scholar.jpg',
  'iftar-fruits': '/tmp/frame_iftar_fruits.jpg',
  'iftar-hall': '/tmp/frame_iftar_hall.jpg',
  'grad-banner': '/tmp/frame_grad_banner.jpg',
  'grad-procession': '/tmp/frame_grad_procession.jpg',
  'grad-2026': '/tmp/frame_grad_2026.jpg',
  'swim-pool-wide': '/mnt/backup/old-pc_desktop/jiddah_unique/swim-pics/IMG_20260424_132432.jpg',
  'swim-lesson': '/mnt/backup/old-pc_desktop/jiddah_unique/swim-pics/IMG_20260424_132531.jpg',
  'brochure-van': '/mnt/backup/jiddah_islamic_schools/brochure/DSC_0290.JPG',
  'brochure-roadmap': '/mnt/backup/jiddah_islamic_schools/brochure/DSC_0291.JPG',
};

for (const [slug, srcPath] of Object.entries(realSources)) {
  if (!fs.existsSync(srcPath)) continue;
  await sharp(srcPath)
    .rotate()
    .resize(1400, 930, { fit: 'cover', position: 'attention' })
    .modulate({ brightness: 1.04, saturation: 1.08 })
    .webp({ quality: 80 })
    .toFile(`public/images/real/${slug}.webp`);
}

// Hero poster from real blue-sky campus shot
if (fs.existsSync('/tmp/frame_campus_sky.jpg')) {
  await sharp('/tmp/frame_campus_sky.jpg')
    .resize(1920, 1080, { fit: 'cover', position: 'center' })
    .modulate({ brightness: 1.05, saturation: 1.1 })
    .webp({ quality: 82 })
    .toFile('public/images/real/hero-poster.webp');
}

// 7 MegaMenu 247x247 crisp thumbnails using real Jiddah & curated editorial images
const mmSources = {
  'mm-about': 'public/images/real/campus-facade.webp',
  'mm-admissions': 'public/images/real/podium-scholar.webp',
  'mm-academics': 'public/images/real/grad-banner.webp',
  'mm-tahfeedh': 'public/images/site/stock-quran.webp',
  'mm-campus': 'public/images/real/swim-pool-wide.webp',
  'mm-faith': 'public/images/real/iftar-fruits.webp',
  'mm-parents': 'public/images/real/assembly-uniforms.webp',
};
for (const [mmName, src] of Object.entries(mmSources)) {
  if (fs.existsSync(src)) {
    await sharp(src)
      .resize(247, 247, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(`public/images/megamenu/${mmName}.jpg`);
  }
}

// Welcome section architectural composite card (real Jiddah podium scholar + graduation & assembly frame)
if (fs.existsSync('/tmp/frame_podium_scholar.jpg')) {
  await sharp('/tmp/frame_podium_scholar.jpg')
    .resize(560, 680, { fit: 'cover', position: 'top' })
    .modulate({ brightness: 1.05, saturation: 1.08 })
    .webp({ quality: 84 })
    .toFile('public/images/home/welcome-scholar.webp');
}

// 3. Architectural Header Logo SVGs (296 x 124 — mirrors Bishop Foley's twin gold cross-beams + crest emblem)
function makeArchitecturalLogo({ textFill, subFill, shieldStroke }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 126" width="310" height="126" role="img" aria-label="Jiddah Islamic Nursery and Primary School">
  <defs>
    <linearGradient id="goldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F2B830"/>
      <stop offset="50%" stop-color="#E57A16"/>
      <stop offset="100%" stop-color="#F2B830"/>
    </linearGradient>
    <linearGradient id="emeraldShield" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#118A47"/>
      <stop offset="100%" stop-color="#084B27"/>
    </linearGradient>
  </defs>
  <!-- Heraldic Crest Shield (Left Architectural Anchor) -->
  <g transform="translate(6, 7)">
    <path d="M44 2 L82 14 C82 54 76 85 44 106 C12 85 6 54 6 14 Z" fill="url(#emeraldShield)" stroke="${shieldStroke}" stroke-width="3"/>
    <path d="M44 9 L75 19 C75 52 70 79 44 98 C18 79 13 52 13 19 Z" fill="none" stroke="#F4C44E" stroke-width="1.4" stroke-opacity="0.85"/>
    <!-- Crescent & 5-Point Star -->
    <path d="M47 24 A13 13 0 1 0 58 44 A10.5 10.5 0 1 1 47 24 Z" fill="#F4C44E"/>
    <polygon points="53,28 54.8,33 60,33 55.8,36 57.4,41 53,38 48.6,41 50.2,36 46,33 51.2,33" fill="#FFFFFF"/>
    <!-- Open Qur'an & Pen -->
    <path d="M24 60 Q34 55 44 61 Q54 55 64 60 L64 75 Q54 70 44 76 Q34 70 24 75 Z" fill="#FFFFFF"/>
    <line x1="44" y1="60" x2="44" y2="76" stroke="#084B27" stroke-width="1.6"/>
    <path d="M22 79 Q44 72 66 79" fill="none" stroke="#F4C44E" stroke-width="2"/>
    <!-- Motto Ribbon -->
    <path d="M8 103 Q44 115 80 103 L77 111 Q44 123 11 111 Z" fill="#E57217"/>
  </g>
  <!-- Top Tapered Architectural Gold Beam -->
  <path d="M98 30 C155 33 245 33 304 29 L304 34 C245 36.5 155 36.5 98 34.5 Z" fill="url(#goldBeam)"/>
  <!-- Chiseled Serif Wordmark -->
  <text x="201" y="65" text-anchor="middle" font-family="'ITC Leawood W03 Bold', Georgia, serif" font-weight="700" font-size="23.5" letter-spacing="1.4" fill="${textFill}">JIDDAH ISLAMIC</text>
  <!-- Bottom Tapered Architectural Gold Beam -->
  <path d="M98 76 C155 74 245 74 304 77 L304 81.5 C245 78.5 155 78.5 98 80.5 Z" fill="url(#goldBeam)"/>
  <!-- Spaced Sub-caption -->
  <text x="201" y="98" text-anchor="middle" font-family="museo-sans, sans-serif" font-weight="700" font-size="9.4" letter-spacing="2.7" fill="${subFill}">NURSERY &amp; PRIMARY</text>
  <text x="201" y="112" text-anchor="middle" font-family="museo-sans, sans-serif" font-weight="500" font-size="8.2" letter-spacing="2.2" fill="#E57217">DAY · BOARDING · TAHFEEDH</text>
</svg>`;
}

fs.writeFileSync('public/images/logo.svg', makeArchitecturalLogo({ textFill: '#FFFFFF', subFill: '#F4C44E', shieldStroke: '#F4C44E' }));
fs.writeFileSync('public/images/logo-stuck.svg', makeArchitecturalLogo({ textFill: '#071D12', subFill: '#0C6B3C', shieldStroke: '#E57217' }));

// 4. Heavy Sculpted Venture Card Icons (matching Bishop Foley's 92x86 solid charcoal weight!)
const INK = '#162A1F';
const ACC = '#E57217';
fs.writeFileSync('public/images/Academics.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 92" width="96" height="88">
  <path d="M12 25 L54 7 L90 21 L48 39 Z" fill="${INK}"/>
  <path d="M12 25 C7 28 7 38 12 41 L48 55 L88 38 L88 31 L48 48 L15 35 C12 34 12 29 15 28 L48 41 L90 23 L90 21" fill="${INK}"/>
  <path d="M12 45 C7 48 7 58 12 61 L48 75 L88 58 L88 51 L48 68 L15 55 C12 54 12 49 15 48 L48 61 L88 44 L88 39 L48 56 Z" fill="${INK}"/>
  <path d="M12 64 C7 67 7 77 12 80 L48 90 L88 73 L88 66 L48 83 L15 73 C12 72 12 67 15 66 L48 77 L88 60 L88 56 L48 73 Z" fill="${ACC}"/>
</svg>`);

fs.writeFileSync('public/images/Tahfeedh.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 92" width="96" height="88">
  <!-- Radiant 8-point Rub el Hizb star above open Qur'an on Rehal -->
  <polygon points="50,3 54,11 62,11 56,17 58,25 50,20 42,25 44,17 38,11 46,11" fill="${ACC}"/>
  <path d="M12 30 C26 25 40 28 50 36 C60 28 74 25 88 30 L88 62 C74 57 60 60 50 68 C40 60 26 57 12 62 Z" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <line x1="50" y1="36" x2="50" y2="68" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M22 41 C30 39 37 40 42 44 M22 50 C30 48 37 49 42 53 M78 41 C70 39 63 40 58 44 M78 50 C70 48 63 49 58 53" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  <!-- Carved Wooden Rehal X-Stand -->
  <path d="M22 86 L74 64 M78 86 L26 64" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/>
</svg>`);

fs.writeFileSync('public/images/Athletics.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 92" width="96" height="88">
  <circle cx="50" cy="46" r="38" fill="none" stroke="${INK}" stroke-width="7"/>
  <path d="M22 20 C38 34 38 58 22 72 M78 20 C62 34 62 58 78 72" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
  <line x1="12" y1="46" x2="88" y2="46" stroke="${INK}" stroke-width="6.5"/>
  <line x1="50" y1="8" x2="50" y2="84" stroke="${ACC}" stroke-width="6.5"/>
</svg>`);

// 5. Footer Accreditation Seal (220 x 132 — replaces NCEA_logo2.png with enterprise Islamic/Ugandan accreditation emblem)
fs.writeFileSync('public/images/accreditation-badge.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 130" width="215" height="122" role="img" aria-label="MoES, UNEB and UMEA Recognized Islamic Institution">
  <rect x="2" y="2" width="226" height="126" rx="6" fill="rgba(255,255,255,0.06)" stroke="#F2B830" stroke-width="2"/>
  <g transform="translate(16, 18)">
    <polygon points="24,0 30,12 43,9 37,21 48,29 35,34 38,47 26,41 18,52 15,39 2,41 8,29 0,19 13,17" fill="none" stroke="#F2B830" stroke-width="2.2"/>
    <path d="M22 18 A8 8 0 1 0 30 31 A6.5 6.5 0 1 1 22 18 Z" fill="#FFFFFF"/>
  </g>
  <text x="76" y="42" font-family="'ITC Leawood W03 Bold', Georgia, serif" font-weight="700" font-size="22" fill="#FFFFFF" letter-spacing="1">UNEB · MoES</text>
  <text x="76" y="63" font-family="museo-sans, sans-serif" font-weight="700" font-size="12" fill="#F2B830" letter-spacing="2">UMEA &amp; IPLE CENTRE</text>
  <line x1="16" y1="82" x2="214" y2="82" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
  <text x="16" y="100" font-family="museo-sans, sans-serif" font-weight="600" font-size="10.2" fill="#E6EFE9" letter-spacing="0.8">DUAL NATIONAL &amp; ISLAMIC CURRICULUM</text>
  <text x="16" y="115" font-family="museo-sans, sans-serif" font-weight="500" font-size="9.5" fill="#F2B830" letter-spacing="0.8">NSAGGU · WAKISO DISTRICT · UGANDA</text>
</svg>`);

// 6. Illustrated Institutional Milestones Timeline Graphic (for /about-jiddah — matching Bishop Foley's timeline.png!)
fs.writeFileSync('public/images/home/timeline-jiddah.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 260" width="1100" height="260" role="img" aria-label="Jiddah Islamic Schools Institutional Journey">
  <rect width="1100" height="260" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(242,184,48,0.35)" stroke-width="1.5"/>
  <line x1="70" y1="130" x2="1030" y2="130" stroke="#F2B830" stroke-width="4" stroke-dasharray="2 0"/>
  ${[
    [110, 'FOUNDATION', 'Nsaggu Campus', 'Established along Nakawuka Rd'],
    [330, 'DUAL TRACK', 'NCDC & Theology', 'Nursery to P.7 Day & Boarding'],
    [550, 'TAHFEEDH WING', 'Hifdh & 6 Mutuun', 'Full-time residential centre'],
    [770, 'DUAL EXAMS', 'P.6 IPLE & P.7 PLE', 'National & Islamic distinction'],
    [990, '2027 VISION', 'CAPE & Growth', 'Swimming, ICT, Sports & Bursary'],
  ].map(([x, tag, title, sub], idx) => {
    const top = idx % 2 === 0;
    const cy = top ? 56 : 198;
    return `<g>
      <line x1="${x}" y1="130" x2="${x}" y2="${top ? 88 : 172}" stroke="#E57217" stroke-width="2.5"/>
      <circle cx="${x}" cy="130" r="11" fill="#071D12" stroke="#F2B830" stroke-width="4"/>
      <text x="${x}" y="${cy - 16}" text-anchor="middle" font-family="museo-sans, sans-serif" font-weight="800" font-size="11" letter-spacing="2" fill="#E57217">${tag}</text>
      <text x="${x}" y="${cy + 4}" text-anchor="middle" font-family="'ITC Leawood W03 Bold', Georgia, serif" font-weight="700" font-size="16" fill="#FFFFFF">${title}</text>
      <text x="${x}" y="${cy + 23}" text-anchor="middle" font-family="museo-sans, sans-serif" font-size="12" fill="#D5E5DC">${sub}</text>
    </g>`;
  }).join('')}
</svg>`);

// 7. Rich Multi-Layered Campus & Masjid Subfooter Skyline (matching Bishop Foley's subfooter.png visual grandeur)
fs.writeFileSync('public/images/subfooter-home.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 220" width="1600" height="220" preserveAspectRatio="xMidYMax slice">
  <defs>
    <linearGradient id="skyGlow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FDF4E3" stop-opacity="0.85"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="220" fill="url(#skyGlow)"/>
  <!-- Distant Wakiso Hills -->
  <path d="M0 190 Q240 135 520 175 T1080 160 T1600 178 L1600 220 L0 220 Z" fill="#D7E8DD"/>
  <!-- Mid-ground Academic Blocks & Arches -->
  <path d="M40 220 V148 L120 118 L200 148 V220 Z M230 220 V152 H440 V220 Z M1160 220 V150 H1380 V220 Z M1410 220 V146 L1490 118 L1570 146 V220 Z" fill="#1A5C38" opacity="0.85"/>
  <!-- Central Campus Masjid Dome & Twin Minarets Silhouette -->
  <rect x="650" y="72" width="18" height="148" fill="#0F3522"/>
  <polygon points="659,42 647,72 671,72" fill="#E57217"/>
  <circle cx="659" cy="36" r="5" fill="#F2B830"/>
  <rect x="932" y="72" width="18" height="148" fill="#0F3522"/>
  <polygon points="941,42 929,72 953,72" fill="#E57217"/>
  <circle cx="941" cy="36" r="5" fill="#F2B830"/>
  <path d="M700 220 V142 C700 84 900 84 900 142 V220 Z" fill="#0F3522"/>
  <circle cx="800" cy="78" r="6" fill="#F2B830"/>
  <!-- Foreground Arcade & Base -->
  <path d="M0 206 H1600 V220 H0 Z" fill="#0F3522"/>
  <rect y="203" width="1600" height="4" fill="#E57217"/>
</svg>`);

console.log('Crafted all real Jiddah photos, MegaMenu thumbs, architectural logos, heavy icons, timeline, seal, and subfooter!');
