import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const admQuickLinks = [
  ['/admissions', 'Why Choose Jiddah'],
  ['/visit-jiddah', 'Visit Campus'],
  ['/school-fees', '2027 Fees'],
  ['/requirements-and-buy-out', 'Requirements &amp; Buy-Out'],
  ['/orphans-bursary', 'Orphans Bursary'],
  ['/diaspora-and-transfers', 'Diaspora &amp; Transfers'],
  ['/transport-zones', 'Transport Zones'],
  ['/admissions-faq', 'Assessment &amp; Documents'],
];

const quickMenu = (links = admQuickLinks) => `
<div class="contentArea contentAreaSmall _bg-white content-style jbQuickMenuBand">
  <div class="contentAreaWrap">
    <div class="container">
      <h2 class="jbNextHeading" style="text-align: center;">${sc('Where will you explore next?')}</h2>
      <div class="quickMenuHolder jbQuickMenuBar">
        <h5>Quick Menu</h5>
        <div class="qmHolder">
          <div class="mwPageBlock Menu"><div class="blockContents">
            <ul>
              ${links.map(([href, label]) => `<li class="no-children"><a href="${href}"><span class="Title">${label}</span></a></li>`).join('\n              ')}
            </ul>
          </div></div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const banner = (bg, title, desc = '') => `<div class="mwPageBlock File"><div class="blockContents">
  <div class="pageBanner pageBannerSimple jbAboutSubBanner" style="background: url('${bg}') center 32% no-repeat; background-size: cover !important;">
    <div class="pageBannerWrap">
      <div class="pageBannerContent">
        <div class="container">
          <div class="pageBannerInner">
            <h1 class="pageBannerTitle">${sc(title)}</h1>
            ${desc ? `<p>${desc}</p>` : ''}
          </div>
        </div>
      </div>
    </div>
  </div>
</div></div>`;

// Golden 76x76 Line-Art SVG Emblems (Matching Why-BFC / Mission & Values aesthetic)
const ico = (inner) => `<svg viewBox="0 0 80 80" width="76" height="76" fill="none" stroke="#E09B18" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const admIcons = {
  backpack: ico(`<rect x="20" y="26" width="40" height="40" rx="8"/><path d="M29 26v-5a11 11 0 0 1 22 0v5"/><rect x="28" y="42" width="24" height="14" rx="3"/><line x1="20" y1="36" x2="60" y2="36"/><line x1="40" y1="42" x2="40" y2="48"/>`),
  campus: ico(`<path d="M12 64h56"/><path d="M18 64V36l22-14 22 14v28"/><path d="M33 64V48a7 7 0 0 1 14 0v16"/><path d="M40 12v10"/><circle cx="40" cy="33" r="4"/><line x1="24" y1="44" x2="28" y2="44"/><line x1="52" y1="44" x2="56" y2="44"/>`),
  seedling: ico(`<path d="M16 54c8-2 15 2 22 8h18c4 0 8-3 8-7s-4-6-9-5l-9 2"/><path d="M40 50V26"/><path d="M40 36c-11 0-18-7-18-17 10 0 17 6 18 14"/><path d="M40 32c11 0 18-7 18-17-10 0-17 6-18 14"/>`),
  masjid: ico(`<path d="M14 66h52"/><path d="M20 66V44h40v22"/><path d="M26 44c0-11 7-19 14-24 7 5 14 13 14 24"/><path d="M40 12v8"/><path d="M34 66V53a6 6 0 0 1 12 0v13"/><path d="M14 66V34l4-6 4 6v32"/><path d="M58 66V34l4-6 4 6v32"/>`),
  quran: ico(`<path d="M16 24c8 0 18 2 24 8 6-6 16-8 24-8v34c-8 0-18 2-24 8-6-6-16-8-24-8V24z"/><line x1="40" y1="32" x2="40" y2="66"/><path d="M34 15a7 7 0 1 0 9 7 5.5 5.5 0 1 1-9-7z" fill="#E09B18" stroke="none"/>`),
  heart: ico(`<circle cx="40" cy="40" r="24" stroke-dasharray="3 5"/><path d="M40 53s-14-8.5-14-18a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 9.5-14 18-14 18z"/>`),
  grad: ico(`<polygon points="40,18 66,29 40,40 14,29"/><path d="M24 34v14c0 5 7.2 9 16 9s16-4 16-9V34"/><line x1="66" y1="29" x2="66" y2="48"/><circle cx="66" cy="51" r="3"/>`),
  exam: ico(`<rect x="20" y="14" width="40" height="52" rx="4"/><line x1="28" y1="26" x2="52" y2="26"/><line x1="28" y1="36" x2="52" y2="36"/><line x1="28" y1="46" x2="42" y2="46"/><circle cx="50" cy="52" r="8"/><polyline points="46.5,52 49,54.5 54,49.5"/>`),
  lab: ico(`<rect x="14" y="18" width="52" height="36" rx="4"/><line x1="30" y1="62" x2="50" y2="62"/><line x1="40" y1="54" x2="40" y2="62"/><polyline points="28,36 35,42 52,28"/>`),
  trophy: ico(`<path d="M26 18h28v16a14 14 0 0 1-28 0V18z"/><path d="M26 22H16v8a10 10 0 0 0 10 10"/><path d="M54 22h10v8a10 10 0 0 1-10 10"/><line x1="40" y1="48" x2="40" y2="60"/><rect x="28" y="60" width="24" height="6" rx="2"/>`),
  swim: ico(`<circle cx="32" cy="24" r="6"/><path d="M22 40l12-8 14 6 10-8"/><path d="M12 52c5 4 9 4 14 0s9-4 14 0 9 4 14 0 9-4 14 0"/><path d="M12 62c5 4 9 4 14 0s9-4 14 0 9 4 14 0 9-4 14 0"/>`),
  career: ico(`<rect x="14" y="26" width="52" height="36" rx="5"/><path d="M30 26v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6"/><line x1="14" y1="42" x2="66" y2="42"/><rect x="35" y="38" width="10" height="8" rx="1.5"/>`),
  matron: ico(`<circle cx="40" cy="24" r="9"/><path d="M22 62v-6c0-9 8-15 18-15s18 6 18 15v6"/><polyline points="34,52 38,56 47,47"/>`),
  van: ico(`<rect x="12" y="26" width="56" height="28" rx="5"/><path d="M46 26v28"/><line x1="12" y1="40" x2="68" y2="40"/><circle cx="25" cy="56" r="5.5"/><circle cx="55" cy="56" r="5.5"/>`),
  clock: ico(`<circle cx="40" cy="40" r="24"/><polyline points="40,26 40,40 50,46"/>`),
};

const whyTrackRow = (heading, bgClass, items) => `
<div class="contentArea contentAreaMedium ${bgClass} content-style jbWhyBand">
  <div class="contentAreaWrap"><div class="container">
    <div class="row">
      <div class="col-lg-3"><h3 class="jbSideTitle">${sc(heading)}</h3></div>
      <div class="col-lg-9">
        <div class="jbWhyTrackGrid">
          ${items.map(([iconSvg, title, copy]) => `
          <div class="jbWhyTrackItem">
            <div class="jbWhyTrackIcon">${iconSvg}</div>
            <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
            <h6>${title}</h6>
            <p>${copy}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div></div>
