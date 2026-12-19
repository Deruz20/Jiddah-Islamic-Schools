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
  .cover { border: 2px solid #0F2E20; border-top: 8px solid #0F2E20; padding: 26px 28px; margin-bottom: 18px; background: #FAF8F2; text-align: center; }
  .cover img { width: auto; height: 88px; object-fit: contain; display: inline-block; margin-bottom: 10px; }
  .cover h1 { margin: 0; font-size: 19pt; color: #0F2E20; letter-spacing: 0.05em; text-transform: uppercase; }
  .cover .sub { font-family: Arial, sans-serif; font-size: 9.5pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; margin: 5px 0 10px; }
  .cover .edition { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 8.5pt; font-weight: 700; padding: 5px 14px; border-radius: 999px; letter-spacing: 0.08em; text-transform: uppercase; }
  h2 { font-size: 12.5pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 9px; margin: 16px 0 7px; page-break-after: avoid; }
  p { margin: 0 0 8px; font-family: Arial, sans-serif; font-size: 9.3pt; color: #27342D; }
  ul { margin: 5px 0 11px; padding-left: 18px; font-family: Arial, sans-serif; font-size: 9.2pt; }
  li { margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 13px; font-family: Arial, sans-serif; font-size: 8.8pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 6.5px 9px; font-weight: 700; }
  td { border: 1px solid #D5DFD8; padding: 6px 9px; vertical-align: top; }
  tr:nth-child(even) td { background: #F7FAF8; }
  .box { background: #F4F9F6; border: 1px solid #C8DDD0; border-left: 4px solid #0B6E3B; padding: 10px 13px; margin: 11px 0; font-family: Arial, sans-serif; font-size: 9pt; }
  .pb { page-break-before: always; }
  .ftr { margin-top: 18px; padding-top: 8px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 8pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="cover">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <h1>Student &amp; Parent Handbook</h1>
    <div class="sub">Jiddah Islamic Nursery &amp; Primary School &middot; Nsaggu, Wakiso District</div>
    <span class="edition">Official 2027 Academic Year Edition</span>
    <p style="margin-top:12px;color:#44524B;">&ldquo;Strive For Life And Here After&rdquo; &middot; P.O. Box 34008, Kampala (U) &middot; Tel: +256 705 399 893 / +256 745 527 821</p>
  </div>

  <h2>Section 1: Institutional Ethos &amp; Islamic Honor Code (Adab)</h2>
  <p>Jiddah Islamic Schools is a God-fearing, disciplined family community guided by the partnership of <strong>Parent-Teachers</strong>. Every Day, Boarding, and Tahfeedh scholar upholds five foundational pillars of our Islamic Honor Code:</p>
  <ul>
    <li><strong>Truthfulness &amp; Integrity (Sidq &amp; Amanah):</strong> Speak honestly to teachers, matrons, and peers; complete all homework, classwork, and examinations solely through personal effort.</li>
    <li><strong>Reverence for Worship &amp; Knowledge:</strong> Observe the five daily congregational prayers punctually, treat every Mushaf and textbook with respect, and listen attentively in class.</li>
    <li><strong>Respect for Property &amp; Peers:</strong> Never take or use another scholar&rsquo;s belongings without permission; reject bullying, harsh speech, or teasing in all dormitories and playgrounds.</li>
    <li><strong>Modest Appearance &amp; Uniform Pride:</strong> Wear the prescribed burnt-orange and forest-green uniform (or boarding weekend wear / Four Houses sports kit) cleanly and neatly every day.</li>
    <li><strong>Campus Care &amp; Safety Responsibility:</strong> Keep classrooms, ablution bays, dormitories, and Nsaggu green grounds spotless; follow fire-safety and gate security instructions immediately.</li>
  </ul>

  <h2>Section 2: Daily Boarding Rhythm (04:00 AM &ndash; 10:00 PM)</h2>
  <table>
    <thead><tr><th>Time</th><th>Activity</th><th>Supervision</th></tr></thead>
    <tbody>
      <tr><td>04:00 AM &ndash; 04:50 AM</td><td>Wake-up, bathing, dormitory lock (04:30 AM) &amp; early warm tea</td><td>Matrons &amp; Boys&rsquo; Warden</td></tr>
      <tr><td>04:50 AM &ndash; 06:10 AM</td><td>Morning Aqeedah/Adab, Subhi (Fajr) prayer &amp; Morning Adhkar</td><td>Campus Masjid Imams</td></tr>
      <tr><td>06:10 AM &ndash; 07:30 AM</td><td>Early-morning Yasarnah, Qur&rsquo;an recitation &amp; breakfast</td><td>Theology &amp; Kitchen Staff</td></tr>
      <tr><td>08:00 AM &ndash; 01:00 PM</td><td>Core NCDC Secular &amp; Theology Lessons (with mid-morning break)</td><td>Section Teachers</td></tr>
      <tr><td>01:00 PM &ndash; 04:15 PM</td><td>Dhuhr prayer, freshly cooked halal lunch, afternoon classes &amp; ICT/Library</td><td>Educators &amp; Imams</td></tr>
      <tr><td>04:15 PM &ndash; 06:30 PM</td><td>Asr prayer, CAPE Sports / Four Houses recreation, bathing &amp; supper</td><td>CAPE Coaches &amp; Matrons</td></tr>
      <tr><td>06:30 PM &ndash; 10:00 PM</td><td>Evening Adhkar, Maghrib, supervised prep, Isha prayer &amp; lights-out</td><td>Prep Teachers &amp; Wardens</td></tr>
    </tbody>
  </table>

  <div class="pb"></div>
  <h2>Section 3: Strict Zero-Outside-Snacks &amp; Halal Nutrition Policy</h2>
  <div class="box">
    <strong>Child Health Protection Rule:</strong> To protect every learner from food contamination, unmonitored allergies, and dormitory inequity, <strong>no external snacks, sodas, sweets, packed fast foods, or unverified foods</strong> may be packed into trunks or brought during Visitation Days. All balanced halal meals &mdash; plus Ramadhan Suhoor and Iftar platters &mdash; are freshly prepared inside Jiddah&rsquo;s inspected campus kitchen.
  </div>

  <h2>Section 4: Uniform Standards &amp; Four Houses Sportswear</h2>
  <ul>
    <li><strong>Main Class Uniform:</strong> Boys wear burnt-orange collared shirt, forest-green trousers, black leather shoes, green-and-orange-striped (or white) stockings, and white/black prayer cap. Girls wear burnt-orange long-sleeve top, forest-green dress, forest-green hijab with orange edging, black shoes, and stockings.</li>
    <li><strong>Boarding Weekend Wear:</strong> All-green modest campus attire (green shirt &amp; trousers for boys; green dress &amp; veil for girls).</li>
    <li><strong>CAPE Four Houses Kits:</strong> Green (Jiddah House), Blue, Red, and Orange house shirts paired with white-striped track trousers (modest skirt-trousers &amp; long sleeves for girls).</li>
  </ul>

  <h2>Section 5: Attendance, Gate Security, Sickbay &amp; Visitation Day</h2>
  <ul>
    <li><strong>Controlled Gate Access:</strong> Visitors sign in at the main Nsaggu gate desk and verify guardian identity before seeing any scholar. No learner leaves campus with an unauthorized adult.</li>
    <li><strong>Sickbay &amp; Prescribed Medication:</strong> Parents declare asthma, allergies, or chronic conditions upon admission. All prescribed medication is handed directly to the Senior Matron/Nurse with written dosage instructions &mdash; never kept loose in suitcases.</li>
    <li><strong>Zero Personal Phones or Electronics:</strong> Learners do not carry mobile phones or personal gadgets on campus. Parent check-ins are coordinated warmly through the Main Office (+256 705 399 893 / +256 745 527 821).</li>
    <li><strong>Term 1 2027 Key Dates:</strong> Boarding reports 30&ndash;31 Jan 2027; Day reports 1 Feb 2027; Expected Ramadhan 8 Feb 2027; Eid 10 Mar 2027; Annual Visitation &amp; Careers Day 27 Mar 2027; Term Closes 30 Apr 2027.</li>
  </ul>

  <div class="ftr">
    <span>Jiddah Islamic Schools &middot; Official 2027 Student &amp; Parent Handbook</span>
    <span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso District</span>
  </div>
</body></html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
const target = path.join(outDir, 'Jiddah_Student_and_Parent_Handbook_2027.pdf');
await page.pdf({ path: target, format: 'A4', printBackground: true });
console.log('Generated Jiddah_Student_and_Parent_Handbook_2027.pdf (' + Math.round(fs.statSync(target).size / 1024) + ' KB)');
await browser.close();
