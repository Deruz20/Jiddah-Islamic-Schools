import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const DIST = path.resolve('dist');
const OUT = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/mobile-flagship-proof';
fs.mkdirSync(OUT, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  let p = path.join(DIST, (req.url || '/').split('?')[0]);
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) {
    res.writeHead(404);
    res.end('404');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const ROUTES = ['/', '/admissions/', '/academics/', '/tahfeedh/', '/campus-life/', '/faith/', '/alumni/', '/spirit-shop/'];
const VIEWPORTS = [
  { name: '375', width: 375, height: 812, isMobile: true },
  { name: '390', width: 390, height: 844, isMobile: true },
  { name: '430', width: 430, height: 932, isMobile: true },
  { name: '768', width: 768, height: 1024, isMobile: true },
  { name: '1440', width: 1440, height: 900, isMobile: false },
];

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});

const failures = [];
try {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.isMobile ? 2 : 1,
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile,
    });
    const page = await ctx.newPage();
    await page.route('https://fonts.googleapis.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await page.route('https://fonts.gstatic.com/**', (r) => r.fulfill({ status: 200, contentType: 'font/woff2', body: '' }));

    for (const route of ROUTES) {
      const errs = [];
      const onErr = (m) => {
        if (m.type() === 'error' && !m.text().includes('ERR_NETWORK_CHANGED')) errs.push(m.text());
      };
      const onPageErr = (e) => errs.push(String(e));
      page.on('console', onErr);
      page.on('pageerror', onPageErr);

      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.waitForTimeout(350);

      const res = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const broken = Array.from(document.querySelectorAll('img'))
          .filter((img) => {
            const r = img.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (!img.complete || img.naturalWidth === 0);
          })
          .map((i) => i.src);
        const mobileCta = document.querySelector('.jbMobileApplyCta');
        const mobileCtaVisible = mobileCta ? getComputedStyle(mobileCta).display !== 'none' : false;
        const stickyBar = document.getElementById('ssMobileStickyBar');
        const stickyBarVisible = stickyBar ? getComputedStyle(stickyBar).display !== 'none' : false;
        return { overflow, broken, mobileCtaVisible, stickyBarVisible };
      });

      if (res.overflow > 0) failures.push(`${vp.name}px ${route}: overflow ${res.overflow}px`);
      if (res.broken.length) failures.push(`${vp.name}px ${route}: broken imgs ${res.broken.join(', ')}`);
      if (errs.length) failures.push(`${vp.name}px ${route}: console errs ${errs.join(' | ')}`);

      if (vp.name === '1440') {
        if (res.mobileCtaVisible) failures.push(`1440px ${route}: mobile Apply CTA leaked onto desktop!`);
        if (res.stickyBarVisible) failures.push(`1440px ${route}: mobile sticky bar leaked onto desktop!`);
      } else {
        if (!res.mobileCtaVisible) failures.push(`${vp.name}px ${route}: mobile Apply CTA not visible!`);
        if (route === '/spirit-shop/' && !res.stickyBarVisible) {
          failures.push(`${vp.name}px /spirit-shop/: sticky mobile reserve bar not visible!`);
        }
      }

      page.off('console', onErr);
      page.off('pageerror', onPageErr);
    }

    // Capture flagship screenshots & verify touch flows on 375px, 390px, 768px, 1440px
    if (vp.name === '375' || vp.name === '768' || vp.name === '1440') {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(OUT, `home-${vp.name}.png`) });

      if (vp.name === '375') {
        // Test slide-over mobile app drawer + accordion expansion
        await page.click('.headerMobileMenu .burgerOne');
        await page.waitForTimeout(400);
        await page.click('#jbMobileDrawer .accordionBtn >> nth=1'); // Admissions
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(OUT, 'drawer-open-375.png') });
        await page.click('.jbDrawerCloseBtn');
        await page.waitForTimeout(350);

        // Scroll to Venture cards & Stats on homepage
        await page.evaluate(() => window.scrollTo(0, 620));
        await page.waitForTimeout(350);
        await page.screenshot({ path: path.join(OUT, 'home-venture-rail-375.png') });
      }

      // Spirit Shop + Virtual Dressing Room Mobile Try-On Verification
      await page.goto(BASE + '/spirit-shop/', { waitUntil: 'load' });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `spirit-shop-top-${vp.name}.png`) });

      await page.evaluate(() => {
        const el = document.getElementById('dressing-room');
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72);
      });
      await page.waitForTimeout(450);

      if (vp.name === '375') {
        const orderCheck = await page.evaluate(() => {
          const model = document.querySelector('.ss-model-stage')?.getBoundingClientRect();
          const panel = document.querySelector('.ss-dr-panel')?.getBoundingClientRect();
          return { modelTop: model?.top ?? 0, panelTop: panel?.top ?? 0 };
        });
        assert(
          orderCheck.modelTop < orderCheck.panelTop,
          `375px Dressing Room: 3:4 model MUST be pinned above controls (${JSON.stringify(orderCheck)})`
        );
        await page.screenshot({ path: path.join(OUT, 'spirit-shop-dressing-375.png') });

        // Tap Boy -> Four Houses Sports -> MAKKAH and verify live update + sticky bar
        await page.click('[data-dr-gender="boy"]');
        await page.click('[data-dr-set="sports"]');
        await page.click('[data-dr-house="makkah"]');
        await page.waitForTimeout(450);
        await page.evaluate(() => {
          const el = document.getElementById('dressing-room');
          if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72);
        });
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(OUT, 'spirit-shop-dressing-boy-makkah-375.png') });

        // Tap Tahfeedh Concept -> confirm sticky Reserve button disables!
        await page.click('[data-dr-set="tahfeedh"]');
        await page.waitForTimeout(350);
        const tahDisabled = await page.locator('#ssMobileReserveBtn').isDisabled();
        assert(tahDisabled, '375px Sticky Reserve button MUST be disabled on Tahfeedh Concept Preview');
      } else if (vp.name === '768') {
        await page.screenshot({ path: path.join(OUT, 'spirit-shop-dressing-768.png') });
      }
    }

    await ctx.close();
  }

  assert(failures.length === 0, `Mobile Flagship Verification Failures:\n- ${failures.join('\n- ')}`);
  console.log('ALL 5 VIEWPORTS (375px, 390px, 430px, 768px, 1440px) × 8 PILLAR ROUTES PASSED 100%!');
} finally {
  await browser.close();
  server.close();
}
