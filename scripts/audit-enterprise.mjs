import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from '/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';

const DIST = path.resolve('dist');
const SHOTS = path.resolve('docs/screenshots');
fs.mkdirSync(SHOTS, { recursive: true });

// 1. Static HTML Hygiene Scan across every built page in dist/
function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const FORBIDDEN = [
  /bishop\s*foley/i,
  /\bfoley\b/i,
  /\bcatholic\b/i,
  /\brenweb\b/i,
  /madison\s*heights/i,
  /sample\s*[—–-]\s*school/i,
  /stock\s*[—–-]\s*replace/i,
  /pending\s+bursar/i,
  /name\s+to\s+confirm/i,
  /est\.\s*\[year\]/i,
  /to\s+be\s+confirmed/i,
  /\btbc\b/i,
  /whatsapp/i,
  /wa\.me\//i,
  /data-stock="1"/i,
  /class="jbTag/i,
];

const htmlFiles = walkHtml(DIST);
const routes = htmlFiles
  .filter((f) => !f.endsWith('404.html'))
  .map((f) => {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    if (rel === 'index.html') return '/';
    return '/' + rel.replace(/\/index\.html$/, '');
  })
  .sort();

const hygieneViolations = [];
const internalLinkErrors = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST, file);
  // Strip the global Alibaba-style right-edge dock (which includes the approved WhatsApp Admissions channel)
  // before checking page bodies for legacy WhatsApp-substitute forms or leaked draft strings.
  const bodyOnlyHtml = html.replace(/<div id="jiddahFloatingDockRoot"[\s\S]*$/i, '');
  for (const rx of FORBIDDEN) {
    const m = bodyOnlyHtml.match(rx);
    if (m) hygieneViolations.push({ file: rel, pattern: rx.toString(), match: m[0] });
  }
  // Verify every internal href resolves to a file or route in dist/
  const hrefMatches = html.matchAll(/href="(\/[^"#?]*)"/g);
  for (const m of hrefMatches) {
    const p = decodeURIComponent(m[1]);
    if (p === '/' || p.startsWith('/_astro/')) continue;
    const asFile = path.join(DIST, p.replace(/^\//, ''));
    const asIndex = path.join(DIST, p.replace(/^\//, ''), 'index.html');
    if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
      internalLinkErrors.push({ from: rel, href: p });
    }
  }
}

console.log(`Static scan: ${htmlFiles.length} HTML files (${routes.length} content routes)`);
console.log(`Hygiene violations: ${hygieneViolations.length}`);
if (hygieneViolations.length) console.log(hygieneViolations.slice(0, 20));
console.log(`Broken internal links/assets: ${internalLinkErrors.length}`);
if (internalLinkErrors.length) console.log(internalLinkErrors.slice(0, 20));

// 2. Serve dist/ over local HTTP server (supports Range requests for video!)
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST, urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, ''));
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '/index.html')) {
    filePath = filePath + '/index.html';
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const stat = fs.statSync(filePath);
  const range = req.headers.range;
  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': MIME[ext] || 'application/octet-stream',
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
    });
    fs.createReadStream(filePath).pipe(res);
  }
});

await new Promise((resolve) => server.listen(4399, '127.0.0.1', resolve));
const BASE = 'http://127.0.0.1:4399';

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
});

