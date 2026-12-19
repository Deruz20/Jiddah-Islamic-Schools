import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });
const crestSvg = fs.readFileSync(path.resolve('public/brand/jiddah-crest.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const baseCss = `
  @page { size: A4; margin: 16mm 15mm 18mm 15mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 10pt; line-height: 1.5; }
  .hdr { display: flex; align-items: center; gap: 14px; border-bottom: 3px solid #0F2E20; padding-bottom: 11px; margin-bottom: 16px; }
  .hdr img { width: auto; height: 62px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 15.5pt; color: #0F2E20; letter-spacing: 0.04em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 8.5pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, sans-serif; font-size: 8pt; color: #4A5650; margin-top: 3px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; margin-bottom: 10px; }
  h2 { font-size: 12.5pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 9px; margin: 16px 0 7px; }
  p { margin: 0 0 8px; font-family: Arial, sans-serif; font-size: 9.4pt; color: #27342D; }
  table { width: 100%; border-collapse: collapse; margin: 9px 0 13px; font-family: Arial, sans-serif; font-size: 8.9pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 7px 9px; font-weight: 700; }
  td { border: 1px solid #D5DFD8; padding: 6px 9px; vertical-align: top; }
  tr:nth-child(even) td { background: #F7FAF8; }
  .box { background: #FAF7F0; border: 1px solid #E7D8B6; border-left: 4px solid #E57217; padding: 10px 13px; margin: 12px 0; font-family: Arial, sans-serif; font-size: 9pt; }
  ul { margin: 5px 0 11px; padding-left: 18px; font-family: Arial, sans-serif; font-size: 9.2pt; }
  li { margin-bottom: 4px; }
  .ftr { margin-top: 20px; padding-top: 8px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 8pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const wrapDoc = (badge, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Jiddah Islamic Nursery &amp; Primary School</h1>
      <div class="sub">Dual NCDC National &amp; Islamic Theology Curriculum &middot; &ldquo;Strive For Life And Here After&rdquo;</div>
      <div class="meta">Nsaggu, Nakawuka Road, Wakiso District &middot; P.O. Box 34008, Kampala (U) &middot; Tel: +256 705 399 893 / +256 745 527 821</div>
    </div>
  </div>
  <span class="badge">${badge}</span>
  ${body}
  <div class="ftr">
    <span>Jiddah Islamic Schools &middot; Official 2027 Academic Publication</span>
    <span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso District</span>
  </div>
</body></html>`;

const docs = [
  {
    file: 'Jiddah_2027_Curriculum_and_Subject_Prospectus.pdf',
    html: wrapDoc('2027 Academic Prospectus', `
      <h2>1. Integrated Ugandan NCDC + Islamic Theology Architecture</h2>
      <p>Jiddah Islamic Nursery &amp; Primary School delivers Uganda&rsquo;s National Curriculum Development Centre (NCDC) syllabus seamlessly alongside structured Arabic, Yasarnah, Qur&rsquo;an, Aqeedah, and Fiqh &mdash; preparing every learner for dual national distinction in P.6 UMEA IPLE and P.7 UNEB PLE.</p>
      <table>
        <thead><tr><th>Wing &amp; Classes</th><th>Core NCDC Secular Subjects</th><th>Integrated Islamic &amp; Co-Curricular Scope</th></tr></thead>
        <tbody>
          <tr><td><strong>Nursery &amp; ECD</strong><br/>Baby, Middle, Top (Ages 3&ndash;6)</td><td>Phonics &amp; Pre-Reading, Early Numeracy, Environmental Awareness, Creative Play &amp; Motor Skills</td><td>Daily Short Surahs, Prophetic Du&rsquo;as, Islamic Greetings &amp; Adab, Playful Storytelling</td></tr>
          <tr><td><strong>Lower Primary</strong><br/>P.1 &ndash; P.3 (Thematic)</td><td>Literacy I &amp; II, English Language, Mathematics, Christian/Islamic Religious Ed., Creative Arts &amp; PE</td><td>Foundational Yasarnah Reading, Juz Amma Memorization, Basic Wudhu &amp; Salah Etiquette</td></tr>
          <tr><td><strong>Transition Year</strong><br/>Primary 4</td><td>Full English-Medium Transition: Mathematics, English, Integrated Science, Social Studies (SST)</td><td>Structured Tajweed, Arabic Vocabulary, Fiqh of Worship, ICT Computer Lab Introduction</td></tr>
          <tr><td><strong>Upper Primary</strong><br/>P.5 &ndash; P.7 (Candidate Wing)</td><td>Advanced Mathematics, English Composition &amp; Comprehension, Integrated Science Labs, Social Studies</td><td><strong>P.6 UMEA IPLE</strong> (Qur&rsquo;an, Fiqh, Tarikh, Arabic/Lugha) + <strong>P.7 UNEB PLE</strong> Intensive Boarding Prep</td></tr>
          <tr><td><strong>Full-Time Tahfeedh</strong><br/>Boarding Wing (Girls &lt;18, Boys &lt;15)</td><td>Structured Functional Literacy &amp; Numeracy Support</td><td>Full 30-Juz Holy Qur&rsquo;an Memorization with Tajweed + 6 Classical Mutuun Islamic Texts</td></tr>
        </tbody>
      </table>

      <h2>2. Co-Curricular &amp; 2027 CAPE Enrichment</h2>
      <ul>
        <li><strong>ICT &amp; Computer Lab:</strong> Weekly supervised keyboarding, digital literacy, research skills, and safe computing etiquette.</li>
        <li><strong>Bilingual Library:</strong> English storybooks, NCDC revision texts, and illustrated Arabic/Islamic heritage readers.</li>
        <li><strong>CAPE &amp; Four Houses:</strong> Coached Swimming, Football, Netball, Track Athletics, Fire-Safety Drills, Debate, and Annual Careers Day.</li>
      </ul>
      <div class="box"><strong>Academic Monitoring:</strong> Weekly topical assessments, termly report cards, and face-to-face Parent-Teacher book reviews during Visitation Day (Saturday, 27 March 2027) ensure zero learning gaps go unnoticed.</div>
    `)
  },
  {
    file: 'Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf',
    html: wrapDoc('2027 Candidate Examination Roadmap', `
      <h2>1. Dual National Candidate Pathway (P.6 IPLE &amp; P.7 UNEB PLE)</h2>
      <p>Primary 6 and Primary 7 are structured strictly as <strong>Boarding Candidate Classes</strong> at Nsaggu Campus so every scholar benefits from early-morning revision, supervised evening prep (7:30 PM &ndash; 9:30 PM), balanced halal nutrition, and targeted small-group coaching without daily commuting fatigue.</p>
      <table>
        <thead><tr><th>Examination</th><th>Candidate Class</th><th>Examining Body &amp; Subjects</th><th>Published 2027 Exam Fee</th></tr></thead>
        <tbody>
          <tr><td><strong>IPLE</strong> (Islamic Primary Leaving Exam)</td><td>Primary 6</td><td>UMEA &mdash; Holy Qur&rsquo;an, Fiqh, Tarikh (Islamic History), Arabic Language (Lugha)</td><td>UGX 100,000 + UGX 25,000</td></tr>
          <tr><td><strong>PLE</strong> (Primary Leaving Exam)</td><td>Primary 7</td><td>UNEB &mdash; Mathematics, English Language, Integrated Science, Social Studies (SST)</td><td>UGX 150,000 (incl. Mock Series)</td></tr>
        </tbody>
      </table>

      <h2>2. Official UNEB PLE Grading Scale &amp; Division Aggregates</h2>
      <table>
        <thead><tr><th>Grade</th><th>Score Band</th><th>Points</th><th>Division Outcome (4 Core Subjects = Agg 4 &ndash; 36)</th></tr></thead>
        <tbody>
          <tr><td><strong>D1 &ndash; D2</strong> (Distinction)</td><td>80&ndash;100% / 70&ndash;79%</td><td>1 &ndash; 2</td><td><strong>Division 1 (Aggregates 4 &ndash; 12):</strong> Jiddah Primary Target Band for Top National Secondary Schools</td></tr>
          <tr><td><strong>C3 &ndash; C6</strong> (Credit)</td><td>50&ndash;69%</td><td>3 &ndash; 6</td><td><strong>Division 2 (Aggregates 13 &ndash; 23):</strong> Strong Secondary Admission Standard</td></tr>
          <tr><td><strong>P7 &ndash; P8</strong> (Pass)</td><td>40&ndash;49%</td><td>7 &ndash; 8</td><td><strong>Division 3 (Aggregates 24 &ndash; 29):</strong> Targeted for Immediate Scholars Support Remediation</td></tr>
          <tr><td><strong>F9</strong> (Fail)</td><td>0&ndash;39%</td><td>9</td><td><strong>Division 4 / U (Aggregates 30 &ndash; 36):</strong> Prevented through weekly diagnostic clinics</td></tr>
        </tbody>
      </table>
      <div class="box"><strong>Jiddah Scholars Support Desk:</strong> Any candidate scoring below Credit in Mathematics, Science, English, or Arabic receives structured small-group teacher remediation twice weekly alongside regular parent consultations.</div>
    `)
  },
  {
    file: 'Jiddah_Holiday_Quran_and_Skills_Camp_Brochure_2027.pdf',
    html: wrapDoc('2027 Holiday Camps & Careers Day', `
      <h2>1. Productive, Faith-Filled Term-Break Holiday Programmes</h2>
      <p>During Ugandan school holidays (May, August, and December breaks), Jiddah Islamic Schools opens Nsaggu Campus to both enrolled learners and visiting wakiso/Kampala pupils for structured Qur&rsquo;an recitation, academic clinics, swimming, and practical life skills.</p>
      <table>
        <thead><tr><th>Holiday Programme</th><th>Target Ages / Classes</th><th>Core Focus</th><th>Daily Schedule</th></tr></thead>
        <tbody>
          <tr><td><strong>Holiday Qur&rsquo;an &amp; Tajweed Intensive</strong></td><td>Ages 5 &ndash; 16 (Day &amp; Residential)</td><td>Yasarnah fluency, Surah memorization, Tajweed rules, daily Salah &amp; Prophetic stories</td><td>8:30 AM &ndash; 4:00 PM (Mon&ndash;Fri)</td></tr>
          <tr><td><strong>Upper Primary PLE &amp; IPLE Holiday Clinic</strong></td><td>Primary 5, Primary 6 &amp; Primary 7</td><td>Targeted Mathematics, Science, English composition &amp; IPLE past-paper mastery</td><td>8:00 AM &ndash; 4:30 PM (Mon&ndash;Sat)</td></tr>
          <tr><td><strong>CAPE Sports, Swimming &amp; ICT Camp</strong></td><td>Ages 6 &ndash; 14 (All Schools Welcome)</td><td>Coached swimming, Four Houses football/netball, beginner typing/ICT &amp; fire-safety drills</td><td>9:00 AM &ndash; 3:30 PM (Mon&ndash;Fri)</td></tr>
        </tbody>
      </table>

      <h2>2. Signature Annual Visitation &amp; Careers Mentorship Day</h2>
      <p><strong>Term 1 2027 Date:</strong> Saturday, 27 March 2027 at Nsaggu Main Campus. Muslim doctors, engineers, educators, pilots, scholars, and parent entrepreneurs engage learners directly to inspire ambitious, halal career visions early in life.</p>
      <div class="box"><strong>Register Your Child:</strong> Reserve a Term-Break Camp slot via our Admissions Desk on <strong>+256 705 399 893</strong> / <strong>+256 745 527 821</strong> or online at <em>jiddahislamicschools.ac.ug/contact-us</em>.</div>
    `)
  }
];

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
for (const d of docs) {
  await page.setContent(d.html, { waitUntil: 'load' });
  const target = path.join(outDir, d.file);
  await page.pdf({ path: target, format: 'A4', printBackground: true });
  console.log(`Generated ${d.file} (${Math.round(fs.statSync(target).size / 1024)} KB)`);
}
await browser.close();