</div>`;

const p = path.resolve('src/data/subpages.json');
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

// =========================================================================
// 1. /admissions  (Why Choose Jiddah — Mirrors Why-BFC + Future-Ventures!)
// =========================================================================
data['admissions'] = {
  mode: 'rich-html',
  title: 'Why Choose Jiddah — Admissions Overview',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/tour-family.webp', 'Why Choose Jiddah', 'Discover how Jiddah Islamic Schools unites Ugandan NCDC primary excellence, serene daily Salah, and 30-Juz Tahfeedh mastery inside one caring family campus in Nsaggu.'),

    // Intro Bar with Downward Golden Chevron + Apply CTA (Mirrors Why-BFC!)
    `<div class="contentArea contentAreaSmall _bg-white content-style jbWhyIntro">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Jiddah is so much more than a primary school')}</h3></div>
          <div class="col-lg-9">
            <p style="font-size:16.5px;line-height:1.72;color:#2E3A34;">Jiddah Islamic Nursery &amp; Primary School provides your child with an authentic Islamic upbringing in a joyful, disciplined campus that emphasizes academic excellence while developing the whole child in faith, mind, body, and character. Jiddah is <a href="/faith">Unmistakably Islamic</a> and <a href="/academics">Academically Excellent</a>, while offering rich opportunities to thrive <a href="/cape-and-sports">outside of the classroom</a>.</p>
            <div class="jbWhyIntroBar">
              <a href="#jiddah-basics" class="jbScrollCue">
                <span>Scroll down to learn about <strong>The Jiddah Difference</strong></span>
                <svg viewBox="0 0 24 28" width="20" height="24" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4,4 12,22 20,4"/></svg>
              </a>
              <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY TO JIDDAH</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div id="jiddah-basics">` + whyTrackRow('Jiddah: The Basics', '_bg-gray-light', [
      [admIcons.backpack, 'Nursery, Primary & Tahfeedh', 'One seamless campus along Nakawuka Road serving Early Childhood Nursery, Primary 1–7 (Day &amp; Boarding), and Full-Time Residential Tahfeedh.'],
      [admIcons.campus, 'Focused Class Sizes', 'Intentional pupil-to-teacher ratios ensure our “Parent-Teachers” know every child’s strengths, learning pace, and emotional wellbeing personally.'],
      [admIcons.seedling, 'Whole-Child Growth', 'From Baby Class phonics to Primary 6 IPLE and Primary 7 UNEB PLE, learners grow into confident, God-fearing, self-reliant young citizens.'],
    ]) + `</div>`,

    whyTrackRow('Unmistakably Islamic', '_bg-white', [
      [admIcons.masjid, 'Five Daily Prayers', 'Our sunlit campus masjid sits at the heart of daily life — learners pray Subhi, Dhuhr, Asr, Maghrib, and Isha in calm congregation with daily Adhkar.'],
      [admIcons.quran, 'Qur’an & Classical Mutuun', 'Every primary pupil receives daily Yasarnah, Qur’an, Aqeedah, and Fiqh, while Full-Time Tahfeedh scholars pursue 30-Juz memorization plus 6 classical Islamic texts.'],
      [admIcons.heart, 'Adab & Ramadhan Care', 'Prophetic manners, respectful speech, voluntary Monday/Thursday Sunnah fasts, and warm campus Ramadhan Suhoor and Iftar shape lasting moral character.'],
    ]),

    whyTrackRow('Academically Excellent', '_bg-gray-light', [
      [admIcons.grad, 'Ugandan NCDC Rigor', 'Structured literacy, numeracy, Science, and Social Studies taught by dedicated Ugandan educators with regular weekly assessments and parent feedback.'],
      [admIcons.exam, 'Dual P.6 IPLE & P.7 PLE', 'Upper Primary candidates sit both Uganda’s UMEA Islamic Primary Leaving Examination (P.6) and UNEB Primary Leaving Examination (P.7) with boarding prep coaching.'],
      [admIcons.lab, 'ICT, Library & Study Skills', 'Hands-on computer lab literacy, reading circles, debate, and teacher-supervised evening prep give scholars a decisive edge for top secondary schools.'],
    ]),

    // Full-Width Student Perspective Cutout Spotlight (Exact Why-BFC Sophia Moceri Band!)
    `<div class="jbStudentSpotBand">
      <div class="container">
        <div class="jbStudentSpotGrid">
          <div class="jbStudentSpotPhoto">
            <img src="/images/admissions/student-spotlight.webp" alt="Smiling Primary 7 Jiddah scholar in burnt-orange and forest-green uniform" width="864" height="1152" />
          </div>
          <div class="jbStudentSpotQuote">
            <span class="jbSpotKicker">A Scholar Perspective</span>
            <blockquote>
              “I genuinely love Jiddah Islamic Schools. <mark>Our teachers push us to try our best and never leave anyone behind in Mathematics or Qur’an.</mark> Boarding with my classmates feels like living with sisters — we wake together for Subhi prayer, revise cleanly in evening prep, and cheer for our houses on the sports field. <mark>Joining Jiddah gave me confidence for PLE and pride in my Deen.</mark>”
            </blockquote>
            <p class="jbSpotAuthor">— Amina N., Primary 7 Candidate &middot; Class of 2026</p>
          </div>
        </div>
      </div>
    </div>`,

    // Why Integrated Day, Boarding & Tahfeedh? (Exact Why-BFC "Why Co-Ed?" Narrative Row)
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Why Day, Boarding & Tahfeedh?')}</h3></div>
          <div class="col-lg-9">
            <ul class="jbGoldChevList">
              <li><strong>Flexible Family Entry (Nursery – P.5):</strong> Wakiso and Kampala families choose either supervised Day school (with branded school van routes) or calm residential Boarding as their child grows.</li>
              <li><strong>Focused Candidate Excellence (P.6 &amp; P.7 Boarding):</strong> Primary 6 and Primary 7 are structured strictly as Boarding classes so every IPLE and UNEB PLE candidate benefits from quiet evening prep, early-morning revision, and balanced nutrition without traffic fatigue.</li>
              <li><strong>Dedicated Full-Time Residential Tahfeedh:</strong> Families seeking full 30-Juz Qur’an memorization (Girls &lt;18, Boys &lt;15) join a serene boarding wing guided by experienced Huffadh Ustadh mentors alongside foundational Arabic and Islamic texts.</li>
            </ul>
          </div>
        </div>
      </div></div>
    </div>`,

    whyTrackRow('Outside of the Classroom', '_bg-gray-light', [
      [admIcons.trophy, 'Four Houses Athletics', 'Every child belongs to Green (Jiddah), Blue, Red, or Orange House — building teamwork and joy across football, netball, and track events.'],
      [admIcons.swim, '2027 CAPE & Fire Safety', 'Coached swimming lessons, running, and practical fire-safety workshops ensure learners develop physical vitality and real-world confidence.'],
      [admIcons.career, 'Careers Day & Mentorship', 'Annual Visitation &amp; Careers Day brings Muslim doctors, engineers, scholars, and parents onto campus to inspire learners early in life.'],
    ]),

    // Future Scholars 3-Card Action Gateway (Exact Future-Ventures 3-Card Section!)
    `<div class="contentArea contentAreaLarge _bg-white content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbFutureHead">
          <div class="jbFutureBanner">
            <span class="jbFutureScript">Ready for your child’s next</span>
            <span class="jbFutureCaps">JOURNEY?</span>
          </div>
          <div class="jbFutureChevBar">
            <span class="jbChevGroup" aria-hidden="true">&rsaquo; &rsaquo;</span>
            <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">START APPLICATION</a>
            <span class="jbChevGroup" aria-hidden="true">&rsaquo; &rsaquo; &rsaquo;</span>
          </div>
          <p class="jbFutureSub"><em>Term 1 2027 placement interviews run Monday – Friday (8:00 AM – 5:00 PM) starting 11 January 2027.</em></p>
        </div>

        <div class="jbFutureCardsGrid">
          <article class="jbFutureCard">
            <div class="jbFutureCardImg"><img src="/images/admissions/tour-family.webp" alt="Family welcomed on tour at Nsaggu Campus" width="1280" height="720" /></div>
            <div class="jbFutureCardBody">
              <h5>${sc('Visit Nsaggu Campus')}</h5>
              <p>Walk our classrooms, campus Masjid, dormitories, and green grounds in person. Meet our Headteacher and section leads face-to-face.</p>
              <a href="/visit-jiddah" class="jbMiniPill"><i class="fas fa-arrow-right" aria-hidden="true"></i> PLAN A VISIT</a>
            </div>
          </article>
          <article class="jbFutureCard">
            <div class="jbFutureCardImg"><img src="/images/about/card-academics.webp" alt="Pupils studying in Jiddah primary classroom" width="1200" height="680" /></div>
            <div class="jbFutureCardBody">
              <h5>${sc('2027 Tuition & Fee Estimator')}</h5>
              <p>Review our published Day, Boarding, and Tahfeedh fee schedules, optional requirements cash buy-out, and Orphans Bursary options.</p>
              <a href="/school-fees" class="jbMiniPill"><i class="fas fa-arrow-right" aria-hidden="true"></i> EXPLORE FEES</a>
            </div>
          </article>
          <article class="jbFutureCard">
            <div class="jbFutureCardImg"><img src="/images/admissions/assessment-desk.webp" alt="Teacher guiding scholar during friendly placement assessment" width="1280" height="720" /></div>
            <div class="jbFutureCardBody">
              <h5>${sc('Assessment & Documents')}</h5>
              <p>Learn what to carry for your child’s friendly placement interview and download official 2027 circulars, fee tables, and packing checklists.</p>
              <a href="/admissions-faq" class="jbMiniPill"><i class="fas fa-arrow-right" aria-hidden="true"></i> VIEW DOCUMENTS</a>
            </div>
          </article>
        </div>

        <!-- Direct Admissions Contact Card (Exact Why-BFC Bottom Contact!) -->
        <div class="jbAdmOfficerCard">
          <div class="jbAdmOfficerAvatar">
            <img src="/images/about/ethos-portrait.webp" alt="Ustadh Luqman Swaleh Ngobi — Headteacher & Principal" width="220" height="220" />
          </div>
          <div class="jbAdmOfficerInfo">
            <h4>${sc('Ustadh Luqman Swaleh Ngobi')}</h4>
            <p class="jbAdmOfficerTitle">Headteacher &amp; Admissions Leadership</p>
            <p><a href="tel:+256705399893">+256 705 399 893</a> &nbsp;&middot;&nbsp; <a href="tel:+256745527821">+256 745 527 821</a></p>
            <p><a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a></p>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 2. /school-fees  (Affording Jiddah — Exact Affording-BFC + Live UGX Estimator!)
// =========================================================================
data['school-fees'] = {
  mode: 'rich-html',
  title: 'Tuition & 2027 Fee Structure — Affording Jiddah',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-academics.webp', 'Affording Jiddah', 'The value of a Jiddah Islamic education is clear and transparent. Every termly fee, uniform, exam charge, and optional buy-out is published upfront so families budget with confidence.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <!-- Row 1: Investing in Your Child's Future -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Investing in Your Child’s Future')}</h3></div>
          <div class="col-lg-9">
            <p>We deeply appreciate every family considering Jiddah Islamic Nursery &amp; Primary School for their child. Guided by our Core Value of <strong>Transparency</strong>, our Board of Governors keeps termly fees accessible while maintaining high Ugandan NCDC academic standards, clean halal campus meals, five daily prayers, and dedicated boarding care.</p>
            <p>Families experiencing bereavement or temporary hardship are warmly encouraged to speak confidentially with our Headteacher regarding our <strong>Orphans Bursary</strong> and structured termly payment plans — never let uncertainty stop you from visiting Nsaggu.</p>
          </div>
        </div>

        <!-- Row 2: 2027 Tuition & Fees Complete Table + Itemised Extras -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('2027 Tuition & Fees')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;"><strong>Official Term 1 2027 Published Circular Schedule</strong> <em>(Final termly invoice confirmed at Bursar Office upon placement)</em>:</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr>
                    <th>Section / Programme</th>
                    <th>Day Scholar (Termly)</th>
                    <th>Boarding Scholar (Termly)</th>
                    <th>Programme Scope</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nursery (Baby, Middle, Top)</strong></td>
                    <td><strong>UGX 250,000</strong></td>
                    <td><strong>UGX 550,000</strong></td>
                    <td>ECD literacy, numeracy &amp; gentle Du’a; campus stationery coordinated at UGX 50,000</td>
                  </tr>
                  <tr>
                    <td><strong>Lower &amp; Transition Primary (P.1 – P.4)</strong></td>
                    <td><strong>UGX 300,000</strong></td>
                    <td><strong>UGX 650,000</strong></td>
                    <td>NCDC Thematic &amp; P.4 transition + daily Islamic Theology &amp; Yasarnah</td>
                  </tr>
                  <tr>
                    <td><strong>Upper Primary (P.5 – P.7)</strong></td>
                    <td><strong>UGX 350,000</strong> <em>(P.5 only)</em></td>
                    <td><strong>UGX 750,000</strong></td>
                    <td><strong>P.6 (IPLE) &amp; P.7 (UNEB PLE) are strictly Boarding</strong> for supervised evening prep</td>
                  </tr>
                  <tr>
                    <td><strong>Full-Time Residential Tahfeedh</strong></td>
                    <td><em>Boarding Only</em></td>
                    <td><strong>UGX 750,000</strong></td>
                    <td>Girls &lt;18, Boys &lt;15; complete 22-item New Comer entry package UGX 1,476,600</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h5 class="jbAffordSubHead">Entry, Uniform, National Exam &amp; Ramadhan Items</h5>
            <ul class="jbGoldChevList">
              <li><strong>Placement Assessment / Interview Fee:</strong> UGX 20,000 <em>(one-off; interviews start 11 January 2027)</em></li>
              <li><strong>Official Admission Form &amp; Registration File:</strong> UGX 30,000 <em>(one-off upon formal offer)</em></li>
              <li><strong>Complete School Uniform Set (New Entrants):</strong> UGX 190,000 (Day) &middot; UGX 240,000 (Boarding including weekend wear)</li>
              <li><strong>National Candidate Fees:</strong> Primary 6 UMEA IPLE (UGX 100,000 + UGX 25,000) &middot; Primary 7 UNEB PLE &amp; Mock (UGX 150,000)</li>
              <li><strong>Blessed Ramadhan Campus Contribution (Term 1 2027):</strong> UGX 50,000 <em>(warm Suhoor, campus Iftar &amp; Eid celebration)</em></li>
              <li><strong>Optional Requirements Cash Buy-Out:</strong> UGX 210,000 – UGX 568,000 by class &amp; residency (see <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>)</li>
            </ul>
          </div>
        </div>

        <!-- Row 3: Interactive Live 2027 UGX Fee Estimator -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('2027 Budget Estimator')}</h3></div>
          <div class="col-lg-9">
            <div class="jbCalcShell" data-jb-fee-calc>
              <div class="jbCalcHeader">
                <h4>Interactive Term 1 2027 UGX Budget Estimator</h4>
                <p>Select your child’s section, residency, and optional services to estimate your transparent all-in termly total.</p>
              </div>
              <div class="jbCalcBody">
                <div class="jbCalcFields">
                  <div class="jbCalcField">
                    <label for="calcLevel">Academic / Tahfeedh Section</label>
                    <select id="calcLevel" data-calc-level>
                      <option value="nursery">Nursery ECD (Baby, Middle, Top)</option>
                      <option value="lower" selected>Lower &amp; Transition Primary (P.1 – P.4)</option>
                      <option value="p5">Upper Primary — P.5</option>
                      <option value="p6">Candidate — Primary 6 (IPLE · Boarding Only)</option>
                      <option value="p7">Candidate — Primary 7 (UNEB PLE · Boarding Only)</option>
                      <option value="tahfeedh">Full-Time Residential Tahfeedh (Boarding Only)</option>
                    </select>
                  </div>
                  <div class="jbCalcField">
                    <label for="calcRes">Residency Mode</label>
                    <select id="calcRes" data-calc-res>
                      <option value="day">Day Scholar</option>
                      <option value="boarding" selected>Boarding Scholar</option>
                    </select>
                  </div>
                  <div class="jbCalcField">
                    <label for="calcVan">Day School Van Zone (Day Scholars Only)</label>
                    <select id="calcVan" data-calc-van>
                      <option value="0">Not Required / Own Transport (UGX 0)</option>
                      <option value="150000">Zone 1 · Butega / Nankonge / Nkungulutale (+UGX 150,000)</option>
                      <option value="200000">Zone 2 · Nalubudde / Kisozi (+UGX 200,000)</option>
                      <option value="300000">Zone 3 · Nakigalala / Kasenge (+UGX 300,000)</option>
                      <option value="350000">Zone 4 · Nakawuka / Kinaawa (+UGX 350,000)</option>
                    </select>
                  </div>
                  <div class="jbCalcChecks">
                    <label class="jbCalcCheck"><input type="checkbox" data-calc-new checked /> <span>New Entrant (Interview UGX 20k + Admission UGX 30k + Uniform)</span></label>
                    <label class="jbCalcCheck"><input type="checkbox" data-calc-buyout /> <span>Include Optional Requirements Cash Buy-Out (Indicative)</span></label>
                    <label class="jbCalcCheck"><input type="checkbox" data-calc-ramadhan checked /> <span>Term 1 2027 Ramadhan Campus Care (UGX 50,000)</span></label>
                  </div>
                </div>
                <div class="jbCalcSummary">
                  <span class="jbCalcBadge">Estimated Term 1 2027 Budget</span>
                  <div class="jbCalcTotal" data-calc-total>UGX 990,000</div>
                  <ul class="jbCalcLines" data-calc-lines></ul>
                  <p class="jbCalcFine"><em>Indicative estimate based on published 2027 circulars. Final student invoice is issued by the School Bursar (+256 788 057 499).</em></p>
                  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
                    <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid" style="padding:10px 20px;">PROCEED TO APPLY</a>
                    <a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline" style="padding:10px 18px;">PDF SCHEDULE</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Row 4: Payment Plans & Bursar Transparency -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Payment Plans & SchoolPay')}</h3></div>
          <div class="col-lg-9">
            <p>Jiddah Islamic Schools accepts full termly payments prior to reporting as well as structured installment plans agreed directly with the School Bursar. Parents receive an official stamped receipt or verified SchoolPay/Bank deposit confirmation for every transaction — ensuring complete accountability for both local and diaspora guardians.</p>
            <p><em>Note: Confirmed 2027 bank account numbers and SchoolPay merchant codes are issued on your official Admission Offer Letter and at the Nsaggu Bursar Office (+256 788 057 499) to protect parents against third-party fraud.</em></p>
            <div class="jbAffordBtnRow">
              <a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid">2027 FEE &amp; BUY-OUT SCHEDULE (PDF)</a>
              <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">ACCESS ADMISSIONS PORTAL</a>
            </div>
          </div>
        </div>

        <!-- Row 5: Financial Aid & Orphans Bursary -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Orphans Bursary & Aid')}</h3></div>
          <div class="col-lg-9">
            <h5 class="jbAffordSubHead">Jiddah Orphans &amp; Needy Scholars Bursary</h5>
            <p>Rooted in our Islamic duty of <em>Kafalah</em> (caring for orphans), Jiddah maintains a confidential bursary programme supporting deserving learners who have lost one or both parents. Families submit NIRA verification documents directly to the Headteacher’s Office during the admissions window (starting 11 January 2027).</p>
            <h5 class="jbAffordSubHead">Sibling &amp; Hardship Payment Support</h5>
            <p>Families enrolling three or more children simultaneously at Jiddah may meet with the Bursar Office to arrange structured multi-installment termly payment plans tailored to household cash flow.</p>
            <div class="jbAffordBtnRow">
              <a href="/orphans-bursary" class="jbBoardPill jbBoardPill--solid">ORPHANS BURSARY PROGRAM</a>
              <a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline">BURSARY GUIDE (PDF)</a>
            </div>
          </div>
        </div>

        <!-- Row 6: Accordion + Official Downloadable Fee Circulars (Exact Affording-BFC Bottom!) -->
        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Official 2027 Fee Circulars')}</h3></div>
          <div class="col-lg-9">
            <div class="accordion accordionTwo accordionGroup" style="margin-bottom:26px;">
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>EXTERNAL &amp; COMMUNITY SPONSORSHIP OPPORTUNITIES</h6></div>
                <div class="accordionContent _bg-white"><p>Well-wishers, Mosques, Zakat funds, and Ugandan diaspora sponsors may sponsor a scholar’s tuition, boarding care, or Full-Time Tahfeedh seat directly through the Bursar &amp; Governance Office with official itemized accountability receipts. Contact <strong>+256 705 399 893</strong> or visit <a href="/masjid-endowment">Masjid &amp; Waqf Endowment</a>.</p></div>
              </div>
            </div>

            <div class="jbDownloadRows">
              <div class="jbDownloadRow"><span>Jiddah 2027 Fee Structure &amp; Cash Buy-Out Schedule (PDF)</span><a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>Official Term 1 2027 Parent &amp; Fees Circular (PDF)</span><a href="/files/Jiddah_Term1_2027_Parent_Circular.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>2027 Full-Time Tahfeedh 22-Item Fee Breakdown (PDF)</span><a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>Orphans &amp; Needy Scholars Bursary Application Guide (PDF)</span><a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" download>Download File</a></div>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 3. /requirements-and-buy-out  (Interactive Track Tabs + Buy-Out Clarity)
// =========================================================================
data['requirements-and-buy-out'] = {
  mode: 'rich-html',
  title: 'Requirements & Optional Cash Buy-Out | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/assessment-desk.webp', 'Requirements & Buy-Out', 'Complete Day, Boarding, and Tahfeedh reporting checklists alongside our stress-free Optional Requirements Cash Buy-Out (UGX 210,000 – UGX 568,000).'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Physical Items vs. Cash Buy-Out')}</h3></div>
          <div class="col-lg-9">
            <p>Preparing children for a new term can take an entire weekend of shopping across Kampala and Wakiso. To give busy parents genuine convenience without sacrificing quality, Jiddah Islamic Schools offers two completely equal options on Reporting Day (<strong>30–31 January 2027</strong> for Boarders; <strong>1 February 2027</strong> for Day scholars):</p>
            <div class="jbChoiceCards">
              <div class="jbChoiceCard">
                <span class="jbChoiceTag">Option A · Bring Physical Supplies</span>
                <h5>Pack &amp; Deliver Items on Reporting Day</h5>
                <p>Bring the exact ream of paper, sugar, boarding rice (5 kg), laundry soap, toilet rolls, and brooms listed for your child’s class directly to the Store Clerk at Nsaggu.</p>
              </div>
              <div class="jbChoiceCard jbChoiceCard--accent">
                <span class="jbChoiceTag">Option B · Optional Cash Buy-Out</span>
                <h5>UGX 210,000 – UGX 568,000 All-In Package</h5>
                <p>Pay the published cash equivalence directly at the Bursar Desk (receiving an itemized receipt) and Jiddah supplies uniform, clean, school-standard items automatically on campus.</p>
              </div>
            </div>
            <div class="jbAffordBtnRow">
              <a href="/docs/Jiddah_Boarding_Requirements_Packing_List_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid">PRINTABLE 2027 PACKING LIST (PDF)</a>
              <a href="/school-fees" class="jbBoardPill jbBoardPill--outline">VIEW 2027 TUITION SCHEDULE</a>
            </div>
          </div>
        </div>

        <!-- Interactive Track Switcher: Day / Boarding / Tahfeedh -->
        <div class="row jbAffordRow" data-jb-req-tabs>
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Termly Checklists by Track')}</h3></div>
          <div class="col-lg-9">
            <div class="jbDirTabs" role="tablist" aria-label="Select requirements checklist track" style="margin-bottom:22px;">
              <button type="button" class="jbDirTab active" data-req-tab="boarding">Boarding Primary (P.1 – P.7)</button>
              <button type="button" class="jbDirTab" data-req-tab="day">Day Primary &amp; Nursery</button>
              <button type="button" class="jbDirTab" data-req-tab="tahfeedh">Full-Time Tahfeedh</button>
            </div>

            <div class="jbReqPanel active" data-req-panel="boarding">
              <div class="jbTableWrap">
                <table class="jbFeeTable">
                  <thead><tr><th>Item Category</th><th>Exact Termly Quantity</th><th>Notes</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Ream of Paper</strong></td><td>1 Ream (Dolphin / Rotatrim) or UGX 25,000</td><td>Nursery–P.3 once/year; P.4–P.7 termly</td></tr>
                    <tr><td><strong>Campus Nutrition Rice</strong></td><td>5 kg clean rice per term</td><td>Supports balanced, nutritious halal campus meals</td></tr>
                    <tr><td><strong>Sugar</strong></td><td>5 kg per term</td><td>Verified at Store Desk on reporting day</td></tr>
                    <tr><td><strong>Laundry &amp; Hygiene</strong></td><td>5 bars White Star soap + 1 medium tin Omo</td><td>Plus 10 rolls toilet tissue, 1 soft &amp; 1 hard broom</td></tr>
                    <tr><td><strong>Personal Dormitory Trunk</strong></td><td>3–4&quot; mattress, 2 bedsheets, blanket, mosquito net, lockable suitcase, basin, towel, Mushaf &amp; prayer mat</td><td>Clearly label every garment and metallic plate/cup with pupil’s name</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="jbReqPanel" data-req-panel="day">
              <div class="jbTableWrap">
                <table class="jbFeeTable">
                  <thead><tr><th>Item Category</th><th>Exact Termly Quantity</th><th>Notes</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Nursery Classroom Stationery</strong></td><td>UGX 50,000 coordinated on campus</td><td>Covers crayons, pencils, serviettes, charts &amp; clear learning bag</td></tr>
                    <tr><td><strong>Ream of Paper</strong></td><td>1 Ream (Dolphin / Rotatrim) or UGX 25,000</td><td>Nursery–P.3 once/year; P.4–P.5 termly</td></tr>
                    <tr><td><strong>Sugar</strong></td><td>3 kg per term (P.1 – P.5 Day)</td><td>Supports daily warm school porridge &amp; tea</td></tr>
                    <tr><td><strong>Hygiene &amp; Class Care</strong></td><td>6 rolls toilet tissue &middot; 1 soft &amp; 1 hard broom</td><td>Exercise books &amp; mathematical set per class circular</td></tr>
                    <tr><td><strong>Daily Backpack</strong></td><td>Labeled water bottle, Mushaf/Yasarnah, neat black shoes &amp; daily uniform</td><td>No external sweets, sodas, or packaged snacks permitted</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="jbReqPanel" data-req-panel="tahfeedh">
              <div class="jbTableWrap">
                <table class="jbFeeTable">
                  <thead><tr><th>Item Category</th><th>Exact Specification</th><th>Notes</th></tr></thead>
                  <tbody>
                    <tr><td><strong>New Comer Complete Package</strong></td><td>UGX 1,476,600 (22-item entry schedule)</td><td>Includes Term 1 tuition, Tahfeedh uniforms, Mushaf &amp; classical Mutuun texts</td></tr>
                    <tr><td><strong>Continuing Termly Tuition</strong></td><td>UGX 750,000 per term</td><td>Full residential Hifdh wing (Girls &lt;18, Boys &lt;15)</td></tr>
                    <tr><td><strong>Six Classical Mutuun Texts</strong></td><td>Kitaabu Tawheed, Arba’uuna Nawawiyyah, Umdatul Ahkaam, Buluughul Maraam, Mutuuni Al-Ilmiyyah, Usuul Thalaatha</td><td>Coordinated through the Tahfeedh Wing for uniform print editions</td></tr>
                    <tr><td><strong>Boarding Trunk &amp; Prayer Kit</strong></td><td>Standard single mattress, bedsheets, mosquito net, 2 prayer caps / modest hijabs, wooden Rehal &amp; Mushaf</td><td>See full Tahfeedh circular PDF below</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Food Safety & Uniform Standard Band -->
        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Zero-Outside-Snacks & Uniforms')}</h3></div>
          <div class="col-lg-9">
            <div class="jbSafetyBox">
              <h5><i class="fas fa-shield-alt" aria-hidden="true"></i> Strict Campus Food-Safety &amp; Nutrition Standard</h5>
              <p>To safeguard every learner from contaminated street snacks, food allergies, and dormitory inequity, <strong>no external snacks, sodas, biscuits, or unverified foods</strong> may be packed into trunks or brought during Visitation Days. Our supervised halal kitchen prepares freshly cooked, balanced meals daily — plus special Ramadhan Suhoor and Iftar platters.</p>
            </div>
            <p style="margin-top:18px;">For detailed boys’, girls’, boarding weekend wear, and Four Houses sportswear specifications, visit our <a href="/uniforms">Uniform &amp; Four Houses Guide</a> or download the printable checklist below.</p>
            <div class="jbDownloadRows">
              <div class="jbDownloadRow"><span>Jiddah 2027 Boarding &amp; Day Requirements Packing List (PDF)</span><a href="/docs/Jiddah_Boarding_Requirements_Packing_List_2027.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>2027 Full-Time Tahfeedh 22-Item Entry Schedule (PDF)</span><a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" download>Download File</a></div>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 4. /orphans-bursary  (Compassionate Aid + Transfer-Style Accordion Steps)
// =========================================================================
data['orphans-bursary'] = {
  mode: 'rich-html',
  title: 'Orphans Bursary & Financial Aid | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-faith.webp', 'Orphans Bursary & Aid', 'Upholding the Islamic duty of Kafalah — opening Jiddah’s classrooms, safe dormitories, and Qur’an halls to orphaned and vulnerable scholars with complete dignity and privacy.'),

    `<div class="jbMissionClimax" style="padding-bottom:44px;">
      <div class="jbMissionClimaxStrip">— DIGNIFIED ACCESS · CONFIDENTIAL REVIEW · ZERO STIGMA —</div>
      <div class="container jbMissionClimaxBody">
        <p class="jbMissionClimaxQuote" style="font-size:clamp(19px,2.1vw,25px) !important;">${sc('Every bursary scholar wears the exact same uniform, shares the same meals and classrooms, and enjoys complete confidentiality.')}</p>
      </div>
    </div>`,

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Bursary Support Tiers')}</h3></div>
          <div class="col-lg-9">
            <p>Jiddah Islamic Schools’ Board of Governors and school leadership dedicate annual bursary allocations and community Waqf partnerships to support bright Muslim learners who have lost one or both parents. Depending on verified family circumstances and available termly slots, awards cover:</p>
            <div class="jbCorridorGrid" style="margin-top:20px;">
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Tier 01</span>
                <h5>${sc('Partial Tuition Relief')}</h5>
                <p>Meaningful termly reductions on Day or Boarding tuition for single-orphan households demonstrating active guardian commitment.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Tier 02</span>
                <h5>${sc('Full Scholar Sponsorship')}</h5>
                <p>Comprehensive tuition, boarding care, uniform, and scholastic support for total orphans paired with school Waqf or verified community sponsors.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Tier 03</span>
                <h5>${sc('Structured Payment Plans')}</h5>
                <p>Flexible multi-installment termly schedules agreed confidentially with the Bursar Office for families navigating sudden bereavement or hardship.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Exact Transfer-Students Interactive Accordion Steps -->
        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Confidential Application Process')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:22px;">Guardians applying for Term 1 2027 Orphans Bursary consideration complete three private, respectful steps starting <strong>11 January 2027</strong>:</p>
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-minus"></i></div><h6>1. GATHER OFFICIAL NIRA &amp; GUARDIAN DOCUMENTS</h6></div>
                <div class="accordionContent _bg-white" style="display:block;">
                  <div class="jbAccSplit">
                    <ul>
                      <li><strong>NIRA Death Certificate(s):</strong> Official death certificate(s) of the deceased parent(s).</li>
                      <li><strong>Learner NIRA Birth Certificate:</strong> Confirms child’s legal identity, parentage, and age.</li>
                      <li><strong>Passport Photographs:</strong> Two recent passport photos of the learner and one of the sponsoring guardian.</li>
                      <li><strong>Academic &amp; Community Verification:</strong> Latest school report card (for Primary entrants) plus a brief LC1 Chairperson or Mosque Imam verification note.</li>
                    </ul>
                    <div><a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid">DOWNLOAD BURSARY GUIDE (PDF)</a></div>
                  </div>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>2. PRIVATE MEETING WITH THE HEADTEACHER AT NSAGGU</h6></div>
                <div class="accordionContent _bg-white"><p>Bring your sealed document folder directly to the Headteacher’s Office at Nsaggu Campus (Monday – Friday, 8:00 AM – 5:00 PM) or call <strong>+256 745 527 821</strong> to arrange a private, discreet appointment. Your child simultaneously completes our warm, encouraging placement assessment.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>3. 5-DAY CONFIDENTIAL COMMITTEE REVIEW &amp; AWARD LETTER</h6></div>
                <div class="accordionContent _bg-white"><p>The Headteacher, Bursar, and Governance Bursary Subcommittee review every dossier within 5 working days and issue a confidential written fee-adjustment letter directly to the guardian. Awards are reviewed annually alongside the scholar’s attendance, Adab, and academic progress.</p></div>
              </div>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    // Matte Charcoal Sponsor a Scholar Band
    `<div class="jbBoardAlignBand">
      <div class="container" style="max-width: 840px; text-align: center;">
        <h3 style="font-family:'ITC Leawood W03 Bold',serif;color:#F2B830;font-size:26px;margin-bottom:12px;">${sc('Sponsor an Orphan Scholar — Sadaqah Jariyah')}</h3>
        <p>Parents, alumni, mosques, and Ugandan diaspora well-wishers can transparently sponsor an orphan’s termly tuition, boarding care, or 30-Juz Tahfeedh seat with official Bursar receipts and anonymized termly progress updates.</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">
          <a href="/masjid-endowment" class="jbBoardPill jbBoardPill--solid">SPONSOR VIA WAQF &amp; ENDOWMENT</a>
          <a href="/contact-us" class="jbBoardPill jbBoardPill--outline" style="background:transparent;color:#fff !important;border-color:#F2B830;">SPEAK WITH HEADTEACHER</a>
        </div>
      </div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 5. /diaspora-and-transfers  (Exact International-students + Transfer-Students!)
