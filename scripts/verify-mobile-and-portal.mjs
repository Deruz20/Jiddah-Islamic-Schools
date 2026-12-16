import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const distDir = path.resolve('dist');
const mobileOut = path.resolve('docs/screenshots/mobile');
const portalOut = path.resolve('docs/screenshots/portal');
fs.mkdirSync(mobileOut, { recursive: true });
fs.mkdirSync(portalOut, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
  } else if (!fs.existsSync(filePath)) {
    filePath = path.join(distDir, '404.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(filePath.endsWith('404.html') ? 404 : 200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;
console.log(`Serving ./dist at ${baseUrl}`);

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });

try {
  // ==========================================================
  // PART 1: DESKTOP INTERACTIVE FAMILY PORTAL END-TO-END PROOF
  // ==========================================================
  const deskCtx = await browser.newContext({ viewport: { width: 1366, height: 840 }, reducedMotion: 'reduce' });
  const deskPage = await deskCtx.newPage();
  const deskErrors = [];
  deskPage.on('pageerror', (e) => deskErrors.push(e.message));
  deskPage.on('console', (m) => { if (m.type() === 'error') deskErrors.push(m.text()); });

  await deskPage.goto(`${baseUrl}/family-portal`, { waitUntil: 'networkidle' });
  await deskPage.waitForTimeout(300);
  await deskPage.screenshot({ path: path.join(portalOut, 'family-portal-desktop-overview.png') });

  // Switch to Amina Nakato (43% Pending)
  await deskPage.locator('[data-child="amina"]').first().click();
  await deskPage.waitForTimeout(200);

  // Switch to Tuition & Payments tab
  await deskPage.locator('[data-tab="finance"]').first().click();
  await deskPage.waitForTimeout(200);
  const beforeBadge = await deskPage.locator('#finClearancePill').textContent();
  await deskPage.screenshot({ path: path.join(portalOut, 'family-portal-desktop-payments.png') });

  // Click Clear 50% Rule quick button and simulate payment
  await deskPage.locator('[data-quick-amt="half"]').first().click();
  await deskPage.waitForTimeout(150);
  await deskPage.locator('#simPayForm button[type="submit"]').click();
  await deskPage.waitForTimeout(250);
  const afterBadge = await deskPage.locator('#finClearancePill').textContent();
  const receiptText = await deskPage.locator('#liveReceiptBox').textContent();
  const receiptVisible = await deskPage.locator('#liveReceiptBox').isVisible();
  await deskPage.screenshot({ path: path.join(portalOut, 'family-portal-desktop-receipt.png') });

  // Test Attendance & QR Gate Pass
  await deskPage.locator('[data-tab="boarding"]').first().click();
  await deskPage.waitForTimeout(200);
  await deskPage.locator('#qrPassForm button[type="submit"]').click();
  await deskPage.waitForTimeout(200);
  const qrVisible = await deskPage.locator('#qrPassOut svg').isVisible();
  await deskPage.screenshot({ path: path.join(portalOut, 'family-portal-desktop-qrpass.png') });

  // Switch to Yusuf Kigozi -> Tahfeedh & Mutuun tab
  await deskPage.locator('[data-child="yusuf"]').first().click();
  await deskPage.waitForTimeout(150);
  await deskPage.locator('[data-tab="tahfeedh"]').first().click();
  await deskPage.waitForTimeout(200);
  const juzCount = await deskPage.locator('#juzGrid .fp-juz-cell').count();
  await deskPage.screenshot({ path: path.join(portalOut, 'family-portal-desktop-tahfeedh.png') });

  console.log('=== FAMILY PORTAL INTERACTIVE E2E ===');
  console.log({ beforeBadge: beforeBadge?.trim(), afterBadge: afterBadge?.trim(), receiptHasId: receiptText?.includes('JIS-RCT-2027-'), receiptVisible, qrVisible, juzCount, deskErrors });
  await deskCtx.close();

  // ==========================================================
  // PART 2: MOBILE (390x844) VISUAL & RESPONSIVENESS AUDIT
  // ==========================================================
  const mobCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const mobPage = await mobCtx.newPage();

  const mobileRoutes = [
    { slug: '/', name: '01-home' },
    { slug: '/about-jiddah', name: '02-about-jiddah' },
    { slug: '/school-fees', name: '03-school-fees' },
    { slug: '/tahfeedh', name: '04-tahfeedh' },
    { slug: '/faith', name: '05-faith' },
    { slug: '/parents', name: '06-parents' },
    { slug: '/family-portal', name: '07-family-portal' },
    { slug: '/admissions-portal', name: '08-admissions-portal' },
    { slug: '/support', name: '09-support' },
  ];

  console.log('\n=== MOBILE 390x844 AUDIT ===');
  for (const r of mobileRoutes) {
    const errors = [];
    const onErr = (e) => errors.push(e.message);
    mobPage.on('pageerror', onErr);

    await mobPage.goto(`${baseUrl}${r.slug}`, { waitUntil: 'networkidle' });
    await mobPage.waitForTimeout(350);

    const metrics = await mobPage.evaluate(() => {
      const sw = document.documentElement.scrollWidth;
      const iw = window.innerWidth;
      const brokenImgs = Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const overflowEls = [];
      for (const el of document.querySelectorAll('body *')) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.right > iw + 2) {
          // ignore intentionally horizontally scrollable wrappers
          let parent = el;
          let insideScroll = false;
          while (parent && parent !== document.body) {
            const ov = getComputedStyle(parent).overflowX;
            if (ov === 'auto' || ov === 'scroll' || ov === 'hidden') { insideScroll = true; break; }
            parent = parent.parentElement;
          }
          if (!insideScroll) {
            overflowEls.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), right: Math.round(rect.right) });
          }
        }
      }
      return { sw, iw, overflowPx: Math.max(0, sw - iw), brokenImgs, overflowSample: overflowEls.slice(0, 5), docHeight: document.documentElement.scrollHeight };
    });

    await mobPage.screenshot({ path: path.join(mobileOut, `${r.name}-fold.png`) });
    await mobPage.screenshot({ path: path.join(mobileOut, `${r.name}-full.png`), fullPage: true });

    // Also capture open mobile menu drawer on Homepage
    if (r.slug === '/') {
      const menuBtn = mobPage.locator('.burgerOne').first();
      if (await menuBtn.isVisible()) {
        await menuBtn.click();
        await mobPage.waitForTimeout(350);
        await mobPage.screenshot({ path: path.join(mobileOut, '01-home-mobile-menu.png') });
        await menuBtn.click().catch(() => {});
      }
    }

    console.log(`${r.name.padEnd(22)} overflow=${metrics.overflowPx}px  height=${metrics.docHeight}px  brokenImgs=${metrics.brokenImgs.length}  errors=${errors.length}`, metrics.overflowSample.length ? metrics.overflowSample : '');
    mobPage.off('pageerror', onErr);
  }

  await mobCtx.close();
} finally {
  await browser.close();
  server.close();
}
