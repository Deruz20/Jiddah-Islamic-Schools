// Studio-grade Jiddah Islamic Schools media pipeline:
// Combines editorial golden-hour campus & Tahfeedh scenes, programmatic studio portrait retouching
// (warm color grade + shallow DOF bokeh), and live-action Nsaggu video reels.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HOME = path.resolve('public/images/home');
const REAL = path.resolve('public/images/real');
const SITE = path.resolve('public/images/site');
const UNIFORMS = path.resolve('public/images/uniforms');
const MM = path.resolve('public/images/megamenu');
const VIDEOS = path.resolve('public/videos');
const TMP = '/tmp/jiddah_studio_build';

for (const dir of [HOME, REAL, SITE, UNIFORMS, MM, VIDEOS, TMP]) {
  fs.mkdirSync(dir, { recursive: true });
}

const STUDIO = {
  welcomeDuo: '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/welcome_duo_gen_1797280996050.jpg',
  campusGolden: '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/campus_golden_hour_establishing_1797326871248.jpg',
  tahfeedhHall: '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/quran_tahfeedh_hall_1797326872525.jpg',
};

const ARCHIVE = {
  assemblyVideo: '/mnt/backup/swim-shorts/VID_20260415_110751.mp4',
  courtyardDrills: '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/content/260224_073215.mp4',
  booksVideo: '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/jiddah edits/VID_20260306_101403.mp4',
  writingVideo: '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/jiddah edits/VID_20260306_101733.mp4',
  iftarVideo: '/mnt/backup/old-pc_desktop/jiddah_unique/CapCut-videos/0317 (2).mp4',
};

const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] });
const copyResize = (src, dest, w, h, gravity = 'Center', q = 88) => {
  run('convert', [src, '-resize', `${w}x${h}^`, '-gravity', gravity, '-extent', `${w}x${h}`, '-quality', String(q), dest]);
};

// 1. Cutout Welcome Duo (pure transparent studio WebP)
execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageDraw
im = Image.open('${STUDIO.welcomeDuo}').convert('RGBA')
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
`,
]);

// 2. Golden-hour Subfooter seamless top-white photographic fade from architectural colonnade
execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageEnhance
src = Image.open('${STUDIO.campusGolden}').convert('RGB')
src = src.resize((1440, 810), Image.LANCZOS)
src = ImageEnhance.Color(src).enhance(1.06)
src = ImageEnhance.Contrast(src).enhance(1.04)

canvas = Image.new('RGBA', (1440, 760), (255, 255, 255, 255))
alpha = Image.new('L', (1440, 680), 255)
px = alpha.load()
for y in range(250):
    val = int(255 * ((y / 250.0) ** 2.0))
    for x in range(1440):
        px[x, y] = val

bg_crop = src.crop((0, 130, 1440, 810)).convert('RGBA')
canvas.paste(bg_crop, (0, 80), alpha)
canvas.convert('RGB').save('${HOME}/subfooter-jiddah.webp', 'WEBP', quality=90)
`,
]);

// 3. Programmatic Photoshop-Grade Retouching on Real Jiddah Uniform Portraits (warm grade + radial shallow DOF bokeh)
const uniformCrops = [
  ['boy-regular.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0031.jpg', [0.05, 0.28, 0.88, 0.89], 720, 840],
  ['boy-sport-orange.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0035.jpg', [0.04, 0.39, 0.87, 0.90], 720, 840],
  ['boy-sweater.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0040.jpg', [0.05, 0.35, 0.86, 0.90], 720, 840],
  ['boy-blue-house.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0067.jpg', [0.05, 0.37, 0.88, 0.89], 720, 840],
  ['girl-green-house.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0064.jpg', [0.06, 0.36, 0.89, 0.89], 720, 840],
  ['girl-green-house-alt.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0033.jpg', [0.06, 0.38, 0.89, 0.90], 720, 840],
  ['girl-weekend.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0045.jpg', [0.05, 0.34, 0.88, 0.88], 720, 840],
  ['girl-regular-dress.webp', '/mnt/backup/old-pc_desktop/jiddah_unique/POSTER/IMG-20260714-WA0100.jpg', [0.05, 0.31, 0.88, 0.90], 720, 840],
];

execFileSync('python3', [
  '-c',
  `
from PIL import Image, ImageOps, ImageEnhance, ImageFilter
import json, math

for fn, src, (x0,y0,x1,y1), tw, th in json.loads('''${JSON.stringify(uniformCrops)}'''):
    im = ImageOps.exif_transpose(Image.open(src).convert('RGB'))
    W, H = im.size
    cr = im.crop((int(W*x0), int(H*y0), int(W*x1), int(H*y1)))
    sc = max(tw / cr.size[0], th / cr.size[1])
    cr = cr.resize((int(cr.size[0]*sc), int(cr.size[1]*sc)), Image.LANCZOS)
    cx = (cr.size[0] - tw) // 2
    cy = max(0, (cr.size[1] - th) // 6)
    cr = cr.crop((cx, cy, cx + tw, cy + th))

    # Subtle studio editorial color grading: balanced warmth, clarity & richness
    cr = ImageEnhance.Contrast(cr).enhance(1.07)
    cr = ImageEnhance.Color(cr).enhance(1.12)
    cr = ImageEnhance.Sharpness(cr).enhance(1.14)

    # Radial shallow-DOF soft background bokeh preserving crisp center subject
    blurred = cr.filter(ImageFilter.GaussianBlur(radius=5.5))
    mask = Image.new('L', (tw, th), 0)
    mpx = mask.load()
    mx, my = tw * 0.5, th * 0.44
    for y in range(th):
        dy = (y - my) / (th * 0.52)
        for x in range(tw):
            dx = (x - mx) / (tw * 0.46)
            dist = math.sqrt(dx*dx + dy*dy)
            if dist <= 0.68:
                val = 255
            elif dist >= 1.18:
                val = 55
            else:
                t = (dist - 0.68) / 0.50
                val = int(255 - 200 * (t * t))
            mpx[x, y] = val
    out = Image.composite(cr, blurred, mask)
    out.save('${UNIFORMS}/' + fn, 'WEBP', quality=88)
print('Retouched 8 studio uniform portraits!')
`,
]);