// =========================================================================
data['diaspora-and-transfers'] = {
  mode: 'rich-html',
  title: 'Diaspora Families & Transfer Pupils | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-boarding.webp', 'Diaspora & Transfers', 'Welcoming Ugandan diaspora families living abroad and transferring pupils from across Uganda and East Africa into our serene, high-performing boarding and academic community.'),

    // Centered Eligibility Summary + Orange Apply Pill (Exact International-students Top Band!)
    `<div class="contentArea contentAreaSmall _bg-gray-light content-style jbBoardIntro">
      <div class="contentAreaWrap"><div class="container" style="max-width: 960px;">
        <p style="font-size:16px;color:#2A3730;margin-bottom:14px;">Jiddah Islamic Schools welcomes new boarding scholars from Ugandan diaspora families (UK, UAE, USA, Europe, Kenya, South Sudan) as well as mid-year and start-of-year transfer pupils into Nursery, Primary 1–6, and Full-Time Tahfeedh. To begin admission, families provide:</p>
        <ul class="jbGoldChevList">
          <li><strong>Online Application &amp; Previous Report Cards:</strong> Completed via our Online Admissions Portal along with the learner’s latest academic report and NIRA Birth Certificate or Passport copy.</li>
          <li><strong>Designated Local Guardian (Diaspora Families):</strong> Contact details for an authorized Uganda-based relative or guardian for emergencies and end-of-term holiday pick-up.</li>
          <li><strong>Diagnostic Placement Interview:</strong> A friendly academic &amp; Qur’an readiness evaluation (in person at Nsaggu or pre-screened online for overseas families prior to arrival).</li>
        </ul>
        <div style="text-align:center;margin-top:26px;">
          <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY TO JIDDAH ISLAMIC SCHOOLS</a>
        </div>
      </div></div>
    </div>`,

    // International-students 2-Col Info Rows + Transfer-Students Interactive Accordion Steps!
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('General Information')}</h3></div>
          <div class="col-lg-9">
            <p>Many Ugandan parents working or residing abroad choose Jiddah Islamic Schools in Nsaggu so their children grow up fluent in the Holy Qur’an, grounded in authentic Ugandan Islamic Adab and family heritage, and prepared for top national secondary schools through the Ugandan NCDC curriculum.</p>
            <p>Our serene Wakiso campus lies within comfortable reach of Entebbe International Airport via the Kajjansi–Nakawuka link road, making arrival and holiday travel calm and straightforward. For direct diaspora inquiries, contact our Admissions Desk on <a href="tel:+256745527821">+256 745 527 821</a> or <a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a>.</p>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Guardian Liaison & Holiday Care')}</h3></div>
          <div class="col-lg-9">
            <p>Every diaspora boarder is assigned a dedicated Matron (girls) or Warden (boys) alongside a direct parent-liaison officer. Parents living abroad receive termly academic and Qur’an progress updates, scheduled phone/video check-in windows, and structured holiday revision support when guardians coordinate travel around Ugandan school terms.</p>
            <p>Families abroad may also elect our <strong>Optional Requirements Cash Buy-Out</strong> so mattresses, uniforms, books, and boarding supplies are prepared cleanly at Nsaggu before the learner even lands in Uganda.</p>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Transfer Application Process')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:20px;">Pupils transferring from another Ugandan or international school into Primary 1 – Primary 6 (or Full-Time Tahfeedh) complete three clear steps:</p>
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-minus"></i></div><h6>1. COMPLETE ONLINE APPLICATION &amp; REPORT UPLOAD</h6></div>
                <div class="accordionContent _bg-white" style="display:block;">
                  <div class="jbAccSplit">
                    <ul>
                      <li><strong>Academic Records:</strong> Submit your child’s two most recent end-of-term report cards and current class level.</li>
                      <li><strong>Qur’an &amp; Islamic Background:</strong> Note whether your child is new to Arabic/Yasarnah or already reading/memorizing — our teachers provide gentle bridging support for every transfer learner.</li>
                    </ul>
                    <div><a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY TO JIDDAH</a></div>
                  </div>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>2. IN-PERSON ASSESSMENT &amp; CAMPUS TOUR AT NSAGGU</h6></div>
                <div class="accordionContent _bg-white"><p>Meet our Director of Studies and Headteacher at Nsaggu Campus (Mon–Fri, 8:00 AM – 5:00 PM) for a supportive placement evaluation in English, Mathematics, and Qur’an readiness (assessment fee: UGX 20,000).</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>3. UNEB / EMIS TRANSFER CLEARANCE &amp; REPORTING</h6></div>
                <div class="accordionContent _bg-white"><p>Present your previous school’s transfer letter and NIRA Birth Certificate copy at registration. Note: Primary 7 transfers are evaluated strictly prior to Term 1 UNEB registration deadlines so every candidate receives full PLE preparation.</p></div>
              </div>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Important Documents')}</h3></div>
          <div class="col-lg-9">
            <p>Download the official 2027 admissions, fee, and boarding checklists below to prepare smoothly from Uganda or abroad:</p>
            <div class="jbDownloadRows">
              <div class="jbDownloadRow"><span>2027 Admissions Application &amp; Document Checklist (PDF)</span><a href="/docs/Jiddah_2027_Admissions_Application_and_Checklist.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>2027 Tuition, Boarding &amp; Cash Buy-Out Schedule (PDF)</span><a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>Boarding Personal Trunk Packing List &amp; Uniform Guide (PDF)</span><a href="/docs/Jiddah_Boarding_Requirements_Packing_List_2027.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>Daily Residential Boarding Schedule 04:00 AM – 10:00 PM (PDF)</span><a href="/files/Jiddah_Daily_School_Programme_2027.pdf" download>Download File</a></div>
            </div>

            <!-- Signature Thank You Photographic Strip (Exact International-students Climax!) -->
            <div class="jbThankYouBanner" style="background-image:url('/images/about/about-banner.webp');">
              <div class="jbThankYouInner">
                <span>Thank you for your interest in</span>
                <strong>JIDDAH ISLAMIC SCHOOLS</strong>
              </div>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 6. /transport-zones  (New School Van Photo + Crisp Architectural SVG Road Map + Live Map!)
