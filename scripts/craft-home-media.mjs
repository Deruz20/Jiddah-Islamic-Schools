// Downloads curated Unsplash photography, crafts sculpted transparent Welcome arch visual,
// generates optimized WebP homepage & megamenu imagery, and encodes a cinema-grade 720p Hero montage.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HOME = path.resolve('public/images/home');
const HERO_TMP = path.resolve('/tmp/hero_build');
const REAL = path.resolve('public/images/real');
const MM = path.resolve('public/images/megamenu');
fs.mkdirSync(HOME, { recursive: true });
fs.mkdirSync(HERO_TMP, { recursive: true });

// Curated Unsplash IDs selected from visual contact sheets (sheet_s.jpg, sheet2_s.jpg, sheet3_s.jpg)
const STOCK_URLS = {
  // Bright primary classroom raising hands (Hero frame 1 & Academics)
  classroom_hands: 'https://images.unsplash.com/photo-1627423896085-e3e694d88e40',
  // Hijabi schoolgirls smiling over workbooks (Musilm studies / Perspectives / Testimonials)
  hijab_study: 'https://images.unsplash.com/photo-1709054695392-f265656c709e',
  // Qur'an memorization in serene lush greenery (Tahfeedh / Hero scene 3)
  quran_nature: 'https://images.unsplash.com/photo-1620400877001-f9aa4df5e726',
  // Scholars in white/green attire reading classical Islamic books outdoors
  santri_books: 'https://images.unsplash.com/photo-1589897780730-881167580388',
  // Joyful African students celebrating outside campus building
  campus_celebrate: 'https://images.unsplash.com/photo-1627423896023-295969128d93',
  // Smiling boy in forest-green & gold uniform sweater with white folder (Welcome primary figure)
  welcome_boy_green: 'https://images.unsplash.com/photo-1744809482817-9a9d4fc280af',
  // Smiling young girl in emerald-green graduation gown (Welcome companion / Nursery grad)
  welcome_girl_grad: 'https://images.unsplash.com/photo-1708534299636-e7f128287c07',
  // Sunlit glass study hall pupil with textbook (Ask Amina card)
  scholar_library: 'https://images.unsplash.com/photo-1617689135833-64e6f715d9d8',
  // African graduates in black & gold gowns (Ask Graduates card)
  grads_gold: 'https://images.unsplash.com/photo-1657891666789-9308339b1d45',
  // Teacher guiding children around bright table (Nursery testimonial / ECD)
  nursery_table: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd',
  // Primary children focused writing at green desks (Academics)
  green_desks: 'https://images.unsplash.com/photo-1509099863731-ef4bff19e808',
  // Sunlit architectural study hall interior (Experience CTA backdrop)
  sunlit_hall: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f',
  // Overhead green athletics & running track pitch (CAPE testimonial)
  sports_aerial: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018',
};

// Verify actual photo URLs directly from the Unsplash JSON metadata saved in /tmp/stock*/meta.json
const idToRaw = new Map();
for (const mf of ['/tmp/stock/meta.json', '/tmp/stock2/meta.json', '/tmp/stock3/meta.json']) {
  if (!fs.existsSync(mf)) continue;
  for (const p of JSON.parse(fs.readFileSync(mf, 'utf8'))) {
    idToRaw.set(p.id, p.urls.raw.split('?')[0]);
  }
}

const PICKS = {
  classroom_hands: { id: 'M-4lFg1Xfag', w: 1600, h: 900 },
  hijab_study: { id: 'FMk_-rH3zjg', w: 1600, h: 900 },
  quran_nature: { id: '2q119zNNVyI', w: 1600, h: 900 },
  santri_books: { id: 'Is4G8J1gqE8', w: 1600, h: 900 },
  campus_celebrate: { id: 'Z-KCM4gK8C8', w: 1600, h: 900 },
  welcome_boy_green: { id: 'hgw5SqtEIT8', w: 900, h: 1120 },
  welcome_girl_grad: { id: 'JnFKGfAyIUE', w: 900, h: 1120 },
  scholar_library: { id: 'ZGQKW-nIW8o', w: 900, h: 1050 },
  grads_gold: { id: 'J2jdh2Wiw-8', w: 900, h: 1050 },
  nursery_table: { id: 'kPkRpy6pIIg', w: 1100, h: 740 },
  green_desks: { id: 'feU8G7E5ODI', w: 1100, h: 740 },
  sunlit_hall: { id: '28kbX8GdipE', w: 1600, h: 900 },
  sports_aerial: { id: 'XFxcz2fzUNM', w: 1100, h: 740 },
  laughing_peers: { id: 'BGvLIb1wriA', w: 1100, h: 740 },
  educator_mentor: { id: 'JvS_AaDbzzw', w: 900, h: 1050 },
};

