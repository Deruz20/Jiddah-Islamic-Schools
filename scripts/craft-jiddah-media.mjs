// Builds curated Jiddah-authentic homepage, uniform showcase, perspective, testimonial,
// MegaMenu, subfooter gate cutout, campus banners, and cinema hero video — zero broken walls or foreign crests!
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HOME = path.resolve('public/images/home');
const REAL = path.resolve('public/images/real');
const SITE = path.resolve('public/images/site');
const UNIFORMS = path.resolve('public/images/uniforms');
const MM = path.resolve('public/images/megamenu');
const HERO_TMP = '/tmp/hero_build';
fs.mkdirSync(HOME, { recursive: true });
fs.mkdirSync(REAL, { recursive: true });
fs.mkdirSync(SITE, { recursive: true });
fs.mkdirSync(UNIFORMS, { recursive: true });
fs.mkdirSync(MM, { recursive: true });
fs.mkdirSync(HERO_TMP, { recursive: true });

// 1. Cutout Welcome Duo (pure transparent WebP via clean PIL floodfill + trim matching Bishop Foley studio cutout)
const WELCOME_SRC = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/welcome_duo_gen_1797280996050.jpg';
execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageDraw
im = Image.open('${WELCOME_SRC}').convert('RGBA')
w, h = im.size
for sx, sy in [(4, 4), (w - 5, 4), (w // 2, int(h * 0.10)), (4, h - 5), (w - 5, h - 5), (int(w * 0.48), int(h * 0.72))]:
    r, g, b, a = im.getpixel((sx, sy))
    if a > 0 and r > 240 and g > 240 and b > 240:
        ImageDraw.floodfill(im, (sx, sy), (255, 255, 255, 0), thresh=26)
bbox = im.getbbox()
if bbox:
    im = im.crop(bbox)
scale = min(740 / im.size[0], 980 / im.size[1])
im = im.resize((int(im.size[0] * scale), int(im.size[1] * scale)), Image.LANCZOS)
im.save('${HOME}/welcome-students.webp', 'WEBP', quality=92)
print('Crafted transparent welcome-students.webp:', im.size)
`,
]);

// 2. Subfooter golden-hour photographic banner fading seamlessly into pure #FFFFFF at top
execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageEnhance

mosque = Image.open('/tmp/asset_audit/eschool/e_03.webp').convert('RGB')
mw, mh = mosque.size
mosque_cr = mosque.crop((int(mw * 0.18), int(mh * 0.04), int(mw * 0.85), int(mh * 0.94)))
mosque_cr = mosque_cr.resize((1440, 840), Image.LANCZOS)
mosque_cr = ImageEnhance.Color(mosque_cr).enhance(1.10)
mosque_cr = ImageEnhance.Brightness(mosque_cr).enhance(1.03)

canvas = Image.new('RGBA', (1440, 740), (255, 255, 255, 255))
alpha = Image.new('L', (1440, 620), 255)
px = alpha.load()
for y in range(260):
    val = int(255 * ((y / 260.0) ** 2.1))
    for x in range(1440):
        px[x, y] = val

bg_crop = mosque_cr.crop((0, 140, 1440, 760)).convert('RGBA')
canvas.paste(bg_crop, (0, 120), alpha)
canvas.convert('RGB').save('${HOME}/subfooter-jiddah.webp', 'WEBP', quality=88)
print('Crafted smooth subfooter-jiddah.webp (1440x740)!')
`,
]);

// 3. Clean zero-text / zero-watermark uniform & activity portraits (no broken panes / no green screen blotches)
const uniformCrops = [
  ['boy-regular.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0031.jpg', [0.05, 0.28, 0.88, 0.89], 720, 840],
  ['boy-sport-orange.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0035.jpg', [0.04, 0.39, 0.87, 0.90], 720, 840],
  ['boy-sweater.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0040.jpg', [0.05, 0.35, 0.86, 0.90], 720, 840],
  ['boy-blue-house.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0067.jpg', [0.05, 0.37, 0.88, 0.89], 720, 840],
  ['girl-green-house.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0064.jpg', [0.06, 0.36, 0.89, 0.89], 720, 840],
  ['girl-green-house-alt.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0033.jpg', [0.06, 0.38, 0.89, 0.90], 720, 840],
  ['girl-weekend.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0045.jpg', [0.05, 0.34, 0.88, 0.88], 720, 840],
  ['girl-regular-dress.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0100.jpg', [0.05, 0.31, 0.88, 0.90], 720, 840],
  ['excursion-mosque.webp', '/tmp/asset_audit/eschool/e_03.webp', [0.16, 0.0, 0.89, 0.94], 1280, 760],
  ['hall-learning.webp', '/tmp/asset_audit/eschool/e_00.webp', [0.08, 0.0, 0.90, 0.96], 1280, 760],
  ['seminar-tent.webp', '/tmp/asset_audit/eschool/e_02.webp', [0.02, 0.02, 0.98, 0.96], 1280, 760],
  ['speaker-girl.webp', '/tmp/asset_audit/eschool/e_05.webp', [0.03, 0.0, 0.64, 0.98], 760, 900],
];

execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageOps
import json

crops = json.loads('''${JSON.stringify(uniformCrops)}''')
for fn, src, (x0,y0,x1,y1), tw, th in crops:
    im = ImageOps.exif_transpose(Image.open(src).convert('RGB'))
    W, H = im.size
    cr = im.crop((int(W*x0), int(H*y0), int(W*x1), int(H*y1)))
    sc = max(tw / cr.size[0], th / cr.size[1])
    cr = cr.resize((int(cr.size[0]*sc), int(cr.size[1]*sc)), Image.LANCZOS)
    cx = (cr.size[0] - tw) // 2
    cy = max(0, (cr.size[1] - th) // 6)
    cr = cr.crop((cx, cy, cx + tw, cy + th))
    cr.save('${UNIFORMS}/' + fn, 'WEBP', quality=86)
print('Exported', len(crops), 'clean Jiddah uniform & excursion WebPs!')
`,
]);

const copyResize = (src, dest, w, h, gravity = 'North', q = 84) => {
  execFileSync('convert', [src, '-resize', `${w}x${h}^`, '-gravity', gravity, '-extent', `${w}x${h}`, '-quality', String(q), dest]);
};

// Replace any broken-glass campus facade photos across /about-jiddah, /contact-us, and banners with distinct clean campus scenes
copyResize(path.join(UNIFORMS, 'excursion-mosque.webp'), path.join(SITE, 'school-facade-wide.webp'), 1440, 780, 'Center', 86);
copyResize(path.join(UNIFORMS, 'seminar-tent.webp'), path.join(REAL, 'campus-facade.webp'), 1440, 780, 'Center', 86);
copyResize(path.join(UNIFORMS, 'hall-learning.webp'), path.join(SITE, 'school-courtyard-wide.webp'), 1440, 780, 'Center', 86);
copyResize(path.join(UNIFORMS, 'hall-learning.webp'), path.join(SITE, 'banner-campus.webp'), 1440, 700, 'Center', 85);
copyResize('/tmp/asset_audit/eschool/e_04.webp', path.join(HOME, 'experience-campus.webp'), 1440, 760, 'Center', 85);
copyResize(path.join(UNIFORMS, 'girl-regular-dress.webp'), path.join(HOME, 'welcome-scholar.webp'), 720, 860, 'North', 85);
copyResize(path.join(UNIFORMS, 'excursion-mosque.webp'), path.join(REAL, 'podium-scholar.webp'), 1280, 760, 'Center', 85);

// Perspectives (720x860 vertical portraits — crisp & natural, zero green screen or tent ceiling!)
copyResize(path.join(UNIFORMS, 'speaker-girl.webp'), path.join(HOME, 'perspective-scholar.webp'), 720, 860, 'Center', 86);
copyResize(path.join(REAL, 'grad-procession.webp'), path.join(HOME, 'perspective-graduates.webp'), 720, 860, 'North', 86);
copyResize(path.join(UNIFORMS, 'hall-learning.webp'), path.join(HOME, 'perspective-educator.webp'), 720, 860, 'Center', 86);

// Testimonials 1-6 (1000x680 landscape)
copyResize(path.join(UNIFORMS, 'excursion-mosque.webp'), path.join(HOME, 'test-1.webp'), 1000, 680, 'Center', 84);
copyResize(path.join(REAL, 'grad-procession.webp'), path.join(HOME, 'test-2.webp'), 1000, 680, 'North', 84);
copyResize(path.join(REAL, 'swim-pool-wide.webp'), path.join(HOME, 'test-3.webp'), 1000, 680, 'Center', 84);
copyResize(path.join(UNIFORMS, 'seminar-tent.webp'), path.join(HOME, 'test-4.webp'), 1000, 680, 'Center', 84);
copyResize(path.join(UNIFORMS, 'hall-learning.webp'), path.join(HOME, 'test-5.webp'), 1000, 680, 'Center', 84);
copyResize('/tmp/asset_audit/eschool/e_05.webp', path.join(HOME, 'test-6.webp'), 1000, 680, 'Center', 84);

// MegaMenu 247x247 thumbnails
copyResize(path.join(UNIFORMS, 'excursion-mosque.webp'), path.join(MM, 'mm-about.jpg'), 247, 247, 'Center', 86);
copyResize(path.join(UNIFORMS, 'boy-regular.webp'), path.join(MM, 'mm-admissions.jpg'), 247, 247, 'North', 86);
copyResize(path.join(UNIFORMS, 'boy-sweater.webp'), path.join(MM, 'mm-academics.jpg'), 247, 247, 'North', 86);
copyResize(path.join(UNIFORMS, 'girl-weekend.webp'), path.join(MM, 'mm-tahfeedh.jpg'), 247, 247, 'North', 86);
copyResize(path.join(UNIFORMS, 'girl-green-house.webp'), path.join(MM, 'mm-campus.jpg'), 247, 247, 'North', 86);
copyResize(path.join(UNIFORMS, 'speaker-girl.webp'), path.join(MM, 'mm-faith.jpg'), 247, 247, 'Center', 86);
copyResize(path.join(REAL, 'grad-procession.webp'), path.join(MM, 'mm-parents.jpg'), 247, 247, 'North', 86);

// Hero Poster & Clean 4-Scene Cinema Montage (100% Jiddah scenes — zero broken glass)
copyResize(path.join(UNIFORMS, 'excursion-mosque.webp'), path.join(REAL, 'hero-poster.webp'), 1280, 720, 'Center', 85);

const SCENES = [
  path.join(UNIFORMS, 'excursion-mosque.webp'),
  '/tmp/asset_audit/eschool/e_04.webp',
  path.join(UNIFORMS, 'hall-learning.webp'),
  path.join(REAL, 'grad-procession.webp'),
];

const clips = [];
for (let i = 0; i < SCENES.length; i++) {
  const clip = path.join(HERO_TMP, `scene_j_${i}.mp4`);
  const dir = i % 2 === 0 ? 'min(zoom+0.0012,1.12)' : 'max(1.12-0.0012*on,1.0)';
  execFileSync('ffmpeg', [
    '-y', '-loop', '1', '-i', SCENES[i],
    '-vf',
    `scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,zoompan=z='${dir}':d=96:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1280x720:fps=24,eq=brightness=0.05:contrast=1.05:saturation=1.06`,
    '-t', '4', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '24', clip,
  ], { stdio: 'ignore' });
  clips.push(clip);
}

const joinedMp4 = path.resolve('public/videos/JiddahHero.mp4');
const joinedWebm = path.resolve('public/videos/JiddahHero.webm');

execFileSync('ffmpeg', [
  '-y', '-i', clips[0], '-i', clips[1], '-i', clips[2], '-i', clips[3],
  '-filter_complex',
  '[0:v][1:v]xfade=transition=fade:duration=0.6:offset=3.4[v01];[v01][2:v]xfade=transition=fade:duration=0.6:offset=6.8[v012];[v012][3:v]xfade=transition=fade:duration=0.6:offset=10.2[vout]',
  '-map', '[vout]', '-c:v', 'libx264', '-crf', '22', '-preset', 'medium', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', joinedMp4,
], { stdio: 'ignore' });

execFileSync('ffmpeg', [
  '-y', '-i', joinedMp4, '-c:v', 'libvpx-vp9', '-crf', '31', '-b:v', '0', '-deadline', 'good', '-cpu-used', '4', '-an', joinedWebm,
], { stdio: 'ignore' });

console.log('Rebuilt clean Jiddah uniform, campus, perspective & hero assets:', {
  mp4MB: (fs.statSync(joinedMp4).size / 1048576).toFixed(2),
  webmMB: (fs.statSync(joinedWebm).size / 1048576).toFixed(2),
});