// =========================================================================
data['transport-zones'] = {
  mode: 'rich-html',
  title: 'School Transport Zones & Directions | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/school-van.webp', 'Transport & Directions', 'Supervised Day-scholar school van routes across four published Wakiso & Nakawuka Road fare zones — plus our official corridor road map and live campus pin.'),

    // Editorial Van Intro + New Documentary School Van Photo
    `<div class="contentArea contentAreaLarge _bg-white content-style jbFindUsPage">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectBlock" style="margin-bottom:54px;">
          <div class="jbAspectImg"><img src="/images/admissions/school-van.webp" alt="Jiddah Islamic Schools matron welcoming uniformed pupils aboard supervised school minibus" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Safe, Punctual School Vans to Nsaggu')}</h5>
            <p>Jiddah Islamic Schools operates dedicated school vans across four published Nakawuka Road and Wakiso District fare zones so Day scholars in Nursery through Primary 5 arrive rested for morning assembly and return safely to their authorized home stage every afternoon.</p>
            <p style="margin-top:12px !important;"><strong>Boarding Note:</strong> Primary 6, Primary 7, and Full-Time Tahfeedh are strictly Boarding programmes and do not require daily van transport.</p>
          </div>
        </div>

        <!-- 3 Golden Icon Safety Standards -->
        <div class="jbWhyTrackGrid" style="margin-bottom:56px;">
          <div class="jbWhyTrackItem">
            <div class="jbWhyTrackIcon">${admIcons.matron}</div>
            <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
            <h6>Matron-Supervised Boarding</h6>
            <p>Every van pairs an experienced, vetted driver with a dedicated female school matron who assists younger Nursery and Lower Primary learners at every stage.</p>
          </div>
          <div class="jbWhyTrackItem">
            <div class="jbWhyTrackIcon">${admIcons.van}</div>
            <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
            <h6>Verified Guardian Handover</h6>
            <p>Morning and afternoon stage manifests ensure every scholar is signed on and handed over solely to pre-authorized parents or home guardians.</p>
          </div>
          <div class="jbWhyTrackItem">
            <div class="jbWhyTrackIcon">${admIcons.clock}</div>
            <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
            <h6>Reliable Corridor Timings</h6>
            <p>Structured early-morning pick-ups and calm post-Asr drop-offs keep commutes predictable across Butega, Kisozi, Kasenge, Nakawuka, and Kinaawa.</p>
          </div>
        </div>

        <!-- Official 4-Zone Fare Table -->
        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Day-Scholar Transport Zones')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Published termly Day-scholar school van fares serving Nsaggu Campus (confirm exact pickup stage timing with our Transport Coordinator on <strong>+256 788 057 499</strong>):</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr>
                    <th>Transport Zone &amp; Stages</th>
                    <th>Termly Van Fare (UGX)</th>
                    <th>Corridor Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Zone 1 &middot; Butega / Nankonge / Nkungulutale</strong></td>
                    <td><strong>UGX 150,000</strong></td>
                    <td>Immediate Nsaggu – Nakawuka neighbourhood stages</td>
                  </tr>
                  <tr>
                    <td><strong>Zone 2 &middot; Nalubudde / Kisozi</strong></td>
                    <td><strong>UGX 200,000</strong></td>
                    <td>Mid-corridor Nakawuka Road residential stages</td>
                  </tr>
                  <tr>
                    <td><strong>Zone 3 &middot; Nakigalala / Kasenge</strong></td>
                    <td><strong>UGX 300,000</strong></td>
                    <td>Kasenge – Buddo junction &amp; Nakigalala feeders</td>
                  </tr>
                  <tr>
                    <td><strong>Zone 4 &middot; Nakawuka / Kinaawa</strong></td>
                    <td><strong>UGX 350,000</strong></td>
                    <td>Extended Nakawuka Trading Centre &amp; Kinaawa approach</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style="font-size:14px;color:#55625C;margin-top:10px;"><em>Tip: Families comparing Day + Zone 3/4 Transport versus Boarding can model both options side-by-side on our <a href="/school-fees">2027 Budget Estimator</a>.</em></p>
          </div>
        </div>
      </div></div>
    </div>`,

    // Charcoal Section Banner + Brand-New Custom Architectural Vector Road Map + Live Google Map!
    `<div class="jbCharcoalStripe"><h3>${sc('Official Road Map & Live Campus Pin')}</h3></div>`,
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbRoadmapLayout">
          <div class="jbRoadmapVectorCard">
            <img src="/images/admissions/nsaggu-roadmap.svg" alt="Architectural vector road map from Kampala, Nateete, Kinaawa, Kasenge, Nkungulutale, and Nsaggu via Munkabira to Jiddah Islamic Schools" width="920" height="520" />
            <div class="jbRoadmapFooter">
              <span><strong>Corridor Landmarks:</strong> Nateete / Kyengera &rarr; Kinaawa &rarr; Kasenge &rarr; Nkungulutale &rarr; Nsaggu &rarr; Munkabira &rarr; Jiddah Campus</span>
              <a href="/images/admissions/nsaggu-roadmap.svg" target="_blank" rel="noopener noreferrer" class="jbRoadmapLink">Open Full-Size Map</a>
            </div>
          </div>
          <div class="jbRoadmapLiveCard">
            <div class="jbRoadmapMeta">
              <h4>${sc('Nsaggu Campus — Wakiso District')}</h4>
              <p>Nsaggu, along Nakawuka Road &middot; P.O. Box 34008, Kampala (U)<br/><strong>Admissions &amp; Transport:</strong> +256 705 399 893 / +256 745 527 821 / +256 788 057 499</p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 16px;">
                <a href="https://maps.google.com/?q=Nsaggu,Nakawuka+Road,Wakiso,Uganda" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid" style="padding:9px 18px;">OPEN IN GOOGLE MAPS</a>
                <a href="/visit-jiddah" class="jbBoardPill jbBoardPill--outline" style="padding:9px 18px;">BOOK A CAMPUS TOUR</a>
              </div>
            </div>
            <iframe
              title="Interactive Google Map of Nsaggu along Nakawuka Road, Wakiso District, Uganda"
              src="https://www.google.com/maps?q=Nsaggu,Nakawuka+Road,Wakiso,Uganda&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              class="jbRoadmapIframe"
            ></iframe>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 7. /admissions-faq  (Exact HSPT + Events & Documents 9-Card Grid + FAQ Accordions!)
