import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });

const crestSvg = fs.readFileSync(path.resolve('public/brand/favicon.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const baseCss = `
  @page { size: A4; margin: 16mm 15mm 18mm 15mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 10.5pt; line-height: 1.5; }
  .hdr { display: flex; align-items: center; gap: 14px; border-bottom: 3px solid #0F2E20; padding-bottom: 12px; margin-bottom: 18px; }
  .hdr img { width: 58px; height: 58px; }
  .hdr h1 { margin: 0; font-size: 16pt; color: #0F2E20; letter-spacing: 0.04em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, Helvetica, sans-serif; font-size: 8.5pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, Helvetica, sans-serif; font-size: 8pt; color: #4A5650; margin-top: 3px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; margin-bottom: 10px; }
  h2 { font-size: 13pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 9px; margin: 18px 0 8px; }
  h3 { font-family: Arial, sans-serif; font-size: 10pt; color: #0B6E3B; text-transform: uppercase; letter-spacing: 0.05em; margin: 14px 0 6px; }
  p { margin: 0 0 8px; font-family: Arial, Helvetica, sans-serif; font-size: 9.5pt; color: #27342D; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-family: Arial, Helvetica, sans-serif; font-size: 9pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 7px 9px; font-weight: 700; }
  td { border: 1px solid #D5DFD8; padding: 6.5px 9px; vertical-align: top; }
  tr:nth-child(even) td { background: #F7FAF8; }
  .box { background: #FAF7F0; border: 1px solid #E7D8B6; border-left: 4px solid #E57217; padding: 10px 13px; margin: 12px 0; font-family: Arial, sans-serif; font-size: 9pt; }
  ul, ol { margin: 6px 0 12px; padding-left: 18px; font-family: Arial, sans-serif; font-size: 9.3pt; }
  li { margin-bottom: 4px; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .field { border-bottom: 1px dotted #6B7771; height: 22px; margin-bottom: 10px; font-family: Arial, sans-serif; font-size: 8.5pt; color: #5C6862; }
  .ftr { margin-top: 22px; padding-top: 8px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 8pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const wrapDoc = (badge, title, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Jiddah Islamic Nursery &amp; Primary School</h1>
      <div class="sub">Nursery &middot; Primary (Day &amp; Boarding) &middot; Full-Time Tahfeedh &middot; &ldquo;Strive For Life And Here After&rdquo;</div>
      <div class="meta">Nsaggu, Nakawuka Road, Wakiso District &middot; P.O. Box 34008, Kampala (U) &middot; Tel: +256 705 399 893 / +256 745 527 821 / +256 788 057 499</div>
    </div>
  </div>
  <span class="badge">${badge}</span>
  ${body}
  <div class="ftr">
    <span>Jiddah Islamic Schools &middot; Official 2027 Admissions Publication</span>
    <span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso District</span>
  </div>
</body></html>`;

const docs = [
  {
    file: 'Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf',
    html: wrapDoc('Official 2027 Financial Guide', '2027 Fee Structure', `
      <h2>1. Termly Tuition &amp; Boarding Schedule (Term 1 2027)</h2>
      <p>Guided by our core value of Transparency, Jiddah Islamic Schools publishes all termly tuition, uniform, examination, transport, and optional cash buy-out figures upfront. <em>(Final termly invoice verified at Bursar Office upon admission.)</em></p>
      <table>
        <thead><tr><th>Section / Programme</th><th>Day Scholar (Per Term)</th><th>Boarding Scholar (Per Term)</th><th>Scope &amp; Notes</th></tr></thead>
        <tbody>
          <tr><td><strong>Nursery (Baby, Middle, Top)</strong></td><td>UGX 250,000</td><td>UGX 550,000</td><td>ECD phonics, numeracy, gentle Du&rsquo;a; campus stationery coordinated at UGX 50,000</td></tr>
          <tr><td><strong>Lower &amp; Transition Primary (P.1 &ndash; P.4)</strong></td><td>UGX 300,000</td><td>UGX 650,000</td><td>NCDC secular subjects + daily Islamic Theology &amp; Yasarnah</td></tr>
          <tr><td><strong>Upper Primary &amp; Candidates (P.5 &ndash; P.7)</strong></td><td>UGX 350,000 (P.5 Day)</td><td>UGX 750,000</td><td><strong>P.6 (IPLE) &amp; P.7 (UNEB PLE) are strictly Boarding</strong> for supervised evening prep</td></tr>
          <tr><td><strong>Full-Time Residential Tahfeedh</strong></td><td>Boarding Only</td><td>UGX 750,000</td><td>Girls &lt;18, Boys &lt;15; complete New Comer 22-item entry package: UGX 1,476,600</td></tr>
        </tbody>
      </table>

      <h2>2. Entry, Uniform, Examination &amp; Ramadhan Charges</h2>
      <table>
        <thead><tr><th>Item</th><th>Published Figure (UGX)</th><th>Applicability</th></tr></thead>
        <tbody>
          <tr><td>Placement Interview / Assessment Fee</td><td>UGX 20,000</td><td>One-off at entry assessment (interviews start 11 January 2027)</td></tr>
          <tr><td>Official Admission Form &amp; File</td><td>UGX 30,000</td><td>One-off upon formal offer of placement</td></tr>
          <tr><td>Complete Day Scholar Uniform Set</td><td>UGX 190,000</td><td>Orange top, forest-green bottom, crest &amp; veil/cap (new entrants)</td></tr>
          <tr><td>Complete Boarding Uniform + Weekend Wear</td><td>UGX 240,000</td><td>Includes all-green boarding weekend uniform &amp; Four Houses sports kit</td></tr>
          <tr><td>Primary 6 IPLE Examination &amp; Registration</td><td>UGX 100,000 + UGX 25,000</td><td>Primary 6 UMEA Islamic Primary Leaving Examination candidates</td></tr>
          <tr><td>Primary 7 UNEB PLE &amp; Mock Fees</td><td>UGX 150,000</td><td>Primary 7 national candidate registration &amp; mock series</td></tr>
          <tr><td>Blessed Ramadhan Campus Care Contribution</td><td>UGX 50,000</td><td>Supports warm Suhoor, campus Iftar platters &amp; Eid celebration (Term 1 2027)</td></tr>
        </tbody>
      </table>

      <h2>3. Optional Requirements Cash Buy-Out &amp; Day Transport Zones</h2>
      <div class="grid2">
        <div>
          <h3>Optional Cash Buy-Out</h3>
          <p>Busy families may either bring physical scholastic/hygiene items or pay the Optional Cash Buy-Out (<strong>UGX 210,000 &ndash; UGX 568,000</strong> by class &amp; residency) directly at the Bursar desk for an itemized receipt.</p>
          <p><strong>Nursery Stationery Package:</strong> UGX 50,000/term.</p>
        </div>
        <div>
          <h3>Day-Scholar School Van Zones</h3>
          <ul>
            <li><strong>Zone 1 (Butega / Nankonge / Nkungulutale):</strong> UGX 150,000</li>
            <li><strong>Zone 2 (Nalubudde / Kisozi):</strong> UGX 200,000</li>
            <li><strong>Zone 3 (Nakigalala / Kasenge):</strong> UGX 300,000</li>
            <li><strong>Zone 4 (Nakawuka / Kinaawa):</strong> UGX 350,000</li>
          </ul>
        </div>
      </div>

      <div class="box">
        <strong>Payment Transparency &amp; Bursar Verification:</strong> Always collect an official stamped Jiddah Islamic Schools receipt or verified SchoolPay/Bank deposit slip from the Bursar Office (+256 788 057 499 / +256 705 399 893). Families seeking confidential Orphans Bursary assistance should speak with the Headteacher during the admissions window.
      </div>
    `)
  },
  {
    file: 'Jiddah_2027_Admissions_Application_and_Checklist.pdf',
    html: wrapDoc('Official 2027 Admissions Pack', 'Admissions Pack & Checklist', `
      <h2>1. Key Term 1 2027 Admissions &amp; Reporting Dates</h2>
      <table>
        <thead><tr><th>Milestone</th><th>Date / Hours</th><th>Location / Notes</th></tr></thead>
        <tbody>
          <tr><td>Admissions Interviews &amp; Assessments Open</td><td>Monday, 11 January 2027 (Mon&ndash;Fri, 8:00 AM &ndash; 5:00 PM)</td><td>Nsaggu Main Campus &middot; Assessment Fee UGX 20,000</td></tr>
          <tr><td>Boarding Scholars Reporting Days</td><td>Saturday &ndash; Sunday, 30 &ndash; 31 January 2027</td><td>Dormitory check-in, matron verification &amp; uniform issue</td></tr>
          <tr><td>Day Scholars Reporting Day</td><td>Monday, 1 February 2027 (7:30 AM)</td><td>Classroom placement &amp; opening assembly</td></tr>
          <tr><td>Expected Start of Ramadhan / Eid al-Fitr</td><td>8 February 2027 / 10 March 2027</td><td>Campus Suhoor, Iftar &amp; Tarawih programme</td></tr>
          <tr><td>Annual Visitation &amp; Careers Day</td><td>Saturday, 27 March 2027</td><td>Parent-Teacher book review &amp; mentorship showcase</td></tr>
          <tr><td>End of Term 1 2027</td><td>Friday, 30 April 2027</td><td>Official Term 1 closing &amp; report cards</td></tr>
        </tbody>
      </table>

      <h2>2. Mandatory Documents Checklist (All New &amp; Transfer Applicants)</h2>
      <ul>
        <li><strong>Learner NIRA Birth Certificate</strong> (clear photocopy; original sighted at registration)</li>
        <li><strong>Two (2) Recent Passport-Size Photographs</strong> of the learner + one of primary parent/guardian</li>
        <li><strong>Previous Academic Report Card</strong> (for P.1&ndash;P.7 and transfer pupils) &amp; UNEB/EMIS Transfer Letter where applicable</li>
        <li><strong>Immunisation / Medical Note</strong> noting any allergies, asthma, or dietary/medical needs for the Campus Sickbay</li>
        <li><strong>Diaspora Families:</strong> Local Ugandan emergency guardian contact details &amp; holiday collection authorization</li>
        <li><strong>Orphans Bursary Applicants:</strong> Official NIRA Death Certificate(s) of deceased parent(s) (handled confidentially)</li>
      </ul>

      <h2>3. Quick Pre-Registration Summary Slip (Bring to Nsaggu Admissions Desk)</h2>
      <div class="grid2">
        <div>
          <div class="field">Learner Full Name:</div>
          <div class="field">Date of Birth &amp; Gender:</div>
          <div class="field">Programme (Nursery / Primary / Tahfeedh):</div>
          <div class="field">Residency (Day / Boarding):</div>
        </div>
        <div>
          <div class="field">Parent / Guardian Full Name:</div>
          <div class="field">Telephone / Mobile Number:</div>
          <div class="field">Home Village / Diaspora Country:</div>
          <div class="field">Previous School &amp; Class:</div>
        </div>
      </div>

      <div class="box">
        <strong>Placement Assessment Note:</strong> Our short, supportive placement interview evaluates age-appropriate English reading, foundational numeracy, and Qur&rsquo;an familiarity so we place every learner in the exact class where they will thrive &mdash; never to intimidate young children.
      </div>
    `)
  },
  {
    file: 'Jiddah_Boarding_Requirements_Packing_List_2027.pdf',
    html: wrapDoc('Official 2027 Packing & Uniform Guide', 'Requirements & Packing List', `
      <h2>1. Termly Scholastic &amp; Hygiene Requirements (Physical or Buy-Out)</h2>
      <p>Families may bring the physical items below on Reporting Day OR opt for our <strong>Optional Requirements Cash Buy-Out (UGX 210,000 &ndash; UGX 568,000)</strong> at the Bursar desk for hassle-free campus supply.</p>
      <table>
        <thead><tr><th>Requirement Item</th><th>Day Scholar</th><th>Boarding Scholar</th></tr></thead>
        <tbody>
          <tr><td>Ream of Paper (Dolphin / Rotatrim)</td><td>1 ream (or UGX 25,000) &mdash; Nurs&ndash;P.3 once/yr; P.4&ndash;P.7 termly</td><td>1 ream (or UGX 25,000)</td></tr>
          <tr><td>Rice (Balanced Campus Nutrition)</td><td>Not applicable</td><td>5 kg per term</td></tr>
          <tr><td>Sugar</td><td>3 kg (P.1 &ndash; P.7)</td><td>5 kg (Nursery &ndash; P.7)</td></tr>
          <tr><td>Laundry Soap &amp; Detergent</td><td>Per class circular</td><td>5 bars White Star + 1 medium tin Omo</td></tr>
          <tr><td>Toilet Tissue &amp; Campus Brooms</td><td>6 rolls &middot; 1 soft &amp; 1 hard broom</td><td>10 rolls &middot; 1 soft &amp; 1 hard broom</td></tr>
          <tr><td>Nursery Classroom Stationery</td><td>UGX 50,000 coordinated on campus</td><td>UGX 50,000 coordinated on campus</td></tr>
        </tbody>
      </table>

      <h2>2. Boarding Personal Trunk Essentials (Clearly Label Every Item)</h2>
      <div class="grid2">
        <ul>
          <li>3-inch or 4-inch standard single mattress + waterproof mackintosh (for younger boarders)</li>
          <li>2 pairs of clean bedsheets, 1 warm blanket, 1 mosquito net, 1 pillow &amp; pillowcase</li>
          <li>Metallic or lockable suitcase with 2 strong padlocks (spare key held by Matron/Warden)</li>
          <li>Plastic basin, 10L jerrycan/bucket, bathing sponge, towel &amp; toothpaste/brush</li>
        </ul>
        <ul>
          <li>2 pairs of black leather school shoes + polish &amp; brush; 1 pair bathroom slippers</li>
          <li>Personal Mushaf (Holy Qur&rsquo;an), clean prayer mat &amp; white/black prayer cap (boys) or prayer hijab (girls)</li>
          <li>Sufficient undergarments, vest/petty coats, 3 pairs of school stockings &amp; sweater</li>
          <li>Labeled drinking bottle, plate, cup &amp; spoon (metallic/BPA-free)</li>
        </ul>
      </div>

      <h2>3. Official Uniform &amp; Four Houses Sportswear Standard</h2>
      <ul>
        <li><strong>Main Class Uniform:</strong> Burnt-orange collared shirt &amp; forest-green trousers (boys); long-sleeve orange top, forest-green dress &amp; green hijab with orange edging (girls); black leather shoes &amp; green-with-orange-stripe or white stockings.</li>
        <li><strong>Boarding Weekend Wear:</strong> All-green modest campus attire (green shirt &amp; green trousers for boys; green dress &amp; veil for girls).</li>
        <li><strong>CAPE Four Houses Sportswear:</strong> House shirt &amp; white-striped track trousers (skirt-trousers &amp; long-sleeve tops for girls) in Green (Jiddah House), Blue, Red, or Orange.</li>
      </ul>

      <div class="box">
        <strong>Strict Zero-Outside-Snacks &amp; Child Safety Policy:</strong> To protect learners from food poisoning, allergies, and inequity, <strong>no external snacks, sodas, sweets, or unapproved medicines</strong> are permitted inside dormitories or during Visitation Days. All balanced halal meals are freshly prepared in our supervised campus kitchen.
      </div>
    `)
  },
  {
    file: 'Jiddah_Orphans_Bursary_Application_Guide_2027.pdf',
    html: wrapDoc('Confidential Financial Assistance', 'Orphans Bursary Guide', `
      <h2>1. Purpose &amp; Islamic Stewardship (Kafalah)</h2>
      <p>Jiddah Islamic Schools upholds a dignified, confidential <strong>Orphans &amp; Needy Scholars Bursary</strong> to ensure talented Muslim children who have lost one or both parents still access quality Ugandan NCDC primary education, safe boarding care, and Qur&rsquo;anic memorization without stigma.</p>
      <p>Every bursary scholar wears the exact same uniform, shares the exact same meals and classrooms, and enjoys full privacy &mdash; awards are known solely to the Headteacher, Bursar, and Governance Bursary Subcommittee.</p>

      <h2>2. Support Tiers Considered</h2>
      <ul>
        <li><strong>Partial Tuition Bursary:</strong> Reduction on termly Day or Boarding tuition based on verified household need.</li>
        <li><strong>Comprehensive Orphan Sponsorship:</strong> Tuition, Boarding, Uniform, and Requirements coverage funded through school Waqf and verified community sponsors.</li>
        <li><strong>Sibling &amp; Hardship Payment Flexibility:</strong> Structured termly installment plans arranged confidentially with the Bursar Office.</li>
      </ul>

      <h2>3. Required Verification Documents</h2>
      <table>
        <thead><tr><th>#</th><th>Document</th><th>Purpose</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Official NIRA Death Certificate(s)</td><td>Verifies bereavement of deceased parent(s)</td></tr>
          <tr><td>2</td><td>Learner NIRA Birth Certificate</td><td>Confirms child&rsquo;s legal identity, parentage &amp; age</td></tr>
          <tr><td>3</td><td>Passport Photographs (Learner &amp; Guardian)</td><td>Student file &amp; authorized guardian verification</td></tr>
          <tr><td>4</td><td>Latest School Report Card &amp; LC1 / Imam Letter</td><td>Class placement &amp; community need confirmation</td></tr>
        </tbody>
      </table>

      <h2>4. How to Apply or Sponsor an Orphan Scholar</h2>
      <ol>
        <li>Bring the verification documents in a sealed folder to the <strong>Headteacher&rsquo;s Office at Nsaggu Campus</strong> during admissions (from 11 January 2027, 8:00 AM &ndash; 5:00 PM) or call <strong>+256 745 527 821</strong> for a private appointment.</li>
        <li>The confidential Bursary Subcommittee reviews every file within 5 working days and issues a written fee adjustment letter directly to the guardian.</li>
        <li><strong>For Well-Wishers &amp; Diaspora Sponsors:</strong> Email <em>info@jiddahislamicschools.ac.ug</em> or call +256 705 399 893 to sponsor a learner&rsquo;s termly tuition, boarding, or Tahfeedh care with full Bursar receipt accountability.</li>
      </ol>
    `)
  }
];

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
for (const d of docs) {
  await page.setContent(d.html, { waitUntil: 'load' });
  const target = path.join(outDir, d.file);
  await page.pdf({ path: target, format: 'A4', printBackground: true });
  const stat = fs.statSync(target);
  console.log(`Generated ${d.file} (${Math.round(stat.size / 1024)} KB)`);
}
await browser.close();
