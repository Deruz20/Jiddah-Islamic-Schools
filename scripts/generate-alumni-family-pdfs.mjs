import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });
const crestSvg = fs.readFileSync(path.resolve('public/brand/jiddah-crest.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const baseCss = `
  @page { size: A4; margin: 13mm 14mm 14mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 9.2pt; line-height: 1.48; }
  .hdr { display: flex; align-items: center; gap: 13px; border-bottom: 3px solid #0F2E20; padding-bottom: 10px; margin-bottom: 13px; }
  .hdr img { width: auto; height: 58px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 14.8pt; color: #0F2E20; letter-spacing: 0.04em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 8.2pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, sans-serif; font-size: 7.7pt; color: #4A5952; margin-top: 3px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 7.7pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 3.5px 9px; border-radius: 3px; margin-bottom: 10px; }
  h2 { font-family: Arial, sans-serif; font-size: 10.6pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 8px; margin: 13px 0 7px; }
  p { margin: 0 0 7px; }
  table { width: 100%; border-collapse: collapse; margin: 7px 0 11px; font-family: Arial, sans-serif; font-size: 8.4pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 6.5px 8px; font-weight: 700; }
  td { border: 1px solid #D3DDD7; padding: 6px 8px; vertical-align: top; }
  tr:nth-child(even) td { background: #F5F9F6; }
  ul { margin: 4px 0 10px 18px; padding: 0; font-family: Arial, sans-serif; font-size: 8.5pt; }
  li { margin-bottom: 4.5px; }
  .note { background: #FDF6E7; border: 1px solid #E5C17B; border-radius: 4px; padding: 8px 11px; font-family: Arial, sans-serif; font-size: 8.3pt; color: #2D2618; margin-top: 9px; }
  .ftr { margin-top: 14px; padding-top: 7px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 7.8pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const uniformHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Official Uniform &amp; Modesty Standards (2027)</h1>
      <div class="sub">Jiddah Islamic Nursery &amp; Primary School &middot; Nsaggu, Wakiso District</div>
      <div class="meta">Nsaggu, Nakawuka Road &middot; P.O. Box 34008, Kampala (U) &middot; Tel: +256 705 399 893 / +256 745 527 821</div>
    </div>
  </div>
  <span class="badge">Identity &middot; Haya (Modesty) &middot; Smartness &amp; Uniformity</span>

  <h2>1. Complete Kit Specifications by Programme</h2>
  <table>
    <thead><tr><th style="width:24%">Uniform Category</th><th style="width:42%">Boys Specification</th><th style="width:34%">Girls Specification</th></tr></thead>
    <tbody>
      <tr>
        <td><strong>Weekday Class Kit</strong><br/>(Mon &ndash; Fri)</td>
        <td>Burnt-orange collared button shirt with embroidered green crest, tailored forest-green trousers, green socks with orange stripes (or plain white), black leather shoes, white or black kofia cap.</td>
        <td>Long-sleeved burnt-orange top with modest pleated forest-green dress, green socks with orange trim, polished black leather shoes, and signature green-and-orange veil/khimar.</td>
      </tr>
      <tr>
        <td><strong>Morning Knitwear</strong><br/>(Cool Mornings / Rain)</td>
        <td colspan="2">Deep forest-green V-neck knit sweater finished with dual orange-and-gold neckline trim and embroidered left-chest Jiddah school crest.</td>
      </tr>
      <tr>
        <td><strong>Four Houses CAPE Sportswear</strong><br/>(Tue, Thu &amp; Sports)</td>
        <td>Crested house jersey (<strong>Jiddah Green</strong>, <strong>Blue</strong>, <strong>Red</strong>, or <strong>Orange</strong>) with white sleeve stripes, full-length striped track trousers, and athletic trainers.</td>
        <td>Long-sleeved house jersey in assigned house colour, tailored modest athletic skirt-trousers with white side stripes, trainers, and two-tone black-and-white sport veil.</td>
      </tr>
      <tr>
        <td><strong>Weekend Boarding Wear</strong><br/>(Sat &ndash; Sun &amp; Visitation)</td>
        <td>All-green collared boarding shirt and matching forest-green trousers with white or black kofia cap.</td>
        <td>Modest long-sleeved all-green pleated boarding dress with matching forest-green hijab.</td>
      </tr>
      <tr>
        <td><strong>Full-Time Tahfeedh Kit</strong><br/>(Hifdh Wing)</td>
        <td>Dedicated Tahfeedh kanzu/shirt sets, white kofias, and calm Masjid study attire (UGX 250,000 allocation inside New Comer package).</td>
        <td>Modest full-length Tahfeedh dresses and crisp head veils tailored for comfortable seated Hifdh halqas.</td>
      </tr>
    </tbody>
  </table>

  <h2>2. Official 2027 Campus Store Pricing &amp; Labelling Rules</h2>
  <table>
    <thead><tr><th>Package / Item</th><th>Official 2027 Allocation</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Day Scholar Complete Uniform Package</strong></td><td>UGX 190,000</td><td>Issued on campus upon admission; excludes black leather shoes</td></tr>
      <tr><td><strong>Boarding Scholar Uniform &amp; Weekend Set</strong></td><td>UGX 240,000</td><td>Includes weekday class kit, sweater, sportswear &amp; all-green weekend outfit</td></tr>
      <tr><td><strong>Full-Time Tahfeedh Uniform Set</strong></td><td>UGX 250,000</td><td>Part of the UGX 1,476,600 New Comer Tahfeedh schedule</td></tr>
    </tbody>
  </table>
  <ul>
    <li><strong>Permanent Name Labelling:</strong> Every garment, sweater, veil, bedsheet, and shoe pair for Boarding learners must be permanently stitched or ink-marked with the pupil&rsquo;s full name and class before reporting day.</li>
    <li><strong>Grooming &amp; Modesty:</strong> Clean trimmed fingernails, neat short hairstyles for boys, securely pinned modest hijabs for girls, and zero expensive jewellery or personal electronics on campus.</li>
  </ul>
  <div class="note"><strong>Campus Fitting Hours:</strong> The Nsaggu Campus Uniform &amp; Scholastic Store is open Monday&ndash;Saturday (08:30 AM &ndash; 04:30 PM) and throughout Term 1 Reporting Weekend (30&ndash;31 January 2027). Call <strong>+256 705 399 893</strong> for sizing inquiries.</div>
  <div class="ftr"><span>Jiddah Islamic Schools &middot; Official Uniform &amp; Modesty Guide (2027)</span><span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso</span></div>
</body></html>`;

const ptaHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Parent&ndash;Teacher Partnership Charter (2027)</h1>
      <div class="sub">Jiddah Islamic Nursery &amp; Primary School &middot; Nsaggu, Wakiso District</div>
      <div class="meta">Parent&ndash;Teachers Community &middot; Home&ndash;School Tarbiyah &amp; Communication Standards</div>
    </div>
  </div>
  <span class="badge">Shared Stewardship &middot; Transparency &middot; Child Welfare</span>

  <h2>1. Our Parent&ndash;Teachers Community Ethos</h2>
  <p>At Jiddah Islamic Nursery &amp; Primary School, educators and parents stand together as one caring family (&ldquo;Parent-Teachers&rdquo;). A child flourishes brightest when classroom discipline, Hifdh revision, and Prophetic Adab taught at Nsaggu are reinforced warmly at home.</p>

  <h2>2. Structured Termly Parent Touchpoints (2027)</h2>
  <table>
    <thead><tr><th style="width:28%">Touchpoint</th><th style="width:26%">Timing</th><th style="width:46%">Purpose &amp; Outcome</th></tr></thead>
    <tbody>
      <tr><td><strong>Reporting &amp; Welcome Desk</strong></td><td>Term Opening Weekend<br/>(30&ndash;31 Jan / 1 Feb 2027)</td><td>Matron &amp; warden handover, medical note updates, Bursar clearance, and class teacher introductions.</td></tr>
      <tr><td><strong>Official Visitation &amp; Careers Day</strong></td><td>Saturday, 27 March 2027<br/>(Mid-Term Milestone)</td><td>Family gathering on campus, 1-on-1 teacher academic &amp; Theology consultations, and Career Mentorship displays.</td></tr>
      <tr><td><strong>P.6 IPLE &amp; P.7 PLE Candidate Briefings</strong></td><td>Term 1 &amp; Term 2</td><td>Joint Headteacher, parent, and candidate strategy conferences tracking mock grades and revision plans.</td></tr>
      <tr><td><strong>Term Closing &amp; Report Card Review</strong></td><td>Friday, 30 April 2027<br/>(Breaking Off Term 1)</td><td>Signed NCDC &amp; Theology report card pickup, holiday revision pack collection, and next-term circular briefing.</td></tr>
    </tbody>
  </table>

  <h2>3. Direct Communication &amp; Safeguarding Protocol</h2>
  <ul>
    <li><strong>Main Reception &amp; Admissions:</strong> <strong>+256 705 399 893</strong> / <strong>+256 774 893 168</strong> for general inquiries, transport updates, and Visitation Day clearance.</li>
    <li><strong>Headteacher Direct Line (Ustadh Luqman Swaleh Ngobi):</strong> <strong>+256 745 527 821</strong> for sensitive family matters, academic escalation, and confidential bursary counsel.</li>
    <li><strong>School Bursar &amp; Accounts:</strong> <strong>+256 788 057 499</strong> for SchoolPay reconciliation, fee instalments, and official receipts.</li>
    <li><strong>Boarding Calls &amp; Parcels:</strong> Parents may check on residential pupils through the Boarding Matron/Warden desk during scheduled evening windows; unlabelled outside food or personal mobile phones are never permitted in dormitories.</li>
  </ul>

  <h2>4. Our Mutual Home&ndash;School Covenant</h2>
  <ul>
    <li><strong>Jiddah Commits To:</strong> Honest termly reporting, zero corporal abuse, punctual Salah &amp; nutritious halal meals, strict gate security, and proactive parent phone outreach whenever a child falls ill or needs extra support.</li>
    <li><strong>Parents Commit To:</strong> Timely reporting &amp; collection, settling agreed fee schedules cleanly, reinforcing daily Salah &amp; screen-free study hours during holidays, and sharing honest health or welfare updates with class teachers.</li>
  </ul>
  <div class="note"><strong>Join the PTA Committee:</strong> Parents interested in serving on Class Parent Committees, Careers Day Mentorship panels, or Ramadhan Iftar coordination may register via <strong>info@jiddahislamicschools.ac.ug</strong> or at the Main Office on Visitation Day.</div>
  <div class="ftr"><span>Jiddah Islamic Schools &middot; Parent&ndash;Teacher Partnership Charter (2027)</span><span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso</span></div>
</body></html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
for (const [filename, html] of [
  ['Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf', uniformHtml],
  ['Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf', ptaHtml],
]) {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  const target = path.join(outDir, filename);
  await page.pdf({ path: target, format: 'A4', printBackground: true });
  console.log(`Generated ${filename} (${Math.round(fs.statSync(target).size / 1024)} KB)`);
  await page.close();
}
await browser.close();