// =========================================================================
data['admissions-faq'] = {
  mode: 'rich-html',
  title: 'Placement Assessment, FAQ & 2027 Documents | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/assessment-desk.webp', 'Assessment, FAQ & Documents', 'Everything families need for Term 1 2027 — our warm placement assessment guide, all official downloadable circulars and checklists, and clear answers to parent questions.'),

    // Centered Intro + Register CTA (Exact HSPT Top Band!)
    `<div class="contentArea contentAreaSmall _bg-white content-style jbBrandIntro">
      <div class="contentAreaWrap"><div class="container" style="max-width: 860px; text-align: center;">
        <p style="font-size:16.5px;line-height:1.72;color:#2E3A34;margin-bottom:24px;">Jiddah Islamic Schools holds friendly, one-on-one placement assessments throughout our admissions window so every Nursery, Primary, and Tahfeedh learner is placed in the exact class where they will feel confident and supported. Submit your online inquiry ahead of arrival to speed up campus check-in.</p>
        <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">REGISTER FOR 2027 ASSESSMENT</a>
      </div></div>
    </div>`,

    // Exact HSPT 2-Col Band: About the Placement Assessment
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1080px;">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('About the Placement Assessment')}</h3></div>
          <div class="col-lg-9">
            <h5 class="jbAffordSubHead" style="margin-top:0;">2027 Assessment Dates &amp; Hours</h5>
            <ul class="jbGoldChevList">
              <li><strong>Weekday Interviews Open:</strong> Starting Monday, <strong>11 January 2027</strong> (Monday – Friday, 8:00 AM – 5:00 PM)</li>
              <li><strong>Weekend Guided Tours:</strong> Saturday &amp; Sunday campus walk-ins welcomed (8:00 AM – 5:00 PM)</li>
              <li><strong>Term 1 Reporting Deadlines:</strong> Boarders report <strong>30–31 January 2027</strong>; Day scholars report <strong>1 February 2027</strong></li>
            </ul>

            <h5 class="jbAffordSubHead">What to Carry on Assessment Day</h5>
            <ul class="jbGoldChevList">
              <li>Two sharpened pencils / pen and your child’s calm, rested morning smile</li>
              <li>Photocopy of learner’s <strong>NIRA Birth Certificate</strong> &amp; two recent passport photographs</li>
              <li>Latest academic report card (for learners entering Primary 1 – Primary 6)</li>
              <li><strong>UGX 20,000</strong> placement assessment fee payable at the Bursar Office (receipt issued immediately)</li>
            </ul>

            <h5 class="jbAffordSubHead">Supportive, Holistic Evaluation</h5>
            <p>We never use a single written paper to judge a child. For Nursery applicants, assessment is a playful readiness chat with our Early Childhood educators; for Primary entrants, teachers look kindly at English reading, foundational numeracy, prior reports, and basic Qur’an familiarity so we can tailor coaching from Week 1.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // Exact Events & Documents 9-Card 3x3 Visual Documents Grid!
    `<div class="contentArea contentAreaLarge _bg-white content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">
        <div style="text-align:center;margin-bottom:38px;">
          <h2 class="jbNextHeading" style="margin-bottom:8px !important;">${sc('Incoming Jiddah Families')}</h2>
          <h4 style="font-family:'ITC Leawood W03 Bold',serif;font-size:21px;color:#14221B;">${sc('Official 2027 Enrollment Documents & Guides')}</h4>
        </div>

        <div class="jbDocGrid9">
          <a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/about/card-academics.webp');">
            <div class="jbDocTileInner"><h5>${sc('2027 Tuition & Buy-Out Schedule')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/docs/Jiddah_2027_Admissions_Application_and_Checklist.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/admissions/assessment-desk.webp');">
            <div class="jbDocTileInner"><h5>${sc('2027 Admissions Application Pack')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/files/Jiddah_Term1_2027_Parent_Circular.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/about/about-banner.webp');">
            <div class="jbDocTileInner"><h5>${sc('Term 1 2027 Parent Circular')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/about/card-faith.webp');">
            <div class="jbDocTileInner"><h5>${sc('Full-Time Tahfeedh Circular')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/docs/Jiddah_Boarding_Requirements_Packing_List_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/about/card-boarding.webp');">
            <div class="jbDocTileInner"><h5>${sc('Boarding Packing List & Food Policy')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/files/Jiddah_Daily_School_Programme_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/home/test-1.webp');">
            <div class="jbDocTileInner"><h5>${sc('Daily Boarding Schedule (04:00–22:00)')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbDocTile" style="background-image:url('/images/admissions/tour-family.webp');">
            <div class="jbDocTileInner"><h5>${sc('Orphans Bursary Guide')}</h5><span class="jbEventExploreBtn"><i class="fas fa-file-pdf" aria-hidden="true"></i> DOWNLOAD PDF</span></div>
          </a>
          <a href="/uniforms" class="jbDocTile" style="background-image:url('/images/home/test-3.webp');">
            <div class="jbDocTileInner"><h5>${sc('Uniform & Four Houses Standards')}</h5><span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span></div>
          </a>
          <a href="/transport-zones" class="jbDocTile" style="background-image:url('/images/admissions/school-van.webp');">
            <div class="jbDocTileInner"><h5>${sc('Transport Zones & Road Map')}</h5><span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span></div>
          </a>
        </div>
      </div></div>
    </div>`,

    // Categorized Interactive Admissions FAQ Accordions
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1020px;">
        <h3 class="jbBoardSecTitle" style="margin-bottom:24px !important;">${sc('Frequently Asked Admissions Questions')}</h3>
        <div class="accordion accordionTwo accordionGroup">
          <div class="accordionWrap active">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-minus"></i></div><h6>WHAT AGES &amp; CLASSES DOES JIDDAH ADMIT?</h6></div>
            <div class="accordionContent _bg-white" style="display:block;"><p>We admit learners from <strong>Baby Class Nursery (age 3+)</strong> through Middle &amp; Top Class, Primary 1 through Primary 7 (NCDC secular + Theology), and our <strong>Full-Time Residential Tahfeedh</strong> wing (Girls under 18, Boys under 15).</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>WHY ARE PRIMARY 6 AND PRIMARY 7 BOARDING-ONLY?</h6></div>
            <div class="accordionContent _bg-white"><p>Primary 6 learners sit the national <strong>UMEA IPLE</strong> exam and Primary 7 scholars sit Uganda’s <strong>UNEB PLE</strong>. Boarding ensures every candidate enjoys supervised morning and evening prep, punctual attendance, balanced campus meals, and focused revision free from traffic exhaustion.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>DOES MY CHILD NEED PRIOR QUR’AN OR ARABIC TO JOIN PRIMARY?</h6></div>
            <div class="accordionContent _bg-white"><p>Not at all. Many learners join Jiddah from non-Islamic nurseries or secular primary schools. Our Theology teachers group beginners warmly in foundational <em>Yasarnah</em> and Arabic reading so every child catches up smoothly and proudly.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>HOW DOES THE OPTIONAL REQUIREMENTS CASH BUY-OUT WORK?</h6></div>
            <div class="accordionContent _bg-white"><p>Instead of spending hours shopping for reams of paper, sugar, boarding rice, laundry soap, toilet rolls, and brooms, parents may pay the published cash buy-out (<strong>UGX 210,000 – UGX 568,000</strong> by class and residency) directly to the School Bursar, who issues an itemized receipt and supplies the school-standard items on campus.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>WHY ARE EXTERNAL SNACKS NOT ALLOWED ON CAMPUS?</h6></div>
            <div class="accordionContent _bg-white"><p>Our strict Zero-Outside-Snacks policy protects every child’s health from food spoilage, allergies, and unfairness between boarders. All meals are freshly prepared inside Jiddah’s clean, inspected halal campus kitchen.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>CAN DAY SCHOLARS SWITCH TO BOARDING LATER (OR VICE VERSA)?</h6></div>
            <div class="accordionContent _bg-white"><p>Yes. Families in Nursery through Primary 5 may transition smoothly between Day and Boarding at the start of any school term by notifying the Main Office and Bursar ahead of reporting week.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>HOW ARE ORPHANS BURSARY APPLICATIONS HANDLED?</h6></div>
            <div class="accordionContent _bg-white"><p>With absolute discretion and respect. Guardians present official NIRA Death Certificate(s), the child’s NIRA Birth Certificate, passport photos, and previous report card privately to the Headteacher’s Office. Supported pupils receive identical care with zero public disclosure.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>WHEN CAN WE VISIT NSAGGU CAMPUS BEFORE APPLYING?</h6></div>
            <div class="accordionContent _bg-white"><p>Families are welcome Monday – Sunday (8:00 AM – 5:00 PM) for guided campus tours, with formal placement interviews running Monday – Friday starting <strong>11 January 2027</strong>. Book your preferred slot anytime on <a href="/visit-jiddah">Visit Nsaggu Campus</a>.</p></div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Rebuilt ALL 7 JSON-driven Admissions sub-pages cleanly in src/data/subpages.json!');
