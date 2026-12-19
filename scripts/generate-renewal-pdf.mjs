import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });
const crestSvg = fs.readFileSync(path.resolve('public/brand/jiddah-crest.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const css = `
  @page { size: A4; margin: 13mm 14mm 13mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 9.2pt; line-height: 1.46; }
  .hdr { display: flex; align-items: center; gap: 13px; border-bottom: 3px solid #0F2E20; padding-bottom: 9px; margin-bottom: 12px; }
  .hdr img { width: auto; height: 58px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 14.5pt; color: #0F2E20; letter-spacing: 0.04em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 8.2pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, sans-serif; font-size: 7.6pt; color: #4A5952; margin-top: 2px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 7.7pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 3.5px 9px; border-radius: 3px; margin-bottom: 9px; }
  h2 { font-family: Arial, sans-serif; font-size: 10.4pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 8px; margin: 12px 0 6px; }
  p { margin: 0 0 7px; }
  table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-family: Arial, sans-serif; font-size: 8.3pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 6px 8px; font-weight: 700; }
  td { border: 1px solid #D3DDD7; padding: 5.5px 8px; vertical-align: top; }
  tr:nth-child(even) td { background: #F5F9F6; }
  .heroBox { background: #0F2E20; color: #fff; border-radius: 5px; padding: 11px 14px; margin: 8px 0 11px; border-left: 4px solid #F2B830; }
  .heroBox h3 { margin: 0 0 4px; font-family: Arial, sans-serif; font-size: 10pt; color: #F2B830; text-transform: uppercase; letter-spacing: 0.06em; }
  .heroBox p { margin: 0; font-family: Arial, sans-serif; font-size: 8.4pt; color: #EEF5F0; }
  ul { margin: 4px 0 8px 18px; padding: 0; font-family: Arial, sans-serif; font-size: 8.4pt; }
  li { margin-bottom: 4px; }
  .note { background: #FDF6E7; border: 1px solid #E5C17B; border-radius: 4px; padding: 8px 11px; font-family: Arial, sans-serif; font-size: 8.2pt; color: #2D2618; margin-top: 8px; }
  .ftr { margin-top: 12px; padding-top: 7px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 7.7pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Est. 2014 &mdash; The Campus Renewal &amp; Legacy Fund</h1>
      <div class="sub">Jiddah Islamic Nursery &amp; Primary School &middot; Honouring 2014, Building Vision 2027&ndash;2034</div>
      <div class="meta">Nsaggu, Nakawuka Road, Wakiso District &middot; P.O. Box 34008, Kampala (U) &middot; Tel: +256 705 399 893 / +256 745 527 821</div>
    </div>
  </div>
  <span class="badge">Sadaqah Jariyah &middot; Second Decade Renewal &middot; Founders&rsquo; Anniversary</span>

  <h2>1. Honour the Past. Empower the Next Generation.</h2>
  <p>Founded in <strong>2014</strong> in Nsaggu along Nakawuka Road, Jiddah Islamic Nursery &amp; Primary School has spent over a decade forming God-fearing Ugandan scholars who excel in both national NCDC academics and authentic Qur&rsquo;anic mastery. As we enter our second decade, the <strong>Est. 2014 Renewal Fund</strong> invites parents, alumni, well-wishers, and diaspora friends to sustain affordable Islamic excellence for the next generation.</p>

  <div class="heroBox">
    <h3>Join the Circle of 2014 &mdash; Monthly Sadaqah Jariyah Fellowship</h3>
    <p>Honouring our 2014 founding year, members of the <strong>Circle of 2014</strong> pledge a steady monthly gift of <strong>UGX 20,140/month</strong> (Uganda) or <strong>$20.14/month</strong> (Diaspora) &mdash; compounding into reliable year-round support for orphan bursaries, classroom upgrades, and Tahfeedh scholars.</p>
  </div>

  <h2>2. Four Strategic Campaign Priorities (2027&ndash;2034)</h2>
  <table>
    <thead><tr><th style="width:28%">Renewal Pillar</th><th style="width:48%">Direct Nsaggu Campus Impact</th><th style="width:24%">Suggested Gift Tier</th></tr></thead>
    <tbody>
      <tr><td><strong>Orphans Bursary &amp; Kafalah</strong></td><td>Confidential Day or Boarding tuition, uniforms, and halal meals for bereaved scholars.</td><td>UGX 250,000 &ndash; 750,000 / term</td></tr>
      <tr><td><strong>Masjid &amp; Tahfeedh Sanctuary</strong></td><td>Solar lighting, clean water &amp; ablution bays, Madiinah Mushafs, and 6-book classical Mutuun sets.</td><td>UGX 50,000 &ndash; 500,000+</td></tr>
      <tr><td><strong>Classrooms, Science &amp; ICT Lab</strong></td><td>Expanded practical science apparatus, library shelving, and primary computer workstations.</td><td>Any Amount / In-Kind</td></tr>
      <tr><td><strong>Founders&rsquo; Anniversary Legacy</strong></td><td>Hosting the 2027 Est. 2014 Founders&rsquo; Heritage Day, Qur&rsquo;an Khatm, and Alumni Homecoming.</td><td>Sponsor / Table Host</td></tr>
    </tbody>
  </table>

  <h2>3. 2027 Est. 2014 Founders&rsquo; Anniversary &amp; Heritage Celebration</h2>
  <ul>
    <li><strong>Grand Qur&rsquo;an Khatm &amp; Founders&rsquo; Du&rsquo;a:</strong> Led by Full-Time Tahfeedh Huffadh and senior Ustadh mentors in gratitude for Allah&rsquo;s blessings since 2014.</li>
    <li><strong>Pioneers&rsquo; Honours Roll:</strong> Recognising Jiddah&rsquo;s founding parents, pioneering teachers, and earliest graduating cohorts who built the Nsaggu campus spirit.</li>
    <li><strong>Scholar Exhibition &amp; Community Banquet:</strong> Live Science, Arabic eloquence, and CAPE demonstrations followed by a shared halal community thanksgiving feast.</li>
  </ul>

  <div class="note"><strong>Transparent Stewardship &amp; Matching Gifts:</strong> Every Renewal Fund or Circle of 2014 contribution is logged under the <strong>Board of Governors Finance Subcommittee</strong> and issued an official stamped receipt. Diaspora donors may also verify employer matching-gift eligibility. Contact Headteacher <strong>Ustadh Luqman Swaleh Ngobi (+256 745 527 821)</strong> or the School Bursar <strong>(+256 788 057 499)</strong>.</div>
  <div class="ftr"><span>Jiddah Islamic Schools &middot; Est. 2014 Renewal Fund Case Statement (2027)</span><span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso</span></div>
</body></html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
const target = path.join(outDir, 'Jiddah_Est_2014_Renewal_Fund_and_Anniversary_Case_2027.pdf');
await page.pdf({ path: target, format: 'A4', printBackground: true });
console.log('Generated Jiddah_Est_2014_Renewal_Fund_and_Anniversary_Case_2027.pdf (' + Math.round(fs.statSync(target).size / 1024) + ' KB)');
await browser.close();