const consoleErrors = [];
const pageErrors = [];
const brokenImages = [];
const overflowIssues = [];
const headerIssues = [];

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  async function createCleanPage() {
    const p = await context.newPage();
    await p.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith(BASE) || url.startsWith('data:') || url.startsWith('blob:')) {
        route.continue();
      } else {
        route.abort();
      }
    });
    p.on('console', (msg) => {
      if (msg.type() === 'error') {
        const txt = msg.text();
        if (!txt.includes('ERR_FAILED') && !txt.includes('ERR_NETWORK_CHANGED') && !txt.includes('google.com/maps')) {
          consoleErrors.push({ url: p.url(), text: txt });
        }
      }
    });
    p.on('pageerror', (err) => pageErrors.push({ url: p.url(), text: err.message }));
    return p;
  }

  let page = await createCleanPage();

  // 3. Crawl ALL routes at desktop 1440x900 (recycle tab every 20 routes to avoid Linux headless tab OOM)
  console.log('Crawling all routes at 1440x900...');
  for (let idx = 0; idx < routes.length; idx++) {
    const r = routes[idx];
    if (idx > 0 && idx % 20 === 0) {
      await page.close();
      page = await createCleanPage();
      await page.setViewportSize({ width: 1440, height: 900 });
    }
    const resp = await page.goto(BASE + r, { waitUntil: 'load', timeout: 15000 });
    if (!resp || resp.status() !== 200) {
      internalLinkErrors.push({ from: 'crawl', href: r, status: resp?.status() });
      continue;
    }
    await page.waitForTimeout(80);

    const check = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img')).filter((im) => {
        const st = getComputedStyle(im);
        return st.display !== 'none' && st.visibility !== 'hidden' && im.offsetParent !== null;
      });
      const broken = imgs
        .filter((im) => !im.complete || im.naturalWidth === 0)
        .map((im) => im.getAttribute('src'));
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      return { broken, overflow };
    });

    if (check.broken.length) brokenImages.push({ route: r, srcs: check.broken });
    if (check.overflow > 2) overflowIssues.push({ route: r, vp: '1440', overflow: check.overflow });
  }

  // 4. Header Geometry & Overflow Check across Desktop + Tablet + Mobile breakpoints on Home & key interior pages
  const BREAKPOINTS = [
    { w: 1440, h: 900 },
    { w: 1366, h: 768 },
    { w: 1280, h: 800 },
    { w: 1024, h: 768 },
    { w: 768, h: 1024 },
    { w: 390, h: 844 },
    { w: 360, h: 800 },
  ];

  console.log('Checking responsive breakpoints...');
  for (const vp of BREAKPOINTS) {
    await page.close();
    page = await createCleanPage();
    await page.setViewportSize({ width: vp.w, height: vp.h });
    for (const r of ['/', '/about-jiddah', '/school-fees', '/admissions-portal', '/support', '/contact-us']) {
      await page.goto(BASE + r, { waitUntil: 'load', timeout: 15000 });
      await page.waitForTimeout(120);
      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const logo = document.querySelector('.headerLogo');
        const nav = document.querySelector('.mainMenu');
        const search = document.querySelector('.utilityBarSearch');
        const cta = document.querySelector('.mainHeaderBtns');
        const headerRect = (el) => (el ? el.getBoundingClientRect() : null);
        return {
          overflow,
          w: window.innerWidth,
          logo: headerRect(logo),
          nav: headerRect(nav),
          search: headerRect(search),
          cta: headerRect(cta),
        };
      });
      if (metrics.overflow > 2) {
        overflowIssues.push({ route: r, vp: `${vp.w}x${vp.h}`, overflow: metrics.overflow });
      }
      if (r === '/' && vp.w >= 1024 && metrics.logo && metrics.nav && metrics.cta) {
        if (metrics.logo.right > metrics.nav.left + 2) {
          headerIssues.push({ vp: vp.w, issue: `logo.right(${Math.round(metrics.logo.right)}) > nav.left(${Math.round(metrics.nav.left)})` });
        }
        if (vp.w >= 1280 && metrics.search && metrics.nav.right > metrics.search.left - 8) {
          headerIssues.push({ vp: vp.w, issue: `nav.right(${Math.round(metrics.nav.right)}) collides with search.left(${Math.round(metrics.search.left)})` });
        }
        if (vp.w >= 1280 && metrics.search && metrics.search.right > metrics.cta.left - 8) {
          headerIssues.push({ vp: vp.w, issue: `search.right(${Math.round(metrics.search.right)}) collides with cta.left(${Math.round(metrics.cta.left)})` });
        }
        if (metrics.cta.right > vp.w + 1) {
          headerIssues.push({ vp: vp.w, issue: `cta.right(${Math.round(metrics.cta.right)}) > viewport(${vp.w})` });
        }
      }
    }
  }

  // 5. Interactive Verification on Homepage + Portals (recycle clean page after crawl)
  console.log('Capturing screenshots & testing interactions...');
  await page.close();
  page = await createCleanPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  // Capture Hero above-the-fold (unscrolled AND scrolled sticky header!), then smoothly scroll for Full-page Home
  await page.screenshot({ path: path.join(SHOTS, 'home-hero-1440.png'), fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 120));
  await page.waitForTimeout(380);
  await page.screenshot({ path: path.join(SHOTS, 'home-stuck-header-1440.png'), fullPage: false });
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOTS, 'home-full-1440.png'), fullPage: true });

  // Verify hero video element has valid source
  const videoOk = await page.evaluate(() => {
    const v = document.querySelector('.videoBannerWrap video');
    return Boolean(v && v.querySelectorAll('source').length >= 2);
  });

  // Verify all 7 MegaMenus open on hover & have loaded 247x247 images
  const mmResults = [];
  const mmTriggers = [
    ['.mmaa', '.megaMenu .mma'],
    ['.mmbb', '.megaMenu .mmb'],
    ['.mmcc', '.megaMenu .mmc'],
    ['.mmdd', '.megaMenu .mmd'],
    ['.mmee', '.megaMenu .mme'],
    ['.mmff', '.megaMenu .mmf'],
    ['.mmhh', '.megaMenu .mmh'],
  ];
  for (const [trig, panel] of mmTriggers) {
    await page.hover(trig);
    await page.waitForTimeout(220);
    const st = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return { visible: false, imgOk: false };
      const vis = getComputedStyle(el).display !== 'none' && parseFloat(getComputedStyle(el).opacity) > 0.5;
      const im = el.querySelector('img');
      return { visible: vis, imgOk: Boolean(im && im.complete && im.naturalWidth > 0) };
    }, panel);
    mmResults.push({ trig, panel, ...st });
  }

  // Capture Open MegaMenu at 1366x768
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(250);
  await page.hover('.mmbb');
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOTS, 'home-megamenu-1366.png'), fullPage: false });

  // Verify Stats 3-tab switcher
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 15000 });
  await page.click('.tabBtnAthletics');
  await page.waitForTimeout(200);
  const statsSwitched = await page.evaluate(() => {
    const el = document.querySelector('.tabAthletics');
    return Boolean(el && getComputedStyle(el).display !== 'none');
  });

  // Verify Mobile 390x844 screenshot
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOTS, 'home-mobile-390.png'), fullPage: false });
  await page.screenshot({ path: path.join(SHOTS, 'home-mobile-full-390.png'), fullPage: true });

  // Capture key interior & portal screenshots at 1440x900
  await page.setViewportSize({ width: 1440, height: 900 });
  const keyShots = [
    ['/about-jiddah', 'about-jiddah-1440.png', true],
    ['/admissions-portal', 'admissions-portal-1440.png', false],
    ['/support', 'support-1440.png', false],
    ['/school-fees', 'school-fees-1440.png', true],
    ['/cape-and-sports', 'cape-and-sports-1440.png', true],
    ['/contact-us', 'contact-us-1440.png', true],
    ['/photo-albums', 'photo-albums-1440.png', true],
  ];
  for (const [r, name, fp] of keyShots) {
    await page.goto(BASE + r, { waitUntil: 'load', timeout: 15000 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(SHOTS, name), fullPage: fp });
  }

  // Test Admissions Portal 5-view switching
  await page.goto(BASE + '/admissions-portal', { waitUntil: 'load', timeout: 15000 });
  await page.click('a[data-sis-view="apply"]');
  await page.waitForTimeout(150);
  const portalApplyVisible = await page.evaluate(() => {
    const sec = document.getElementById('sisViewApply');
    return Boolean(sec && !sec.hidden && sec.classList.contains('is-active'));
  });

  // Test Contact Us orthodox form submission
  await page.goto(BASE + '/contact-us', { waitUntil: 'load', timeout: 15000 });
  await page.fill('input[name="name"]', 'Hajji Musa Ssekandi');
  await page.fill('input[name="phone"]', '+256 705 123 456');
  await page.fill('input[name="email"]', 'musa@example.com');
  await page.selectOption('select[name="department"]', { index: 1 });
  await page.fill('textarea[name="message"]', 'Requesting Term 1 2027 P.4 boarding tour.');
  await page.click('form[data-orthodox-form] button[type="submit"]');
  await page.waitForTimeout(200);
  const contactSubmitted = await page.evaluate(() => {
    const st = document.querySelector('.mwFormStatus');
    return Boolean(st && st.textContent && st.textContent.includes('JIS-2027-'));
  });

  console.log('\n=== ENTERPRISE PLAYWRIGHT AUDIT SUMMARY ===');
  console.log(`Routes audited: ${routes.length}`);
  console.log(`Hero looping video ready: ${videoOk}`);
  console.log(`MegaMenus (7/7): ${mmResults.filter((m) => m.visible && m.imgOk).length}/7`);
  if (mmResults.some((m) => !m.visible || !m.imgOk)) console.log('MegaMenu failures:', mmResults);
  console.log(`Stats switcher works: ${statsSwitched}`);
  console.log(`Admissions Portal view switcher works: ${portalApplyVisible}`);
  console.log(`Orthodox contact form submission works: ${contactSubmitted}`);
  console.log(`Console errors: ${consoleErrors.length}`);
  if (consoleErrors.length) console.log(consoleErrors.slice(0, 10));
  console.log(`Page errors: ${pageErrors.length}`);
  if (pageErrors.length) console.log(pageErrors.slice(0, 10));
  console.log(`Broken images: ${brokenImages.length}`);
  if (brokenImages.length) console.log(brokenImages.slice(0, 10));
  console.log(`Overflow issues (>2px): ${overflowIssues.length}`);
  if (overflowIssues.length) console.log(overflowIssues.slice(0, 15));
  console.log(`Header geometry issues: ${headerIssues.length}`);
  if (headerIssues.length) console.log(headerIssues);

  const failed =
    hygieneViolations.length ||
    internalLinkErrors.length ||
    consoleErrors.length ||
    pageErrors.length ||
    brokenImages.length ||
    overflowIssues.length ||
    headerIssues.length ||
    !videoOk ||
    mmResults.some((m) => !m.visible || !m.imgOk) ||
    !statsSwitched ||
    !portalApplyVisible ||
    !contactSubmitted;

  process.exitCode = failed ? 1 : 0;
} finally {
  await browser.close();
  server.close();
}