// 4. Deploy Golden-Hour Campus & Sunlit Tahfeedh Hall across Key Hero, Banner, MegaMenu & Pillar Slots
copyResize(STUDIO.campusGolden, path.join(REAL, 'hero-poster.webp'), 1440, 810);
copyResize(STUDIO.campusGolden, path.join(SITE, 'school-facade-wide.webp'), 1440, 810);
copyResize(STUDIO.campusGolden, path.join(SITE, 'banner-campus.webp'), 1440, 720);
copyResize(STUDIO.campusGolden, path.join(SITE, 'banner-about.webp'), 1440, 720);
copyResize(STUDIO.campusGolden, path.join(REAL, 'campus-facade.webp'), 1440, 810);
copyResize(STUDIO.campusGolden, path.join(MM, 'mm-about.jpg'), 247, 247);

copyResize(STUDIO.tahfeedhHall, path.join(HOME, 'experience-campus.webp'), 1440, 760);
copyResize(STUDIO.tahfeedhHall, path.join(REAL, 'jiddah-faith-quran.webp'), 1440, 810);
copyResize(STUDIO.tahfeedhHall, path.join(SITE, 'banner-tahfeedh.webp'), 1440, 720);
copyResize(STUDIO.tahfeedhHall, path.join(SITE, 'banner-faith.webp'), 1440, 720);
copyResize(STUDIO.tahfeedhHall, path.join(MM, 'mm-tahfeedh.jpg'), 247, 247);
copyResize(STUDIO.tahfeedhHall, path.join(MM, 'mm-faith.jpg'), 247, 247);

// 5. Elevated Cinema Hero Loop: Golden-Hour Campus Glide -> Live Assembly -> Sunlit Tahfeedh Glide -> Courtyard Drills -> Jiddah Books
const makeStillMotion = (imgPath, dur, idx, zoomDir = 'in') => {
  const out = path.join(TMP, `hero_s_${idx}.mp4`);
  const frames = Math.round(dur * 24);
  const expr = zoomDir === 'in'
    ? `min(zoom+0.0011,1.10)`
    : `max(1.10-0.0011*on,1.0)`;
  run('ffmpeg', [
    '-y', '-loop', '1', '-i', imgPath,
    '-vf', `scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,zoompan=z='${expr}':d=${frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1280x720:fps=24,eq=contrast=1.04:saturation=1.06`,
    '-t', String(dur), '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '24', '-pix_fmt', 'yuv420p', out,
  ]);
  return out;
};

const cutLive = (src, ss, dur, idx) => {
  const out = path.join(TMP, `hero_l_${idx}.mp4`);
  run('ffmpeg', [
    '-y', '-ss', String(ss), '-t', String(dur), '-i', src,
    '-vf', 'scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=24,eq=contrast=1.05:saturation=1.08',
    '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '24', '-pix_fmt', 'yuv420p', out,
  ]);
  return out;
};

const h0 = makeStillMotion(STUDIO.campusGolden, 3.8, 0, 'in');
const h1 = cutLive(ARCHIVE.assemblyVideo, 194.5, 3.4, 1);
const h2 = makeStillMotion(STUDIO.tahfeedhHall, 3.8, 2, 'out');
const h3 = cutLive(ARCHIVE.courtyardDrills, 20.0, 3.4, 3);
const h4 = cutLive(ARCHIVE.writingVideo, 17.5, 3.4, 4);

const heroMp4 = path.join(VIDEOS, 'JiddahHero.mp4');
const heroWebm = path.join(VIDEOS, 'JiddahHero.webm');

run('ffmpeg', [
  '-y', '-i', h0, '-i', h1, '-i', h2, '-i', h3, '-i', h4,
  '-filter_complex',
  '[0:v][1:v]xfade=transition=fade:duration=0.55:offset=3.25[v01];' +
  '[v01][2:v]xfade=transition=fade:duration=0.55:offset=6.10[v012];' +
  '[v012][3:v]xfade=transition=fade:duration=0.55:offset=9.35[v0123];' +
  '[v0123][4:v]xfade=transition=fade:duration=0.55:offset=12.20[vout]',
  '-map', '[vout]', '-c:v', 'libx264', '-crf', '26', '-preset', 'medium', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', heroMp4,
]);
run('ffmpeg', [
  '-y', '-i', heroMp4, '-c:v', 'libvpx-vp9', '-crf', '35', '-b:v', '0', '-deadline', 'good', '-cpu-used', '4', '-an', heroWebm,
]);

console.log('Rebuilt studio-retouched portraits, golden-hour campus/Tahfeedh visuals & elevated cinema Hero:', {
  heroMp4MB: (fs.statSync(heroMp4).size / 1048576).toFixed(2),
  heroWebmMB: (fs.statSync(heroWebm).size / 1048576).toFixed(2),
});