const rawDownloads = {};
for (const [key, spec] of Object.entries(PICKS)) {
  const base = idToRaw.get(spec.id);
  if (!base) throw new Error(`Missing Unsplash ID in meta cache: ${spec.id}`);
  const outPath = path.join(HERO_TMP, `${key}.jpg`);
  const url = `${base}?w=${spec.w}&h=${spec.h}&fit=crop&crop=faces,center&q=86&fm=jpg`;
  if (!fs.existsSync(outPath) || fs.statSync(outPath).size < 10000) {
    execFileSync('curl', ['-sSL', '--fail', '-m', '35', '-o', outPath, url]);
  }
  rawDownloads[key] = outPath;
}
console.log('Downloaded high-res curated source assets:', Object.keys(rawDownloads).length);

// 1. Export clean optimized WebP images for Homepage sections & MegaMenus
const saveWebp = (src, dest, w, h, q = 84) => {
  execFileSync('convert', [
    src,
    '-resize', `${w}x${h}^`,
    '-gravity', 'North',
    '-extent', `${w}x${h}`,
    '-modulate', '103,106,100',
    '-quality', String(q),
    dest,
  ]);
};

saveWebp(rawDownloads.hijab_study, path.join(REAL, 'hero-poster.webp'), 1280, 720, 84);
saveWebp(rawDownloads.sunlit_hall, path.join(HOME, 'experience-campus.webp'), 1600, 900, 82);
saveWebp(rawDownloads.scholar_library, path.join(HOME, 'perspective-scholar.webp'), 720, 860, 84);
saveWebp(rawDownloads.grads_gold, path.join(HOME, 'perspective-graduates.webp'), 720, 860, 84);
saveWebp(rawDownloads.educator_mentor, path.join(HOME, 'perspective-educator.webp'), 720, 860, 84);

// Testimonials 1–6 (vibrant balanced landscape)
saveWebp(rawDownloads.hijab_study, path.join(HOME, 'test-1.webp'), 1000, 680, 83);
saveWebp(rawDownloads.grads_gold, path.join(HOME, 'test-2.webp'), 1000, 680, 83);
saveWebp(rawDownloads.sports_aerial, path.join(HOME, 'test-3.webp'), 1000, 680, 83);
saveWebp(rawDownloads.santri_books, path.join(HOME, 'test-4.webp'), 1000, 680, 83);
saveWebp(rawDownloads.nursery_table, path.join(HOME, 'test-5.webp'), 1000, 680, 83);
saveWebp(rawDownloads.green_desks, path.join(HOME, 'test-6.webp'), 1000, 680, 83);

// MegaMenu 247x247 crisp thumbnails matching Jiddah pillars
const saveMm = (src, dest) => {
  execFileSync('convert', [src, '-resize', '247x247^', '-gravity', 'Center', '-extent', '247x247', '-quality', '86', dest]);
};
saveMm(rawDownloads.campus_celebrate, path.join(MM, 'mm-about.jpg'));
saveMm(rawDownloads.welcome_boy_green, path.join(MM, 'mm-admissions.jpg'));
saveMm(rawDownloads.green_desks, path.join(MM, 'mm-academics.jpg'));
saveMm(rawDownloads.quran_nature, path.join(MM, 'mm-tahfeedh.jpg'));
saveMm(rawDownloads.sports_aerial, path.join(MM, 'mm-campus.jpg'));
saveMm(rawDownloads.santri_books, path.join(MM, 'mm-faith.jpg'));
saveMm(rawDownloads.grads_gold, path.join(MM, 'mm-parents.jpg'));

// 2. Sculpt transparent Welcome Visual (Bishop Foley 920x1288 studio floating aesthetic — NO rectangular border!)
execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageDraw
import os

W, H = 760, 860
canvas = Image.new('RGBA', (W, H), (255, 255, 255, 0))

