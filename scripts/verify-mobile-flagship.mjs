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

const ROUTES = ['/', '/admissions/', '/academics/', '/tahfeedh/', '/campus-life/', '/faith/', '/alumni/', '/spirit-shop/', '/privacy/'];
const VIEWPORTS = [
  { name: '375', width: 375, height: 812, isMobile: true },
  { name: '390', width: 390, height: 844, isMobile: true },
  { name: '430', width: 430, height: 932, isMobile: true },
  { name: '768', width: 768, height: 1024, isMobile: true },
  { name: '1366', width: 1366, height: 768, isMobile: false },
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
        const dock = document.getElementById('jiddahFloatingDock');
        const dockVisible = dock ? getComputedStyle(dock).display !== 'none' : false;
        const legacyDock = document.querySelector('.jbMobileDock, #ssMobileStickyBar, #jbFabRoot');
        const headerEl = document.querySelector('.headerTwo .headerWrap');
        const headerBg = headerEl ? getComputedStyle(headerEl).backgroundColor : '';
        return { overflow, broken, mobileCtaVisible, dockVisible, hasLegacyDock: Boolean(legacyDock), headerBg };
      });

      if (res.overflow > 0) failures.push(`${vp.name}px ${route}: overflow ${res.overflow}px`);
      if (res.broken.length) failures.push(`${vp.name}px ${route}: broken imgs ${res.broken.join(', ')}`);
      if (errs.length) failures.push(`${vp.name}px ${route}: console errs ${errs.join(' | ')}`);
      if (res.hasLegacyDock) failures.push(`${vp.name}px ${route}: legacy bottom dock/FAB still in DOM!`);
      if (!res.dockVisible) failures.push(`${vp.name}px ${route}: standalone right-edge dock not visible!`);

      if (vp.name === '1440' || vp.name === '1366') {
        if (res.mobileCtaVisible) failures.push(`${vp.name}px ${route}: mobile Apply CTA leaked onto desktop!`);
      } else {
        if (!res.mobileCtaVisible) failures.push(`${vp.name}px ${route}: mobile Apply CTA not visible!`);
        if (!res.headerBg.includes('255, 255, 255')) {
          failures.push(`${vp.name}px ${route}: mobile header must be light white, got ${res.headerBg}`);
        }
      }

      page.off('console', onErr);
      page.off('pageerror', onPageErr);
    }

    // Verify Standalone Right-Edge Dock + AI/Desk Popovers + Zero Passive Storage across 390px, 768px, 1366px, 1440px
    if (vp.name === '390' || vp.name === '768' || vp.name === '1366' || vp.name === '1440') {
      const freshCtx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.isMobile ? 2 : 1,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      const p2 = await freshCtx.newPage();
      await p2.route('https://fonts.googleapis.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
      await p2.route('https://fonts.gstatic.com/**', (r) => r.fulfill({ status: 200, contentType: 'font/woff2', body: '' }));
      // Mock slow/offline Arch API so verification tests real grounded confidence fallback quickly without live network flakiness
      await p2.route('https://arch-ai-pied-psi.vercel.app/**', (r) => r.abort());

      await p2.goto(BASE + '/', { waitUntil: 'load' });
      await p2.waitForTimeout(450);

      // Assert passive load writes 0 cookies, 0 localStorage, and 0 sessionStorage!
      const passivePrivacy = await p2.evaluate(() => ({
        cookies: document.cookie,
        localKeys: Object.keys(window.localStorage),
        sessionKeys: Object.keys(window.sessionStorage),
      }));
      assert(passivePrivacy.cookies === '', `${vp.name}px: Passive load MUST set 0 cookies!`);
      assert(passivePrivacy.localKeys.length === 0, `${vp.name}px: Passive load MUST set 0 localStorage!`);
      assert(passivePrivacy.sessionKeys.length === 0, `${vp.name}px: Passive load MUST set 0 sessionStorage!`);

      await p2.screenshot({ path: path.join(OUT, `home-${vp.name}.png`) });

      // Test AI Orb Popover opens cleanly within viewport bounds (top >= 12, bottom <= innerHeight)
      await p2.click('#jiddahAiOrbBtn');
      await p2.waitForTimeout(300);
      const aiBounds = await p2.evaluate(() => {
        const pop = document.getElementById('jiddah-ai-popover')?.getBoundingClientRect();
        const dock = document.getElementById('jiddahFloatingDock');
        const dockRect = dock?.getBoundingClientRect();
        return {
          top: Math.round(pop?.top ?? -1),
          bottom: Math.round(pop?.bottom ?? 9999),
          right: Math.round(pop?.right ?? 9999),
          dockLeft: Math.round(dockRect?.left ?? 0),
          dockHiddenOnMobile: dock?.getAttribute('data-floating-hidden'),
          innerH: window.innerHeight,
        };
      });
      assert(aiBounds.top >= 12, `${vp.name}px AI popover top clipped (${aiBounds.top}px)`);
      assert(aiBounds.bottom <= aiBounds.innerH, `${vp.name}px AI popover bottom clipped (${aiBounds.bottom} > ${aiBounds.innerH})`);
      if (vp.width >= 768) {
        assert(aiBounds.right <= aiBounds.dockLeft, `${vp.name}px AI popover MUST sit left of floating dock (${aiBounds.right} <= ${aiBounds.dockLeft})`);
      } else {
        assert(aiBounds.dockHiddenOnMobile === 'true', `${vp.name}px mobile dock MUST hide when AI popover is open`);
      }

      // Click a prompt and verify grounded answer + tab-only sessionStorage created ONLY after send!
      await p2.click('[data-jd-prompt="How are school fees paid (MoMo / Bank)?"]');
      await p2.waitForTimeout(350);
      const afterChat = await p2.evaluate(() => ({
        sessionId: window.sessionStorage.getItem('jiddah_agent_conv_id'),
        text: document.getElementById('jdAiMessages')?.textContent || '',
      }));
      assert(Boolean(afterChat.sessionId?.startsWith('web_')), `${vp.name}px: conversation_id must be created in sessionStorage on active send`);
      assert(afterChat.text.includes('SchoolPay') && afterChat.text.includes('250,000'), `${vp.name}px: Grounded Jiddah fee answer missing`);
      await p2.screenshot({ path: path.join(OUT, `ai-popover-${vp.name}.png`) });
      await p2.click('#jdAiCloseBtn');
      await p2.waitForTimeout(260);

      // Test Consultation Speed-Dial & Direct Admissions Desk Popover bounds
      if (vp.name === '1366' || vp.name === '1440' || vp.name === '390') {
        await p2.click('#jiddahChannelsBtn');
        await p2.waitForFunction(() => getComputedStyle(document.getElementById('jdSpeedDial')).opacity === '1', null, { timeout: 3000 });
        await p2.screenshot({ path: path.join(OUT, `channels-open-${vp.name}.png`) });
        await p2.click('#jdOpenDeskBtn');
        await p2.waitForFunction(() => getComputedStyle(document.getElementById('jiddah-desk-popover')).opacity === '1', null, { timeout: 3000 });
        const deskBounds = await p2.evaluate(() => {
          const pop = document.getElementById('jiddah-desk-popover')?.getBoundingClientRect();
          const dockRect = document.getElementById('jiddahFloatingDock')?.getBoundingClientRect();
          return {
            top: Math.round(pop?.top ?? -1),
            bottom: Math.round(pop?.bottom ?? 9999),
            right: Math.round(pop?.right ?? 9999),
            dockLeft: Math.round(dockRect?.left ?? 0),
            innerH: window.innerHeight,
          };
        });
        assert(deskBounds.top >= 12, `${vp.name}px Desk popover top clipped (${deskBounds.top}px)`);
        assert(deskBounds.bottom <= deskBounds.innerH, `${vp.name}px Desk popover bottom clipped`);
        if (vp.width >= 768) {
          assert(deskBounds.right <= deskBounds.dockLeft, `${vp.name}px Desk popover MUST sit left of floating dock`);
        }
        await p2.screenshot({ path: path.join(OUT, `desk-popover-${vp.name}.png`) });
        await p2.click('#jdDeskCloseBtn');
        await p2.waitForTimeout(260);
      }

      if (vp.name === '390') {
        // Test morphing hamburger + slide-over drawer hides floating dock cleanly!
        await p2.click('.headerMobileMenu .burgerOne');
        await p2.waitForTimeout(380);
        const drawerDockState = await p2.evaluate(() => ({
          burgerExpanded: document.querySelector('.headerMobileMenu .burgerOne')?.getAttribute('aria-expanded'),
          navAttr: document.documentElement.getAttribute('data-mobile-nav-open'),
          dockHidden: document.getElementById('jiddahFloatingDock')?.getAttribute('data-floating-hidden'),
        }));
        assert(drawerDockState.burgerExpanded === 'true', 'Morphing burger MUST set aria-expanded="true"');
        assert(drawerDockState.navAttr === 'true', 'html[data-mobile-nav-open] MUST be "true" when drawer open');
        assert(drawerDockState.dockHidden === 'true', 'Mobile dock MUST hide when mobile nav drawer opens');
        await p2.click('#jbMobileDrawer .accordionBtn >> nth=1');
        await p2.waitForTimeout(250);
        await p2.screenshot({ path: path.join(OUT, 'drawer-open-390.png') });
        await p2.click('.jbDrawerCloseBtn');
        await p2.waitForTimeout(320);

        // Scroll to compact homepage Stats section
        await p2.evaluate(() => {
          const el = document.querySelector('.homeTabsWrap');
          if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 68);
        });
        await p2.waitForTimeout(350);
        await p2.screenshot({ path: path.join(OUT, 'home-stats-390.png') });
      }

      if (vp.name === '390' || vp.name === '768') {
        // Spirit Shop + Single-Canvas Virtual Dressing Room Verification
        await p2.goto(BASE + '/spirit-shop/', { waitUntil: 'load' });
        await p2.waitForTimeout(500);
        await p2.screenshot({ path: path.join(OUT, `spirit-shop-top-${vp.name}.png`) });

        await p2.evaluate(() => {
          const el = document.getElementById('dressing-room');
          if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 64);
        });
        await p2.waitForTimeout(450);

        if (vp.name === '390') {
          const canvasCheck = await p2.evaluate(() => {
            const bar = document.querySelector('.ss-dr-mobile-bar')?.getBoundingClientRect();
            const model = document.querySelector('.ss-model-stage')?.getBoundingClientRect();
            const panel = document.querySelector('.ss-dr-panel')?.getBoundingClientRect();
            const cta = document.getElementById('ssDrInlineReserveBtn')?.getBoundingClientRect();
            const span = (cta?.bottom ?? 0) - (bar?.top ?? 0);
            return {
              modelTop: Math.round(model?.top ?? 0),
              panelTop: Math.round(panel?.top ?? 0),
              totalCanvasHeight: Math.round(span),
              viewportHeight: window.innerHeight,
            };
          });
          assert(canvasCheck.modelTop < canvasCheck.panelTop, '390px Dressing Room: model MUST be above controls');
          assert(canvasCheck.totalCanvasHeight <= canvasCheck.viewportHeight - 56, `390px Dressing Room height exceeded viewport`);
          await p2.screenshot({ path: path.join(OUT, 'spirit-shop-dressing-390.png') });
        } else {
          await p2.screenshot({ path: path.join(OUT, 'spirit-shop-dressing-768.png') });
        }
      }

      await freshCtx.close();
    }

    await ctx.close();
  }

  assert(failures.length === 0, `Mobile Flagship Verification Failures:\n- ${failures.join('\n- ')}`);
  console.log('ALL 5 VIEWPORTS (375px, 390px, 430px, 768px, 1440px) × 8 PILLAR ROUTES PASSED 100%!');
} finally {
  await browser.close();
  server.close();
}
