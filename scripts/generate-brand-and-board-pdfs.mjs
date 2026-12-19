import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });

const toDataUri = (relPath) =>
  'data:image/svg+xml;base64,' + Buffer.from(fs.readFileSync(path.resolve(relPath), 'utf8')).toString('base64');

const royalCrestUri = toDataUri('public/brand/jiddah-crest.svg');
const lightCrestUri = toDataUri('public/brand/jiddah-crest-light.svg');
const forestCrestUri = toDataUri('public/brand/jiddah-crest-forest.svg');

const brandHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @page { size: A4; margin: 13mm 14mm 14mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 9.2pt; line-height: 1.46; }
  .banner {
    background: linear-gradient(135deg, #0D2D1E 0%, #143B29 100%);
    color: #fff;
    border-bottom: 4px solid #E57217;
    padding: 18px 20px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 14px;
  }
  .banner img { width: auto; height: 78px; object-fit: contain; flex-shrink: 0; }
  .banner .eyebrow { font-family: Arial, sans-serif; font-size: 7.4pt; color: #F2B830; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 3px; }
  .banner h1 { margin: 0; font-size: 15.5pt; color: #fff; letter-spacing: 0.04em; text-transform: uppercase; line-height: 1.15; }
  .banner .sub { font-family: Arial, sans-serif; font-size: 8.5pt; color: rgba(255,255,255,0.88); margin-top: 4px; }
  h2 { font-family: Arial, sans-serif; font-size: 10.6pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 9px; margin: 14px 0 8px; text-transform: uppercase; letter-spacing: 0.03em; }
  p { margin: 0 0 8px; font-family: Arial, sans-serif; font-size: 9pt; color: #27342D; }
  .swatchRow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; margin-bottom: 12px; }
  .swatchCard { border: 1px solid #D3DDD7; border-radius: 6px; overflow: hidden; background: #fff; }
  .swatchTop { height: 54px; }
  .swatchBody { padding: 8px 10px; font-family: Arial, sans-serif; }
  .swatchBody strong { display: block; font-size: 8.8pt; color: #0F2E20; }
  .swatchBody span { display: block; font-size: 7.8pt; color: #0B6E3B; font-weight: 700; margin-top: 2px; }
  .swatchBody small { display: block; font-size: 7.2pt; color: #5B6962; margin-top: 1px; }
  .crestGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 12px; }
  .crestBox { border: 1px solid #D3DDD7; border-radius: 6px; overflow: hidden; background: #FAF8F2; text-align: center; }
  .crestStage { height: 118px; display: flex; align-items: center; justify-content: center; padding: 10px; background: #F5F2EA; border-bottom: 1px solid #E3E7E4; }
  .crestStage.dark { background: #0F2E20; }
  .crestStage img { width: auto; height: 94px; object-fit: contain; }
  .crestMeta { padding: 8px 10px; font-family: Arial, sans-serif; text-align: left; background: #fff; }
  .crestMeta strong { display: block; font-size: 8.5pt; color: #0F2E20; }
  .crestMeta small { display: block; font-size: 7.6pt; color: #4A5952; line-height: 1.38; margin-top: 2px; }
  .lockupStrip { border: 1px solid #D3DDD7; border-radius: 6px; background: #0F2E20; color: #fff; padding: 12px 16px; display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }
  .lockupStrip img { width: auto; height: 64px; object-fit: contain; flex-shrink: 0; }
  .lockupRule { width: 1.5px; height: 48px; background: linear-gradient(180deg, rgba(242,184,48,0.18), rgba(242,184,48,0.88), rgba(242,184,48,0.18)); }
  .lockupText strong { display: block; font-family: Georgia, serif; font-size: 14.5pt; letter-spacing: 0.14em; color: #F7D47A; line-height: 1; }
  .lockupText span { display: block; font-family: Arial, sans-serif; font-size: 7.8pt; letter-spacing: 0.18em; color: #fff; font-weight: 700; margin-top: 4px; }
  .lockupText small { display: block; font-family: Arial, sans-serif; font-size: 6.7pt; letter-spacing: 0.16em; color: rgba(255,255,255,0.72); margin-top: 4px; }
  .twoCol { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .panel { border: 1px solid #D3DDD7; border-radius: 6px; padding: 10px 12px; background: #FAF8F2; }
  .panel h3 { margin: 0 0 5px; font-family: Arial, sans-serif; font-size: 9pt; color: #0B6E3B; text-transform: uppercase; letter-spacing: 0.05em; }
  .housePills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
  .housePill { font-family: Arial, sans-serif; font-size: 7.6pt; font-weight: 700; padding: 3px 8px; border-radius: 999px; color: #fff; }
  .ftr { margin-top: 14px; border-top: 1px solid #D3DDD7; padding-top: 7px; font-family: Arial, sans-serif; font-size: 7.6pt; color: #5C6B63; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="banner">
    <img src="${lightCrestUri}" alt="Jiddah Islamic Schools Authentic Coat of Arms" />
    <div>
      <div class="eyebrow">Official Institutional Brand Book · 2027 Edition</div>
      <h1>Jiddah Islamic Schools — Visual Brand Standards</h1>
      <div class="sub">Authentic Heraldic Crest, Color System, Typography &amp; Four Houses Identity · Nsaggu, Wakiso</div>
    </div>
  </div>

  <h2>1. Authentic Heraldic Coat of Arms (Official Marks)</h2>
  <p>The Jiddah Royal Shield Crest preserves the school&rsquo;s emerald heraldic shield, solid white inner field framing the crescent moon, five-point star, and scholar&rsquo;s quill of knowledge, open Holy Qur&rsquo;an, upper school arch (<em>&ldquo;JIDDAH ISLAMIC NUR.&amp; PRI.&rdquo;</em>), and orange motto scroll (<em>&ldquo;Strive For Life And Here After&rdquo;</em>). Always preserve its natural <strong>0.82 : 1</strong> shield proportion and maintain at least 20% clear space around the shield.</p>

  <div class="crestGrid">
    <div class="crestBox">
      <div class="crestStage"><img src="${royalCrestUri}" alt="Royal Full-Color Shield Crest" /></div>
      <div class="crestMeta">
        <strong>Primary Royal Crest (Full Color)</strong>
        <small>Strict two-tone mark: Jiddah Emerald shield with ivory pinstripe, crescent, star, quill, open Qur&rsquo;an and motto ribbon. Primary mark for light headers, stationery &amp; circulars.</small>
      </div>
    </div>
    <div class="crestBox">
      <div class="crestStage dark"><img src="${lightCrestUri}" alt="Dark-Field Gold & Ivory Crest" /></div>
      <div class="crestMeta">
        <strong>Dark-Field &amp; Apparel Mark</strong>
        <small>Ivory-shell version of the same two-tone mark for deep forest-green headers, photo heroes, blazers, dark banners &amp; knitwear embroidery.</small>
      </div>
    </div>
    <div class="crestBox">
      <div class="crestStage"><img src="${forestCrestUri}" alt="Single-Ink Forest Crest" /></div>
      <div class="crestMeta">
        <strong>Single-Ink Forest Monochrome</strong>
        <small>Clean #0F2E20 vector mark for official rubber stamps, exam papers, embossing, and single-ink print schedules.</small>
      </div>
    </div>
  </div>

  <div class="lockupStrip">
    <img src="${lightCrestUri}" alt="Jiddah Shield" />
    <div class="lockupRule"></div>
    <div class="lockupText">
      <strong>JIDDAH</strong>
      <span>ISLAMIC SCHOOLS</span>
      <small>NURSERY · PRIMARY · TAHFEEDH · EST. 2014</small>
    </div>
  </div>

  <h2>2. Official Institutional Color Palette</h2>
  <div class="swatchRow">
    <div class="swatchCard">
      <div class="swatchTop" style="background:#0F2E20;"></div>
      <div class="swatchBody"><strong>Deep Forest</strong><span>HEX #0F2E20</span><small>Primary Structural Ink</small></div>
    </div>
    <div class="swatchCard">
      <div class="swatchTop" style="background:#0B6E3B;"></div>
      <div class="swatchBody"><strong>Jiddah Emerald</strong><span>HEX #0B6E3B</span><small>Crest &amp; Uniform Field</small></div>
    </div>
    <div class="swatchCard">
      <div class="swatchTop" style="background:#E57217;"></div>
      <div class="swatchBody"><strong>Uniform Orange</strong><span>HEX #E57217</span><small>Action, Ribbon &amp; Energy</small></div>
    </div>
    <div class="swatchCard">
      <div class="swatchTop" style="background:#F2B830;"></div>
      <div class="swatchBody"><strong>Honor Gold</strong><span>HEX #F2B830</span><small>Heraldic Rim &amp; Honors</small></div>
    </div>
  </div>

  <div class="twoCol">
    <div class="panel">
      <h3>3. Typography System</h3>
      <p style="margin-bottom:0;">Display headings and institutional titles pair classical <strong>ITC Leawood Bold</strong> serif authority with clean <strong>Museo Sans</strong> body copy across desktop, mobile, and A4 family circulars.</p>
    </div>
    <div class="panel">
      <h3>4. Uniform &amp; Four Houses Identity</h3>
      <p style="margin-bottom:4px;">Daily uniforms pair crisp uniform-orange tops with forest-green trousers/skirts and green-trimmed orange veils; sportswear uses four CAPE houses with white side stripes:</p>
      <div class="housePills">
        <span class="housePill" style="background:#0B6E3B;">Jiddah House (Green)</span>
        <span class="housePill" style="background:#1D4ED8;">Blue House</span>
        <span class="housePill" style="background:#DC2626;">Red House</span>
        <span class="housePill" style="background:#E57217;">Orange House</span>
      </div>
    </div>
  </div>

  <div class="ftr">
    <span>Jiddah Islamic Nursery &amp; Primary School · Official Visual Identity Standards (2027)</span>
    <span>Nsaggu, Nakawuka Road, Wakiso · Strive For Life And Here After</span>
  </div>
</body>
</html>`;

const boardHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @page { size: A4; margin: 13mm 14mm 14mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 9.2pt; line-height: 1.46; }
  .hdr { display: flex; align-items: center; gap: 14px; border-bottom: 3px solid #0F2E20; padding-bottom: 9px; margin-bottom: 12px; }
  .hdr img { width: auto; height: 58px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 14.2pt; color: #0F2E20; letter-spacing: 0.03em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 8.2pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, sans-serif; font-size: 7.7pt; color: #4A5952; margin-top: 2px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 7.6pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 3.5px 9px; border-radius: 3px; margin-bottom: 9px; }
  h2 { font-family: Arial, sans-serif; font-size: 10.4pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 8px; margin: 12px 0 6px; break-after: avoid; }
  h3 { font-family: Arial, sans-serif; font-size: 9pt; color: #0B6E3B; margin: 8px 0 3px; }
  p { margin: 0 0 7px; font-family: Arial, sans-serif; font-size: 8.9pt; color: #24322B; }
  ul { margin: 4px 0 10px; padding-left: 18px; font-family: Arial, sans-serif; font-size: 8.8pt; color: #24322B; }
  li { margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 7px 0 11px; font-family: Arial, sans-serif; font-size: 8.3pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 6.5px 8px; font-weight: 700; }
  td { border: 1px solid #D3DDD7; padding: 6px 8px; vertical-align: top; }
  .callout { background: #FAF8F2; border: 1px solid #DFD7C2; border-left: 4px solid #0B6E3B; padding: 8px 11px; border-radius: 4px; font-family: Arial, sans-serif; font-size: 8.6pt; margin: 8px 0; }
  .pageBreak { page-break-before: always; }
  .ftr { margin-top: 12px; border-top: 1px solid #D3DDD7; padding-top: 6px; font-family: Arial, sans-serif; font-size: 7.5pt; color: #5C6B63; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="hdr">
    <img src="${royalCrestUri}" alt="Jiddah Crest" />
    <div>
      <h1>Jiddah Islamic Schools &mdash; Board of Governors Charter</h1>
      <div class="sub">Charter, Bylaws &amp; Guidelines for Board Operations · Est. 2014</div>
      <div class="meta">Nsaggu, Nakawuka Road, Wakiso District, Uganda · P.O. Box 34008, Kampala (U)</div>
    </div>
  </div>
  <span class="badge">Institutional Governance &middot; Draft Charter Reference (2027)</span>

  <h2>Article I: Purpose &amp; Institutional Mandate</h2>
  <p>The purpose of the Jiddah Islamic Nursery and Primary School Board of Governors is to provide strategic oversight, policy direction, and fiduciary stewardship to school administration in alignment with the Ministry of Education and Sports (MoES), Uganda National Examinations Board (UNEB), Uganda Muslim Education Association (UMEA), and authentic Islamic principles.</p>
  <div class="callout">
    <strong>Official Mission:</strong> &ldquo;To ensure that every child&rsquo;s needs are met by keeping children&rsquo;s interest, safety and happiness central to everything we do.&rdquo;<br/>
    <strong>School Motto:</strong> &ldquo;Strive For Life And Here After.&rdquo;
  </div>

  <h2>Article II: Core Values &amp; Governance Ethos</h2>
  <ul>
    <li><strong>God Fearing:</strong> Upholding Islamic faith, daily congregational Salah, Qur&rsquo;anic reverence, and prophetic Adab across every campus decision.</li>
    <li><strong>Quality Education &amp; Academic Excellence:</strong> Maintaining rigorous NCDC secular teaching alongside Theology, Arabic, and 30-Juz Full-Time Tahfeedh.</li>
    <li><strong>Transparency:</strong> Publishing clear termly circulars, itemized UGX fee structures, and Bursar-receipted accountability.</li>
    <li><strong>Self-Reliance:</strong> Equipping learners with practical CAPE life skills, discipline, and confidence for secondary school and adulthood.</li>
  </ul>

  <h2>Article III: Role &amp; Responsibilities of the Board</h2>
  <ul>
    <li>Safeguard the Islamic identity, child protection standards, and holistic welfare of Day, Boarding, and Tahfeedh scholars.</li>
    <li>Review and approve annual academic targets, staffing standards, and termly fee circulars submitted by the Headteacher and Bursar.</li>
    <li>Guide long-term campus master planning, dormitory hygiene, halal kitchen safety, and fire-safety preparedness.</li>
    <li>Serve as ambassadors connecting Wakiso, Greater Kampala, and Ugandan diaspora families with Jiddah&rsquo;s mission.</li>
  </ul>

  <div class="ftr"><span>Jiddah Islamic Nursery &amp; Primary School · Board Charter (Page 1 of 2)</span><span>Nsaggu, Wakiso District</span></div>

  <div class="pageBreak"></div>

  <div class="hdr">
    <img src="${royalCrestUri}" alt="Jiddah Crest" />
    <div>
      <h1>Standing Subcommittees, Safeguarding &amp; Ethics</h1>
      <div class="sub">Jiddah Islamic Schools Board of Governors · Operational Mandates</div>
      <div class="meta">Articles IV &ndash; VIII · Subcommittees, Terms, Welfare &amp; Governance Contacts</div>
    </div>
  </div>

  <h2>Article IV: Seven Standing Subcommittees</h2>
  <table>
    <thead><tr><th style="width:28%">Subcommittee</th><th style="width:72%">Core Mandate &amp; Deliverables</th></tr></thead>
    <tbody>
      <tr><td><strong>1. Islamic Identity &amp; Tahfeedh</strong></td><td>Oversees Qur&rsquo;an memorization milestones, six classical Mutuun standards, daily Salah rhythm, and Ramadhan campus care.</td></tr>
      <tr><td><strong>2. Finance &amp; Bursar Audit</strong></td><td>Reviews annual budgets, termly fee circulars, cash buy-out transparency, and Orphans Bursary allocations.</td></tr>
      <tr><td><strong>3. Campus Grounds &amp; Safety</strong></td><td>Conducts semi-annual inspections of classrooms, dormitories, halal kitchen, clean water systems, and fire-safety drills.</td></tr>
      <tr><td><strong>4. Admissions &amp; Welfare</strong></td><td>Monitors learner intake fairness, boarding matron ratios, zero-outside-snacks nutrition rules, and transport zone safety.</td></tr>
      <tr><td><strong>5. Academic Integrity (PLE &amp; IPLE)</strong></td><td>Tracks Nursery ECD milestones, Primary 6 IPLE readiness, Primary 7 UNEB PLE outcomes, and ICT/library growth.</td></tr>
      <tr><td><strong>6. Parent &amp; Diaspora Engagement</strong></td><td>Coordinates Annual Visitation &amp; Careers Day, PTA forums, alumni networks, and diaspora family communication.</td></tr>
      <tr><td><strong>7. CAPE &amp; Sports Development</strong></td><td>Supports Four Houses athletics (Blue, Green, Red, Orange), swimming safety, debate, and practical skill workshops.</td></tr>
    </tbody>
  </table>

  <h2>Article V: Board Membership, Terms &amp; Eligibility</h2>
  <p><strong>Eligibility &amp; Qualifications:</strong> Prospective Governors must demonstrate steadfast Islamic character, commitment to child safeguarding, and relevant expertise in Ugandan education, finance, law, architecture, healthcare, community leadership, or Islamic scholarship.</p>
  <p><strong>Terms of Service:</strong> Governors serve renewable terms aligned with the school calendar, attend quarterly full-Board sessions at Nsaggu Campus, and contribute actively to at least one standing subcommittee.</p>

  <h2>Article VI: Child Safeguarding &amp; Boarding Welfare Standards</h2>
  <ul>
    <li>Strict enforcement of the supervised 23-block daily schedule (04:00 AM Subhi through 10:00 PM lights-out).</li>
    <li>Zero-external-snacks policy ensuring 100% of boarding meals are freshly prepared in our inspected halal campus kitchen.</li>
    <li>Verified guardian pick-up authorization at the Nsaggu campus gate and dedicated campus sickbay triage protocols.</li>
    <li>Zero tolerance for bullying, corporal abuse, or negligence across all staff, wardens, matrons, and transport crews.</li>
  </ul>

  <h2>Article VII &amp; VIII: Ethics &amp; Official Governance Desk</h2>
  <p><strong>Conflict of Interest:</strong> Every Governor signs an annual declaration disclosing any personal, commercial, or familial interest relating to school procurement, land, transport contracts, or bursary awards, and recuses themselves from related votes.</p>
  <div class="callout">
    <strong>Campus Address:</strong> Nsaggu, Nakawuka Road, Wakiso District · P.O. Box 34008, Kampala (U)<br/>
    <strong>Main Office Lines:</strong> +256 705 399 893 · +256 745 527 821 · +256 788 057 499 · <strong>Email:</strong> info@jiddahislamicschools.ac.ug
  </div>

  <div class="ftr"><span>Jiddah Islamic Nursery &amp; Primary School · Board Charter (Page 2 of 2)</span><span>Draft Governance Charter Reference (2027)</span></div>
</body>
</html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();

for (const [filename, html] of [
  ['Jiddah_Visual_Brand_Guidelines_2027.pdf', brandHtml],
  ['Jiddah_Board_of_Governors_Charter_2027.pdf', boardHtml],
]) {
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.pdf({
    path: path.join(outDir, filename),
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log('Generated', filename);
}

await browser.close();