def make_arch(path, aw, ah, border_color, border_w=8):
    im = Image.open(path).convert('RGBA')
    iw, ih = im.size
    # Cover the full (aw, ah) box with zero underrun so crop never creates an empty edge
    scale = max(aw / iw, ah / ih)
    nw, nh = int(round(iw * scale)), int(round(ih * scale))
    im = im.resize((nw, nh), Image.LANCZOS)
    x0 = max(0, (nw - aw) // 2)
    y0 = max(0, min(nh - ah, (nh - ah) // 5))
    im = im.crop((x0, y0, x0 + aw, y0 + ah))

    # 2x supersampled arch mask + hairline frame for crisp anti-aliased edges
    S = 2
    W2, H2, BW = aw * S, ah * S, border_w * S
    r2 = W2 // 2
    rad_bot = 22 * S

    ring2 = Image.new('RGBA', (W2, H2), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ring2)
    rd.pieslice([0, 0, W2, W2], 180, 360, fill=border_color)
    rd.rounded_rectangle([0, r2 - 2, W2, H2], radius=rad_bot, fill=border_color)
    # Cover upper corners of rounded_rectangle so the arch-spring join stays seamless
    rd.rectangle([0, r2 - 2, W2, r2 + rad_bot], fill=border_color)

    mask2 = Image.new('L', (W2, H2), 0)
    md = ImageDraw.Draw(mask2)
    md.pieslice([BW, BW, W2 - BW, W2 - BW], 180, 360, fill=255)
    md.rounded_rectangle([BW, r2 - 2, W2 - BW, H2 - BW], radius=max(4, rad_bot - BW), fill=255)
    md.rectangle([BW, r2 - 2, W2 - BW, r2 + rad_bot], fill=255)

    ring = ring2.resize((aw, ah), Image.LANCZOS)
    mask = mask2.resize((aw, ah), Image.LANCZOS)

    out = Image.new('RGBA', (aw, ah), (0, 0, 0, 0))
    out.paste(ring, (0, 0), ring)
    out.paste(im, (0, 0), mask)
    return out

boy = make_arch('${rawDownloads.welcome_boy_green}', 450, 620, (12, 107, 60, 255), 8)
girl = make_arch('${rawDownloads.welcome_girl_grad}', 340, 460, (242, 184, 48, 255), 8)

canvas.paste(boy, (24, 24), boy)
canvas.paste(girl, (388, 360), girl)

canvas.save('${HOME}/welcome-students.webp', 'WEBP', quality=90)
print('Crafted transparent Welcome arch collage:', canvas.size)
`,
]);

// 3. Compile smooth 14-second 720p cinema hero montage with gentle Ken-Burns pan/zoom & balanced luminance
// Keeps dark center obsidian title crisp while highlighting warm daylight education frames
const SCENES = [
  rawDownloads.hijab_study,
  rawDownloads.santri_books,
  rawDownloads.quran_nature,
  rawDownloads.campus_celebrate,
];

const clips = [];
for (let i = 0; i < SCENES.length; i++) {
  const clip = path.join(HERO_TMP, `scene_${i}.mp4`);
  // Gentle zoom-in with warm-emerald balanced tone & luminous midtone center (so dark obsidian ADVENTURE? pops!)
  const dir = i % 2 === 0 ? 'min(zoom+0.0012,1.12)' : 'max(1.12-0.0012*on,1.0)';
  const zInit = i % 2 === 0 ? '' : '1.12:';
  execFileSync('ffmpeg', [
    '-y',
    '-loop', '1',
    '-i', SCENES[i],
    '-vf',
    `scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,zoompan=z='${dir}':d=96:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1280x720:fps=24,eq=brightness=0.06:contrast=1.05:saturation=1.08`,
    '-t', '4',
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-r', '24',
    clip,
  ], { stdio: 'ignore' });
  clips.push(clip);
}

const joinedMp4 = path.resolve('public/videos/JiddahHero.mp4');
const joinedWebm = path.resolve('public/videos/JiddahHero.webm');

execFileSync('ffmpeg', [
  '-y',
  '-i', clips[0],
  '-i', clips[1],
  '-i', clips[2],
  '-i', clips[3],
  '-filter_complex',
  '[0:v][1:v]xfade=transition=fade:duration=0.6:offset=3.4[v01];[v01][2:v]xfade=transition=fade:duration=0.6:offset=6.8[v012];[v012][3:v]xfade=transition=fade:duration=0.6:offset=10.2[vout]',
  '-map', '[vout]',
  '-c:v', 'libx264',
  '-crf', '22',
  '-preset', 'medium',
  '-movflags', '+faststart',
  '-pix_fmt', 'yuv420p',
  joinedMp4,
], { stdio: 'ignore' });

execFileSync('ffmpeg', [
  '-y',
  '-i', joinedMp4,
  '-c:v', 'libvpx-vp9',
  '-crf', '31',
  '-b:v', '0',
  '-deadline', 'good',
  '-cpu-used', '4',
  '-an',
  joinedWebm,
], { stdio: 'ignore' });

console.log('Encoded Hero MP4 & WebM:', {
  mp4MB: (fs.statSync(joinedMp4).size / 1048576).toFixed(2),
  webmMB: (fs.statSync(joinedWebm).size / 1048576).toFixed(2),
});
