import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const DIST_DIR = path.resolve('dist');
const SHOT_DIR = path.resolve('docs/screenshots/spirit-shop');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST_DIR, reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const { server, url } = await startStaticServer();
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});

try {
  // ── 1. DESKTOP (1440×900) FULL INTERACTION & VISUAL PROOF ────────────────
  const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktopCtx.newPage();
  await page.route('https://fonts.googleapis.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await page.route('https://fonts.gstatic.com/**', (route) => route.fulfill({ status: 200, contentType: 'font/woff2', body: '' }));
  const deskErrors = [];
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_NETWORK_CHANGED')) deskErrors.push(m.text()); });
  page.on('pageerror', (e) => deskErrors.push(String(e)));

  await page.goto(`${url}/spirit-shop/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);

  const deskOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert(deskOverflow <= 0, `Desktop horizontal overflow: ${deskOverflow}px`);

  const hasCanvas = await page.locator('.ss-stage-canvas').count();
  assert(hasCanvas === 1, 'Three.js stage canvas did not mount on desktop');

  const brokenDeskImgs = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    const broken = [];
    for (const img of imgs) {
      const rect = img.getBoundingClientRect();
      const inView = rect.width > 0 && rect.right > 0 && rect.left < window.innerWidth && rect.top < window.innerHeight;
      if (inView && (!img.complete || img.naturalWidth === 0)) {
        broken.push(`inView:${img.src}`);
      } else if (img.src) {
        const res = await fetch(img.src);
        if (!res.ok) broken.push(`http${res.status}:${img.src}`);
      }
    }
    return broken;
  });
  assert(brokenDeskImgs.length === 0, `Broken images on desktop: ${brokenDeskImgs.join(', ')}`);

  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-storefront.png') });

  // Switch to Four Houses Sports -> capture sports grid -> scroll to 3D Spotlight -> MADIINAH -> Back Print
  await page.click('[data-cat="sports"]');
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-sports-grid.png') });
  await page.evaluate(() => {
    const el = document.getElementById('showroom');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 122);
  });
  await page.waitForTimeout(350);
  await page.click('[data-variant-idx="1"]'); // MADIINAH Red
  await page.waitForTimeout(450);
  await page.click('#ssViewBack');
  await page.waitForTimeout(800);

  const sloganText = await page.locator('#ssSloganBar').textContent();
  assert(sloganText?.includes('MADIINAH') && sloganText?.includes('loose'), `Unexpected slogan text: ${sloganText}`);
  const backImgState = await page.evaluate(() => {
    const img = document.getElementById('ssGarmentImg');
    return { src: img?.src || '', w: img?.naturalWidth || 0, activeView: document.getElementById('ssViewBack')?.className || '' };
  });
  assert(
    backImgState.src.includes('sports-madiinah-girls-back.webp') && backImgState.w > 0,
    `MADIINAH back print cutout failed to load: ${JSON.stringify(backImgState)}`
  );
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-showroom-back.png') });

  // Also capture clean Front Spotlight view of Daily Dress
  await page.click('[data-cat="all"]');
  await page.waitForTimeout(300);
  await page.click('[data-inspect-card="daily-girls-dress"]');
  await page.waitForTimeout(550);
  await page.evaluate(() => {
    const el = document.getElementById('showroom');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 122);
  });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-showroom.png') });

  // Add MADIINAH shirt to Reserve List
  await page.click('#ssAddReserveBtn');
  await page.waitForTimeout(250);
  assert((await page.locator('#ssReserveBadge').textContent())?.trim() === '1', 'Reserve badge did not increment to 1');

  // Verify Tahfeedh Concept Preview (both Boys' 3-design Branded Kanzu & Girls' 2-design Branded Sharia) are marked & NOT reservable
  await page.click('[data-cat="tahfeedh"]');
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-tahfeedh-grid.png') });
  assert((await page.locator('[data-card-id="tahfeedh-boys-kanzu"]').count()) === 1, 'Missing Tahfeedh Boys Branded Kanzu card');
  assert((await page.locator('[data-card-id="tahfeedh-girls-sharia"]').count()) === 1, 'Missing Tahfeedh Girls Branded Sharia card');
  assert(await page.locator('#ssAddReserveBtn').isDisabled(), 'Tahfeedh Add to Reserve button MUST be disabled');
  assert((await page.locator('#ssStageChip').textContent())?.toLowerCase().includes('concept preview'), 'Tahfeedh stage chip missing Concept preview');

  // Virtual Dressing Room Checks
  await page.locator('#dressing-room').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const el = document.getElementById('dressing-room');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 120);
  });
  await page.waitForTimeout(400);
  const aiLabel = await page.locator('.ss-ai-pill').textContent();
  assert(aiLabel?.trim() === 'AI-generated illustration', `Missing AI-generated illustration label: ${aiLabel}`);

  // Pick Boy -> Upper Primary -> Four Houses Sports -> MAKKAH
  await page.click('[data-dr-gender="boy"]');
  await page.click('[data-dr-age="senior"]');
  await page.click('[data-dr-set="sports"]');
  await page.click('[data-dr-house="makkah"]');
  await page.waitForTimeout(500);
  const drImgOk = await page.evaluate(() => {
    const img = document.getElementById('ssDrModelImg');
    return img && img.src.includes('boy-senior-sports-makkah.webp') && img.complete && img.naturalWidth > 0;
  });
  assert(drImgOk, 'Virtual Dressing Room Boy Senior Makkah model failed to load');
  await page.evaluate(() => {
    const el = document.getElementById('dressing-room');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 122);
  });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-dressing-room.png') });

  // Also capture Girl's MADIINAH Sports Kit in Virtual Dressing Room (verifies skirt-trouser + white/black sports socks!)
  await page.click('[data-dr-gender="girl"]');
  await page.click('[data-dr-house="madiinah"]');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-dressing-girls-sports.png') });

  // Verify Boys' Daily + White/Black Kufi Cap Toggle in Virtual Dressing Room
  await page.click('[data-dr-gender="boy"]');
  await page.click('[data-dr-set="daily"]');
  await page.waitForTimeout(300);
  await page.click('[data-dr-cap="black"]');
  await page.waitForTimeout(400);
  const blackCapOk = await page.evaluate(() => {
    const img = document.getElementById('ssDrModelImg');
    return img && img.src.includes('boy-senior-daily-blackcap.webp') && img.complete && img.naturalWidth > 0;
  });
  assert(blackCapOk, 'Boy Black Kufi daily look failed to load');
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-dressing-boy-cap.png') });

  // Verify Tahfeedh in Virtual Dressing Room (Boys 3 Kanzu designs + Girls 2 Sharia designs, strictly non-reservable)
  await page.click('[data-dr-set="tahfeedh"]');
  await page.waitForTimeout(300);
  await page.click('[data-dr-tah-boy="emerald"]');
  await page.evaluate(() => {
    const el = document.getElementById('dressing-room');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 122);
  });
  await page.waitForTimeout(450);
  const boyTahOk = await page.evaluate(() => {
    const img = document.getElementById('ssDrModelImg');
    return img && img.src.includes('boy-senior-tahfeedh-emerald.webp') && img.complete && img.naturalWidth > 0;
  });
  assert(boyTahOk, 'Boy Tahfeedh Emerald Kanzu look failed to load');
  assert(await page.locator('#ssDrReserveAllBtn').isDisabled(), 'Dressing Room Tahfeedh Reserve button MUST be disabled');
  assert(await page.locator('#ssDrConceptPill').isVisible(), 'Dressing Room Tahfeedh Concept preview pill MUST be visible');
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-dressing-tahfeedh-boy.png') });

  await page.click('[data-dr-gender="girl"]');
  await page.evaluate(() => {
    const el = document.getElementById('dressing-room');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 122);
  });
  await page.waitForTimeout(450);
  const girlTahOk = await page.evaluate(() => {
    const img = document.getElementById('ssDrModelImg');
    return img && img.src.includes('girl-senior-tahfeedh-emerald-ivory.webp') && img.complete && img.naturalWidth > 0;
  });
  assert(girlTahOk, 'Girl Tahfeedh Emerald Sharia & Ivory Jilbab look failed to load');
  assert(await page.locator('#ssDrReserveAllBtn').isDisabled(), 'Dressing Room Girl Tahfeedh Reserve button MUST be disabled');
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-dressing-tahfeedh-girl.png') });

  // Switch back to Girl Daily -> Reserve Complete Look -> Open Drawer -> Generate Fitting Slip
  await page.click('[data-dr-gender="girl"]');
  await page.click('[data-dr-set="daily"]');
  await page.waitForTimeout(350);
  await page.click('#ssDrReserveAllBtn');
  await page.waitForTimeout(400);
  await page.fill('#ssParentName', 'Hajjat Amina Nansubuga');
  await page.fill('#ssParentPhone', '+256 705 399 893');
  await page.fill('#ssVisitDay', 'Saturday Morning');
  await page.click('#ssDrawerForm button[type="submit"]');
  await page.waitForTimeout(300);
  const slipCode = (await page.locator('#ssSlipCode').textContent())?.trim() || '';
  assert(slipCode.startsWith('JIS-FIT-2027-'), `Invalid fitting slip code: ${slipCode}`);
  await page.screenshot({ path: path.join(SHOT_DIR, 'desktop-reserve-drawer.png') });

  assert(deskErrors.length === 0, `Desktop console/page errors: ${deskErrors.join(' | ')}`);
  await desktopCtx.close();

  // ── 2. THROTTLED MID-RANGE PHONE (390×844 · 4× CPU · Slow 4G) ────────────
  const mobCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mobPage = await mobCtx.newPage();
  // Route external Google Fonts cleanly under Slow 4G offline/tether emulation so external CDN blips do not skew local page checks
  await mobPage.route('https://fonts.googleapis.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await mobPage.route('https://fonts.gstatic.com/**', (route) => route.fulfill({ status: 200, contentType: 'font/woff2', body: '' }));
  const mobErrors = [];
  // Ignore external CDN/tether blips outside localhost while strictly catching every local or JS error
  mobPage.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('ERR_NETWORK_CHANGED')) mobErrors.push(m.text());
  });
  mobPage.on('pageerror', (e) => mobErrors.push(String(e)));

  const cdp = await mobCtx.newCDPSession(mobPage);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });

  const t0 = Date.now();
  await mobPage.goto(`${url}/spirit-shop/`, { waitUntil: 'load' });
  const loadMs = Date.now() - t0;
  await mobPage.waitForTimeout(800);

  const mobOverflow = await mobPage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert(mobOverflow <= 0, `Mobile 390px horizontal overflow: ${mobOverflow}px`);

  // Measure frame smoothness under 4× CPU throttle during live Three.js + GSAP swap
  const perfStats = await mobPage.evaluate(async () => {
    const times = [];
    let last = performance.now();
    await new Promise((resolve) => {
      let count = 0;
      function step(now) {
        times.push(now - last);
        last = now;
        count++;
        if (count === 10) document.getElementById('ssNextBtn')?.click();
        if (count < 45) requestAnimationFrame(step);
        else resolve();
      }
      requestAnimationFrame(step);
    });
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    const sorted = [...times].sort((a, b) => a - b);
    const p95 = sorted[Math.floor(sorted.length * 0.95)];
    return { avgMs: Number(avg.toFixed(1)), p95Ms: Number(p95.toFixed(1)), fps: Number((1000 / avg).toFixed(1)) };
  });

  await mobPage.screenshot({ path: path.join(SHOT_DIR, 'mobile-showroom-390.png') });

  await mobPage.locator('#dressing-room').scrollIntoViewIfNeeded();
  await mobPage.waitForTimeout(700);
  await mobPage.screenshot({ path: path.join(SHOT_DIR, 'mobile-dressing-room-390.png') });

  assert(mobErrors.length === 0, `Mobile console/page errors: ${mobErrors.join(' | ')}`);
  await mobCtx.close();

  // ── 3. REDUCED MOTION VERIFICATION ───────────────────────────────────────
  const rmCtx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'reduce',
  });
  const rmPage = await rmCtx.newPage();
  await rmPage.route('https://fonts.googleapis.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await rmPage.route('https://fonts.gstatic.com/**', (route) => route.fulfill({ status: 200, contentType: 'font/woff2', body: '' }));
  const rmErrors = [];
  rmPage.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_NETWORK_CHANGED')) rmErrors.push(m.text()); });
  rmPage.on('pageerror', (e) => rmErrors.push(String(e)));

  await rmPage.goto(`${url}/spirit-shop/`, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(400);
  await rmPage.click('#ssNextBtn');
  await rmPage.waitForTimeout(150);
  const rmTitle = await rmPage.locator('#ssSpecTitle').textContent();
  assert(rmTitle?.includes('Veil'), `Reduced motion product swap failed, got: ${rmTitle}`);
  assert(rmErrors.length === 0, `Reduced motion console/page errors: ${rmErrors.join(' | ')}`);
  await rmCtx.close();

  console.log('ALL SPIRIT SHOP VERIFICATION GATES PASSED!');
  console.log(JSON.stringify({
    desktopOverflow: deskOverflow,
    mobile390Overflow: mobOverflow,
    throttledPhoneLoadMs: loadMs,
    throttledPhonePerf: perfStats,
    fittingSlipCode: slipCode,
    consoleErrors: 0,
  }, null, 2));
} finally {
  await browser.close();
  server.close();
}
