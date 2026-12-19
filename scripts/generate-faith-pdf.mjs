import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });
const crestSvg = fs.readFileSync(path.resolve('public/brand/jiddah-crest.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const css = `
  @page { size: A4; margin: 16mm 15mm 18mm 15mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 9.8pt; line-height: 1.5; }
  .hdr { display: flex; align-items: center; gap: 14px; border-bottom: 3px solid #0F2E20; padding-bottom: 11px; margin-bottom: 16px; }
  .hdr img { width: auto; height: 62px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 15.5pt; color: #0F2E20; letter-spacing: 0.04em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 8.5pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, sans-serif; font-size: 8pt; color: #4A5650; margin-top: 3px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; margin-bottom: 10px; }
  h2 { font-size: 12.5pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 9px; margin: 16px 0 7px; }
  p { margin: 0 0 8px; font-family: Arial, sans-serif; font-size: 9.3pt; color: #27342D; }
  table { width: 100%; border-collapse: collapse; margin: 9px 0 13px; font-family: Arial, sans-serif; font-size: 8.9pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 7px 9px; font-weight: 700; }
  td { border: 1px solid #D5DFD8; padding: 6px 9px; vertical-align: top; }
  tr:nth-child(even) td { background: #F7FAF8; }
  .box { background: #FAF7F0; border: 1px solid #E7D8B6; border-left: 4px solid #E57217; padding: 10px 13px; margin: 12px 0; font-family: Arial, sans-serif; font-size: 9pt; }
  ul { margin: 5px 0 11px; padding-left: 18px; font-family: Arial, sans-serif; font-size: 9.2pt; }
  li { margin-bottom: 4px; }
  .ftr { margin-top: 20px; padding-top: 8px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 8pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Jiddah Islamic Nursery &amp; Primary School</h1>
      <div class="sub">Masjid, Tahfeedh &amp; Orphans Waqf Endowment &middot; Sadaqah Jariyah Stewardship</div>
      <div class="meta">Nsaggu, Nakawuka Road, Wakiso District &middot; P.O. Box 34008, Kampala (U) &middot; Tel: +256 705 399 893 / +256 745 527 821</div>
    </div>
  </div>
  <span class="badge">2027 Waqf &amp; Sadaqah Jariyah Prospectus</span>

  <h2>1. Ongoing Charity That Outlives Us (Sadaqah Jariyah)</h2>
  <p>The Messenger of Allah (peace be upon him) taught: <em>&ldquo;When a person dies, all their deeds end except three: a continuing charity (Sadaqah Jariyah), beneficial knowledge, or a righteous child who prays for them.&rdquo;</em> (Sahih Muslim 1631). Supporting Jiddah&rsquo;s Campus Masjid, young Huffadh, and orphaned scholars brings all three together on one campus.</p>

  <h2>2. Designated 2027 Waqf &amp; Sponsorship Allocations</h2>
  <table>
    <thead><tr><th>Endowment Fund</th><th>Direct Campus Impact</th><th>Indicative Sponsorship</th></tr></thead>
    <tbody>
      <tr><td><strong>Orphan Scholar Bursary (Kafalah)</strong></td><td>Covers Day or Boarding tuition, uniforms, halal meals &amp; scholastic needs for a bereaved learner with complete confidentiality</td><td>UGX 250,000 &ndash; UGX 750,000 / term</td></tr>
      <tr><td><strong>Young Hafidh Sponsorship</strong></td><td>Supports Full-Time Residential Tahfeedh tuition, 6 classical Mutuun texts, and Madiinah Mushaf for a needy Hifdh scholar</td><td>UGX 750,000 / term (or UGX 1,476,600 New Comer)</td></tr>
      <tr><td><strong>Mushaf &amp; Mutuun Library Waqf</strong></td><td>Equips our Campus Masjid and Tahfeedh halqas with standardized Madiinah Qur&rsquo;ans (UGX 10,000), wooden rehals, and 6-book Mutuun sets (UGX 50,000)</td><td>Any Amount (Official Receipt)</td></tr>
      <tr><td><strong>Blessed Ramadhan Campus Iftar</strong></td><td>Sponsors warm Suhoor meals, dates, fresh fruit, and shared campus Iftar platters for fasting boarders and Huffadh during Ramadhan 2027</td><td>UGX 50,000+ per sponsor unit</td></tr>
      <tr><td><strong>Campus Masjid &amp; Ablution Upkeep</strong></td><td>Prayer carpets, clean water &amp; solar lighting maintenance, sound clarity, and quiet sanctuary refurbishment</td><td>Any Amount / In-Kind Materials</td></tr>
    </tbody>
  </table>

  <h2>3. Governance Accountability &amp; Receipt Transparency</h2>
  <ul>
    <li>Every cash, bank, or in-kind Waqf contribution is logged under the <strong>Board of Governors Finance &amp; Islamic Identity Subcommittees</strong> and issued an official stamped Jiddah Islamic Schools receipt.</li>
    <li>Bursary recipients remain strictly confidential to protect every orphaned child&rsquo;s dignity while sponsors receive anonymized termly progress and utilization summaries.</li>
    <li>To arrange a private campus tour or sponsor a scholar directly, contact Headteacher <strong>Ustadh Luqman Swaleh Ngobi</strong> on <strong>+256 745 527 821</strong> or email <em>info@jiddahislamicschools.ac.ug</em>.</li>
  </ul>

  <div class="box">
    <strong>Term 1 2027 Ramadhan Dates:</strong> Expected start of Ramadhan is <strong>8 February 2027</strong>, culminating in <strong>Eid al-Fitr (10 March 2027)</strong>. Families and diaspora sponsors wishing to host a campus Iftar night may reserve their date with the Main Office (+256 705 399 893).
  </div>

  <div class="ftr">
    <span>Jiddah Islamic Schools &middot; Official 2027 Waqf &amp; Endowment Prospectus</span>
    <span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso District</span>
  </div>
</body></html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
const target = path.join(outDir, 'Jiddah_Masjid_and_Waqf_Endowment_2027.pdf');
await page.pdf({ path: target, format: 'A4', printBackground: true });
console.log('Generated Jiddah_Masjid_and_Waqf_Endowment_2027.pdf (' + Math.round(fs.statSync(target).size / 1024) + ' KB)');
await browser.close();
