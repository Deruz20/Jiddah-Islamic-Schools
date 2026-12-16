import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const acadQuickLinks = [
  ['/academics', 'Academic Programmes'],
  ['/nursery-ecd', 'Nursery &amp; ECD'],
  ['/lower-primary', 'Lower Primary'],
  ['/upper-primary', 'Upper Primary'],
  ['/islamic-studies', 'Theology &amp; Arabic'],
  ['/ict-and-library', 'ICT &amp; Library'],
  ['/ple-and-iple', 'PLE &amp; IPLE'],
  ['/academic-results', 'Honors &amp; Results'],
  ['/holidays-and-careers-day', 'Holiday Camps'],
];

const quickMenu = (links = acadQuickLinks) => `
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

// Studio-Grade Dual-Weight Duotone SVG Illustrations (94x94)
const svg = (inner, size = 90) =>
  `<svg class="jbStudioIllus" viewBox="0 0 96 96" width="${size}" height="${size}" fill="none" stroke="#D98E14" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const acadIcons = {
  blocks: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <rect x="20" y="50" width="24" height="24" rx="4" fill="#F2B830" fill-opacity="0.18"/>
    <rect x="52" y="50" width="24" height="24" rx="4" fill="#F2B830" fill-opacity="0.12"/>
    <rect x="36" y="22" width="24" height="24" rx="4" fill="#ffffff"/>
    <path d="M44 39l4-10 4 10M45.5 36h5" stroke-width="1.6"/>
    <circle cx="32" cy="62" r="5" fill="#ffffff" stroke-width="1.4"/>
    <polygon points="64,57 69,67 59,67" fill="#ffffff" stroke-width="1.4"/>
  `),
  phonics: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M18 32c10 0 21 2.5 30 9 9-6.5 20-9 30-9v34c-10 0-21 2.5-30 9-9-6.5-20-9-30-9V32z" fill="#F2B830" fill-opacity="0.13"/>
    <line x1="48" y1="41" x2="48" y2="75"/>
    <path d="M25 43h15M25 51h13M56 43h15M56 51h13" stroke-width="1.3"/>
    <path d="M48 16v8M35 20l4 5M61 20l-4 5" stroke-width="1.5"/>
  `),
  gradCap: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <polygon points="48,20 76,33 48,46 20,33" fill="#F2B830" fill-opacity="0.2"/>
    <path d="M31 39v14c0 6 7.6 10 17 10s17-4 17-10V39"/>
    <line x1="76" y1="33" x2="76" y2="55"/><circle cx="76" cy="58" r="3" fill="#D98E14"/>
    <path d="M36 73h24" stroke-width="1.4"/>
  `),
  quran: svg(`
    <path d="M48 12l4 5.5 6.5-1-1 6.5 5.5 4-5.5 4 1 6.5-6.5-1-4 5.5-4-5.5-6.5 1 1-6.5-5.5-4 5.5-4-1-6.5 6.5 1z" fill="#F2B830" fill-opacity="0.16" stroke-width="1.2"/>
    <path d="M16 42c10 0 22 2.5 32 9 10-6.5 22-9 32-9v24c-10 0-22 2.5-32 9-10-6.5-22-9-32-9V42z" fill="#ffffff"/>
    <path d="M16 42c10 0 22 2.5 32 9v24c-10-6.5-22-9-32-9V42z" fill="#F2B830" fill-opacity="0.14"/>
    <line x1="48" y1="51" x2="48" y2="75"/>
    <path d="M31 73l17 10 17-10" stroke-width="2"/>
  `),
  crescentBook: svg(`
    <circle cx="48" cy="48" r="39" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <rect x="24" y="20" width="48" height="58" rx="5" fill="#F2B830" fill-opacity="0.14"/>
    <line x1="33" y1="20" x2="33" y2="78" stroke-width="1.4"/>
    <path d="M55 34a11 11 0 1 0 0 22 8.2 8.2 0 1 1 0-22z" fill="#D98E14" stroke="none"/>
    <polygon points="60,41 61.4,44.2 65,44.6 62.2,47 63,50.5 60,48.6 57,50.5 57.8,47 55,44.6 58.6,44.2" fill="#D98E14" stroke="none"/>
    <line x1="40" y1="64" x2="64" y2="64" stroke-width="1.3"/>
  `),
  arabicScroll: svg(`
    <circle cx="48" cy="48" r="39" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M24 22h42a6 6 0 0 1 6 6v42a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="#F2B830" fill-opacity="0.12"/>
    <path d="M32 36c6-4 12 4 18 0s10-4 14 0M32 48c7-3 13 3 20 0s9-3 12 0M32 60h24" stroke-width="1.6"/>
    <circle cx="62" cy="60" r="6" fill="#ffffff"/><polyline points="59,60 61.2,62.2 65,58" stroke-width="1.6"/>
  `),
  medal: svg(`
    <circle cx="48" cy="42" r="21" fill="#F2B830" fill-opacity="0.16"/>
    <circle cx="48" cy="42" r="15" fill="#ffffff" stroke-width="1.3"/>
    <polygon points="48,32 50.8,38.2 57.5,38.8 52.4,43.2 53.9,49.8 48,46.2 42.1,49.8 43.6,43.2 38.5,38.8 45.2,38.2" fill="#D98E14" stroke="none"/>
    <path d="M36 60l-6 21 18-9 18 9-6-21" fill="#F2B830" fill-opacity="0.18"/>
  `),
  microscope: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M44 22l12 4-8 24-12-4 8-24z" fill="#F2B830" fill-opacity="0.18"/>
    <path d="M52 38c10 4 14 14 10 26M26 74h44M36 62h24" stroke-width="2"/>
    <circle cx="52" cy="38" r="4" fill="#ffffff"/>
    <line x1="34" y1="54" x2="48" y2="58"/>
  `),
  computer: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <rect x="18" y="24" width="60" height="38" rx="5" fill="#F2B830" fill-opacity="0.14"/>
    <rect x="24" y="30" width="48" height="26" rx="2" fill="#ffffff" stroke-width="1.2"/>
    <line x1="36" y1="73" x2="60" y2="73" stroke-width="2.2"/><path d="M44 62l-2 11M52 62l2 11"/>
    <polyline points="38,40 34,43 38,46" stroke-width="1.6"/><polyline points="58,40 62,43 58,46" stroke-width="1.6"/><line x1="46" y1="47" x2="50" y2="39" stroke-width="1.5"/>
  `),
  swim: svg(`
    <circle cx="48" cy="36" r="19" fill="#F2B830" fill-opacity="0.15"/>
    <circle cx="48" cy="36" r="9.5" fill="#ffffff"/>
    <line x1="35" y1="23" x2="41.5" y2="29.5"/><line x1="61" y1="23" x2="54.5" y2="29.5"/>
    <line x1="35" y1="49" x2="41.5" y2="42.5"/><line x1="61" y1="49" x2="54.5" y2="42.5"/>
    <path d="M14 66c6 4.5 11.5 4.5 17 0s11.5-4.5 17 0 11.5 4.5 17 0 11.5-4.5 17 0"/>
    <path d="M18 76c6 3.5 11 3.5 16 0s11-3.5 16 0 11 3.5 16 0 11-3.5 16 0" stroke-width="1.3" stroke-opacity="0.7"/>
  `),
  ball: svg(`
    <circle cx="48" cy="48" r="28" fill="#F2B830" fill-opacity="0.15"/>
    <polygon points="48,37 56,43 53,53 43,53 40,43" fill="#ffffff"/>
    <line x1="48" y1="20" x2="48" y2="37"/><line x1="56" y1="43" x2="73" y2="38"/><line x1="40" y1="43" x2="23" y2="38"/>
    <line x1="53" y1="53" x2="64" y2="70"/><line x1="43" y1="53" x2="32" y2="70"/>
  `),
  compass: svg(`
    <circle cx="48" cy="48" r="32" fill="#F2B830" fill-opacity="0.14"/>
    <circle cx="48" cy="48" r="26" fill="#ffffff" stroke-width="1.3"/>
    <polygon points="48,26 54,48 48,70 42,48" fill="#F2B830" fill-opacity="0.25"/>
    <polygon points="48,26 53,48 48,44 43,48" fill="#D98E14" stroke="none"/>
    <circle cx="48" cy="48" r="3.5" fill="#ffffff"/>
  `),
};

const p = path.resolve('src/data/subpages.json');
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

// =========================================================================
// 1. /academics  (Academic Programmes & Interactive Department Explorer!)
// =========================================================================
const departments = [
  { cat: 'ncdc', wing: 'Nursery – P.7', title: 'English Language & Literature', desc: 'Systematic phonics from Baby Class progressing into fluent reading, structured comprehension, creative composition, debate, and UNEB PLE Paper excellence.', href: '/lower-primary' },
  { cat: 'ncdc', wing: 'Nursery – P.7', title: 'Mathematics & Problem Solving', desc: 'Concrete manipulative numeracy in Nursery and Lower Primary advancing to geometry, fractions, word-problem reasoning, and timed UNEB PLE mastery.', href: '/upper-primary' },
  { cat: 'stem', wing: 'P.4 – P.7', title: 'Integrated Science & Practical Lab', desc: 'Hands-on botanical, human-health, and environmental experiments using real school microscopes and guided observation journals.', href: '/ict-and-library' },
  { cat: 'ncdc', wing: 'P.4 – P.7', title: 'Social Studies, Civics & Geography', desc: 'Ugandan heritage, East African geography, responsible citizenship, map reading, and ethical community leadership grounded in Islamic stewardship.', href: '/upper-primary' },
  { cat: 'theology', wing: 'Nursery – P.7', title: 'Qur’an Recitation & Yasarnah', desc: 'Every primary scholar progresses daily from foundational Yasarnah letter recognition to fluent Tajweed recitation and core Surah memorization.', href: '/islamic-studies' },
  { cat: 'theology', wing: 'P.1 – P.6 IPLE', title: 'Arabic & Islamic Theology (IPLE)', desc: 'Comprehensive Aqeedah (Creed), Fiqh (Worship), Tarikh (Islamic History), and Arabic Language (Lugha) culminating in Primary 6 UMEA IPLE sitting.', href: '/ple-and-iple' },
  { cat: 'stem', wing: 'P.1 – P.7', title: 'ICT, Computing & Bilingual Library', desc: 'Supervised desktop lab keyboarding, digital literacy, safe research habits, and quiet bilingual English/Arabic library reading hours.', href: '/ict-and-library' },
  { cat: 'ecd', wing: 'Nursery – P.7', title: 'Creative Arts, CAPE & Life Skills', desc: 'Drawing, handwriting, Four Houses athletics, coached swimming, practical fire-safety workshops, and Annual Careers Mentorship Day.', href: '/holidays-and-careers-day' },
];

data['academics'] = {
  mode: 'rich-html',
  title: 'Academic Programmes & Departments | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/academics/science-lab.webp', 'Academic Programmes', 'Uniting Uganda’s NCDC national curriculum with structured Islamic Theology and Arabic — preparing confident scholars for P.6 UMEA IPLE, P.7 UNEB PLE, and life beyond.'),

    // Editorial Intro Split ("The Jiddah Academic Difference" — Exact Academics-departments layout!)
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectBlock" style="margin-bottom:0;">
          <div class="jbAspectImg"><img src="/images/academics/science-lab.webp" alt="Jiddah Upper Primary scholars examining plant specimens with a microscope alongside their teacher" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('The Jiddah Academic Difference')}</h5>
            <p>From Early Childhood Nursery through Primary 7, Jiddah Islamic Schools delivers an intentional, high-accountability Ugandan NCDC education fused naturally with daily Qur’an, Arabic, and Islamic character formation.</p>
            <p style="margin-top:12px !important;">Families never have to choose between strong secular exam results and authentic Islamic grounding — our scholars earn distinction in <strong>both</strong> Primary 6 UMEA IPLE and Primary 7 UNEB PLE.</p>
            <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/docs/Jiddah_2027_Curriculum_and_Subject_Prospectus.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid" style="padding:10px 22px;">2027 CURRICULUM PROSPECTUS (PDF)</a>
              <a href="/ple-and-iple" class="jbBoardPill jbBoardPill--outline" style="padding:10px 20px;">PLE &amp; IPLE ROADMAP</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // Interactive Department Explorer (Mirrors Academics-departments + Course Catalog!)
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style" data-jb-dept-explorer>
      <div class="contentAreaWrap"><div class="container">
        <div style="text-align:center;margin-bottom:28px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('Explore Our Academic Departments')}</h3>
          <p style="max-width:720px;margin:0 auto;color:#3A4640;">Filter our integrated Ugandan NCDC, Islamic Theology, STEM, and Early Childhood departments below.</p>
        </div>

        <div class="jbDirTabs" role="tablist" aria-label="Filter academic departments" style="justify-content:center;margin-bottom:32px;">
          <button type="button" class="jbDirTab active" data-dept-filter="all">All Departments (8)</button>
          <button type="button" class="jbDirTab" data-dept-filter="ncdc">Core NCDC</button>
          <button type="button" class="jbDirTab" data-dept-filter="theology">Theology &amp; Arabic</button>
          <button type="button" class="jbDirTab" data-dept-filter="stem">STEM &amp; ICT</button>
          <button type="button" class="jbDirTab" data-dept-filter="ecd">Arts &amp; CAPE</button>
        </div>

        <div class="jbDeptGrid">
          ${departments.map((d) => `
          <article class="jbDeptCard" data-dept-cat="${d.cat}">
            <span class="jbCorridorBadge">${d.wing}</span>
            <h5>${sc(d.title)}</h5>
            <p>${d.desc}</p>
            <a href="${d.href}" class="jbDeptLink">Explore Pathway <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
          </article>`).join('')}
        </div>
      </div></div>
    </div>`,

    // Matte Charcoal 4-Wing Progression Band
    `<div class="jbTouringDarkBand" style="padding:60px 0;">
      <div class="container">
        <h3 class="jbTouringDarkTitle" style="font-size:clamp(24px,2.8vw,34px) !important;margin-bottom:32px !important;">${sc('Four Structured Learning Wings at Nsaggu')}</h3>
        <div class="jbWingGrid4">
          <a href="/nursery-ecd" class="jbWingCard"><span class="jbWingStep">01</span><h6>Nursery &amp; ECD</h6><p>Baby, Middle &amp; Top Class (Ages 3–6) — joyful phonics, early numeracy &amp; gentle Du’a.</p></a>
          <a href="/lower-primary" class="jbWingCard"><span class="jbWingStep">02</span><h6>Lower Primary (P.1–P.4)</h6><p>NCDC thematic mastery (P.1–P.3) &amp; seamless English-medium transition in P.4.</p></a>
          <a href="/upper-primary" class="jbWingCard"><span class="jbWingStep">03</span><h6>Upper Primary (P.5–P.7)</h6><p>Intensive candidate wing preparing Boarding learners for P.6 IPLE &amp; P.7 UNEB PLE.</p></a>
          <a href="/tahfeedh" class="jbWingCard"><span class="jbWingStep">04</span><h6>Full-Time Tahfeedh</h6><p>Dedicated 30-Juz residential Qur’an memorization &amp; six classical Islamic Mutuun.</p></a>
        </div>
      </div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 2. /nursery-ecd  (Nursery & Early Childhood Wing — Baby, Middle & Top Class)
// =========================================================================
data['nursery-ecd'] = {
  mode: 'rich-html',
  title: 'Nursery & Early Childhood Wing (ECD) | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/academics/nursery-ecd.webp', 'Nursery & ECD Wing', 'A warm, joyful Early Childhood foundation (Ages 3–6) where young hearts fall in love with reading, numbers, gentle Du’a, and Islamic manners.'),

    `<div class="jbMissionClimax" style="padding-bottom:40px;">
      <div class="jbMissionClimaxStrip">— BABY CLASS · MIDDLE CLASS · TOP CLASS (AGES 3–6) —</div>
      <div class="container jbMissionClimaxBody">
        <p class="jbMissionClimaxQuote" style="font-size:clamp(19px,2.1vw,25px) !important;">${sc('Small nurturing groups, loving female ECD educators, and play-rooted phonics that build confident readers before Primary 1.')}</p>
      </div>
    </div>`,

    // 3-Stage ECD Track with Studio Illustrations
    `<div class="contentArea contentAreaMedium _bg-white content-style jbWhyBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Three Joyful Nursery Stages')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${acadIcons.blocks}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Baby Class (Ages 3–4)</h6>
                <p>Warm social confidence, sensory wooden blocks, pencil grip motor play, letter sounds, counting 1–20, Bismillah &amp; daily gratitude Du’as.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${acadIcons.phonics}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Middle Class (Ages 4–5)</h6>
                <p>Two- and three-letter English phonics blending, neat number formation, nature discovery, foundational Yasarnah letters, and short Surahs.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${acadIcons.gradCap}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Top Class (Ages 5–6)</h6>
                <p>Independent sentence reading, early addition and subtraction, neat handwriting, joyful Top Class Graduation, and seamless readiness for Primary 1.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectBlock" style="margin-bottom:0;">
          <div class="jbAspectImg"><img src="/images/academics/nursery-ecd.webp" alt="Smiling Jiddah Muslim nursery teacher guiding young scholars with colorful blocks" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Designed Around Early Childhood Safety & Comfort')}</h5>
            <ul class="jbGoldChevList" style="margin-bottom:14px !important;">
              <li><strong>Dedicated Female ECD Caregivers:</strong> Patient, trained nursery teachers and matrons guide toileting, handwashing, midday rest, and gentle play.</li>
              <li><strong>All-In Campus Stationery (UGX 50,000/term):</strong> Crayons, pencils, colouring charts, serviettes, and clear learning bags are coordinated neatly on campus.</li>
              <li><strong>Day or Gentle Boarding:</strong> Termly tuition is <strong>UGX 250,000 (Day)</strong> or <strong>UGX 550,000 (Boarding)</strong> with supervised van transport available across Wakiso zones.</li>
            </ul>
            <a href="/visit-jiddah" class="jbBoardPill jbBoardPill--solid" style="padding:10px 22px;">TOUR OUR NURSERY WING</a>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 3. /lower-primary  (Lower & Transition Primary — P.1 to P.4)
// =========================================================================
data['lower-primary'] = {
  mode: 'rich-html',
  title: 'Lower & Transition Primary (P.1–P.4) | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-academics.webp', 'Lower Primary (P.1–P.4)', 'Building rock-solid literacy, numeracy, Yasarnah reading, and confident English-medium mastery across Uganda’s NCDC Thematic and P.4 Transition years.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Two Distinct Developmental Phases')}</h3></div>
          <div class="col-lg-9">
            <div class="jbChoiceCards">
              <div class="jbChoiceCard">
                <span class="jbChoiceTag">Phase 1 · Primary 1 – Primary 3</span>
                <h5>NCDC Thematic Mastery</h5>
                <p>Class teachers anchor children warmly across Literacy I &amp; II, English reading, foundational Mathematics, Creative Arts, and daily Yasarnah &amp; Juz Amma recitation — ensuring every child reads fluently before Primary 4.</p>
              </div>
              <div class="jbChoiceCard jbChoiceCard--accent">
                <span class="jbChoiceTag">Phase 2 · Primary 4</span>
                <h5>The Crucial Transition Year</h5>
                <p>Primary 4 gently bridges learners into full English-medium departmental subjects — Mathematics, English, Integrated Science, and Social Studies — alongside structured ICT lab sessions and Tajweed foundations.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Lower Primary Subject Matrix')}</h3></div>
          <div class="col-lg-9">
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr><th>Learning Area</th><th>Primary 1 – Primary 3</th><th>Primary 4 (Transition)</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Literacy &amp; English</strong></td><td>Phonics, guided story reading, spelling, neat handwriting &amp; oral expression</td><td>Grammar, comprehension, guided composition, vocabulary &amp; library reading</td></tr>
                  <tr><td><strong>Mathematics</strong></td><td>Place value, four operations, Ugandan currency, time, shapes &amp; mental arithmetic</td><td>Fractions, geometry, measurement, sets &amp; structured word-problem reasoning</td></tr>
                  <tr><td><strong>Science &amp; Environment</strong></td><td>Thematic nature, personal hygiene, plants, weather &amp; healthy food habits</td><td>Full NCDC Integrated Science with practical classroom specimens &amp; diagrams</td></tr>
                  <tr><td><strong>Social Studies &amp; Civics</strong></td><td>Family, Nsaggu neighbourhood, road safety, respect &amp; Ugandan heritage</td><td>District &amp; national geography, map symbols, leadership &amp; civic responsibility</td></tr>
                  <tr><td><strong>Theology &amp; Qur’an</strong></td><td>Daily Yasarnah fluency, Wudhu &amp; Salah practice, short Surahs &amp; Prophetic Adab</td><td>Mushaf recitation with Tajweed rules, Aqeedah basics, Fiqh of worship &amp; Arabic</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Parent-Teacher Book Visibility')}</h3></div>
          <div class="col-lg-9">
            <p>Every Lower Primary scholar’s exercise books are marked daily with encouraging teacher comments, weekly topical check-ins identify any child needing reading or arithmetic reinforcement early, and parents review full portfolios face-to-face each term during Visitation Day.</p>
            <div class="jbAffordBtnRow">
              <a href="/docs/Jiddah_2027_Curriculum_and_Subject_Prospectus.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid">CURRICULUM PROSPECTUS (PDF)</a>
              <a href="/school-fees" class="jbBoardPill jbBoardPill--outline">VIEW P.1–P.4 FEES (UGX 300k / 650k)</a>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 4. /upper-primary  (Upper Primary P.5–P.7 + PASS-Inspired Scholars Support!)
// =========================================================================
data['upper-primary'] = {
  mode: 'rich-html',
  title: 'Upper Primary & Candidate Wing (P.5–P.7) | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/academics/science-lab.webp', 'Upper Primary (P.5–P.7)', 'Disciplined, compassionate academic coaching preparing Primary 5, Primary 6 (UMEA IPLE), and Primary 7 (UNEB PLE) scholars for national distinction.'),

    // Signature PASS-Inspired Wordmark + Warm Gold Support Band (Exact bfc-acad-pass.png!)
    `<div class="contentArea contentAreaSmall _bg-white content-style jbPassHeadBand">
      <div class="contentAreaWrap"><div class="container" style="text-align:center;max-width:960px;">
        <div class="jbPassLockup" aria-label="Jiddah Scholars Support System">
          <span class="jbPassRule" aria-hidden="true"></span>
          <div class="jbPassCenter">
            <span class="jbPassMain">SCHOLARS <em>Support</em></span>
            <span class="jbPassSub">TARGETED P.5–P.7 ACADEMIC &amp; CANDIDATE COACHING</span>
          </div>
          <span class="jbPassRule" aria-hidden="true"></span>
        </div>
      </div></div>
    </div>`,

    `<div class="jbFamilyGoldBand" style="padding:52px 0;">
      <div class="container jbFamilyGoldInner">
        <p style="font-size:17px !important;margin-bottom:22px !important;">Our Upper Primary Candidate Wing pairs Uganda’s NCDC specialist subject teachers with structured small-group remediation clinics in Mathematics, Integrated Science, English Composition, Social Studies, and IPLE Arabic — ensuring every learner advances with confidence and zero gaps.</p>
        <a href="/docs/Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbWhitePillBtn">DOWNLOAD 2027 CANDIDATE ROADMAP (PDF)</a>
      </div>
    </div>`,

    // 2-Column Photo Feature Split (Exact bfc-acad-pass.png 2-photo rhythm!)
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1060px;">
        <div class="jbPassTwoPhotos">
          <div class="jbPassPhotoCard">
            <img src="/images/academics/science-lab.webp" alt="Upper Primary scholars conducting botanical and microscope science practicals" width="1280" height="720" />
            <p><strong>Practical STEM &amp; Weekly Diagnostics:</strong> Every Friday, Upper Primary scholars complete timed topical assessments across Mathematics, Science, English, and SST. Teachers diagnose exact question weaknesses immediately and coach targeted remediation groups every Tuesday and Thursday afternoon.</p>
          </div>
          <div class="jbPassPhotoCard">
            <img src="/images/academics/library-reading.webp" alt="Upper Primary scholars studying together in Jiddah sunlit library" width="1280" height="720" />
            <p><strong>Calm Boarding Prep (P.6 &amp; P.7 Mandatory):</strong> Because Primary 6 (UMEA IPLE) and Primary 7 (UNEB PLE) are residential candidate classes, learners study in quiet teacher-supervised morning (5:30 AM) and evening (7:30–9:30 PM) prep sessions free from Kampala traffic fatigue.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // 3-Year Progression Breakdown
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage" style="padding-top:54px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Three-Year Candidate Progression')}</h3></div>
          <div class="col-lg-9">
            <div class="jbCorridorGrid">
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Primary 5 · Day or Boarding</span>
                <h5>${sc('Upper Primary Foundation')}</h5>
                <p>Deepens analytical Mathematics, essay writing, Integrated Science labs, and intensive Arabic/Theology preparation ahead of the P.6 IPLE candidate year.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Primary 6 · Boarding Only</span>
                <h5>${sc('UMEA IPLE Candidate Year')}</h5>
                <p>Scholars sit Uganda’s national UMEA Islamic Primary Leaving Examination (Qur’an, Fiqh, Tarikh, Arabic) while completing core P.6 NCDC secular syllabus ahead of schedule.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Primary 7 · Boarding Only</span>
                <h5>${sc('UNEB PLE Mastery Year')}</h5>
                <p>Full-year structured UNEB PLE coaching with regional mock series, examiner-style marking feedback, calm spiritual balance, and secondary school placement guidance.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 5. /islamic-studies  (Theology & Arabic Studies + Integrated vs Tahfeedh Matrix!)
// =========================================================================
data['islamic-studies'] = {
  mode: 'rich-html',
  title: 'Theology & Arabic Studies | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-faith.webp', 'Theology & Arabic Studies', 'Rooting every primary scholar in authentic Qur’anic fluency, sound Aqeedah, practical Fiqh of worship, Prophetic Seerah, and UMEA IPLE Arabic mastery.'),

    // 3 Studio-Illustrated Theology Pillars
    `<div class="contentArea contentAreaMedium _bg-white content-style jbWhyBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Three Pillars of Islamic Learning')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${acadIcons.quran}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Yasarnah &amp; Tajweed Fluency</h6>
                <p>Structured daily recitation moving smoothly from Arabic letter mastery in Nursery/P.1 to fluent Mushaf reading with proper articulation and Tajweed.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${acadIcons.crescentBook}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Aqeedah, Fiqh &amp; Prophetic Adab</h6>
                <p>Age-appropriate Islamic creed, practical Wudhu and Salah jurisprudence, stories of the Prophets, and noble character lived daily in classrooms and dormitories.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${acadIcons.arabicScroll}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Arabic &amp; P.6 UMEA IPLE</h6>
                <p>Progressive Arabic vocabulary, reading comprehension, and written expression preparing Primary 6 learners for confident distinction in national IPLE papers.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // Clear Parent Comparison Matrix: Integrated Primary Theology vs Full-Time Tahfeedh
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Integrated Theology vs. Full-Time Tahfeedh')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Both tracks share Jiddah’s campus Masjid, halal nutrition, and moral Adab — families choose the exact intensity that matches their child’s goals:</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead><tr><th>Dimension</th><th>Integrated Primary Theology (Nursery–P.7)</th><th>Full-Time Residential Tahfeedh</th></tr></thead>
                <tbody>
                  <tr><td><strong>Core Focus</strong></td><td>Balanced Ugandan NCDC secular curriculum + daily Theology, Arabic &amp; Qur’an</td><td>Intensive 30-Juz Holy Qur’an memorization with Tajweed + 6 Classical Mutuun</td></tr>
                  <tr><td><strong>National Exams</strong></td><td>Primary 6 UMEA IPLE + Primary 7 UNEB PLE</td><td>Full Hifdh certification &amp; classical Mutuun mastery</td></tr>
                  <tr><td><strong>Residency &amp; Ages</strong></td><td>Day or Boarding (Nursery–P.5); Boarding Only (P.6–P.7)</td><td><span class="jbBadgePill jbBadgePill--forest">Boarding Only</span> Girls &lt;18, Boys &lt;15</td></tr>
                  <tr><td><strong>Next Step</strong></td><td><a href="/ple-and-iple">Explore PLE &amp; IPLE Pathway</a></td><td><a href="/tahfeedh">Explore Tahfeedh Centre</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // 5 Bulletproof Subject Accordions
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage" style="padding-top:52px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Core Theology Syllabus Modules')}</h3></div>
          <div class="col-lg-9">
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>1. YASARNAH, QUR’AN RECITATION &amp; TAJWEED</h6></div>
                <div class="accordionContent _bg-white" style="display:block;"><p>Daily morning and afternoon Qur’an circles guide beginners gently through <em>Yasarnah</em> phonetics before advancing into Juz Amma, selected Surahs, and complete fluent Mushaf recitation with clear Makhaarij and Tajweed rules.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>2. AQEEDAH (AUTHENTIC ISLAMIC CREED)</h6></div>
                <div class="accordionContent _bg-white"><p>Nurtures clear love and awe of Allah (SWT), the Six Articles of Faith, the Five Pillars of Islam, and sound Tawheed free from superstition — giving children unshakable spiritual identity.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>3. FIQH (PRACTICAL WORSHIP, PURITY &amp; MANNERS)</h6></div>
                <div class="accordionContent _bg-white"><p>Hands-on mastery of Taharah (purity), Wudhu, five daily congregational Salah, fasting during Ramadhan, charity, and respectful duties toward parents, teachers, and neighbours.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>4. TARIKH &amp; SEERAH (PROPHETIC BIOGRAPHY)</h6></div>
                <div class="accordionContent _bg-white"><p>Inspiring lessons from the life of Prophet Muhammad (Peace Be Upon Him), the Rightly Guided Caliphs, and noble Muslim scholars — turning history into living role models of courage and honesty.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>5. LUGHA (FUNCTIONAL &amp; IPLE ARABIC LANGUAGE)</h6></div>
                <div class="accordionContent _bg-white"><p>Progressive Arabic vocabulary, sentence structure, reading comprehension, and composition preparing Primary 6 scholars for confident UMEA IPLE sitting.</p></div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 6. /ict-and-library  (Exact Educational Technology + BFC Media Center Architecture!)
// =========================================================================
data['ict-and-library'] = {
  mode: 'rich-html',
  title: 'ICT, Library & Science Lab | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/academics/library-reading.webp', 'ICT, Library & Science Lab', 'Equipping young Ugandan scholars with supervised digital literacy, calm bilingual reading rooms, and hands-on scientific inquiry inside a distraction-free Islamic environment.'),

    // Exact Educational Technology 2-Col Sticky-Label Architecture
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <h2 class="jbVisitMainHeading" style="margin-bottom:14px !important;">${sc('Technology & Discovery: The Jiddah Difference')}</h2>
        <p style="font-size:16px;line-height:1.72;color:#36433D;max-width:860px;margin-bottom:40px;">Today’s primary scholars need purposeful digital fluency alongside deep reading focus and hands-on scientific curiosity. At Nsaggu Campus, technology and library study serve learning — never distraction.</p>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Hands-On Computer Lab')}</h3></div>
          <div class="col-lg-9"><p>Jiddah’s dedicated desktop computer laboratory introduces Primary scholars to structured typing posture, document formatting, educational numeracy games, slide creation, and responsible digital research — building real confidence long before secondary school.</p></div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Distraction-Free Digital Safety')}</h3></div>
          <div class="col-lg-9"><p>Every ICT lesson is 100% teacher-supervised on filtered educational workstations with zero unmonitored social media or personal phones on campus — safeguarding Islamic modesty, focus, and healthy childhood attention spans.</p></div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Bilingual Library & Reading')}</h3></div>
          <div class="col-lg-9"><p>Our sunlit campus library stocks English storybooks, NCDC revision companions, atlases, encyclopedias, and illustrated Arabic/Islamic heritage readers — cultivating daily silent reading habits and strong English composition vocabulary.</p></div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Practical Science Lab Bench')}</h3></div>
          <div class="col-lg-9"><p>Upper Primary scholars move beyond rote textbook memorization through real botanical specimens, magnifying lenses, school microscopes, weather observation, and guided experiment notebooks aligned directly with UNEB Integrated Science.</p></div>
        </div>
      </div></div>
    </div>`,

    // Exact BFC Media Center 5 Stacked Gold-Header Expandable Panels!
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1040px;">
        <div style="text-align:center;margin-bottom:32px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('Jiddah Learning Commons: A Flagship Space for Scholar Success')}</h3>
          <p style="max-width:740px;margin:0 auto;color:#3A4640;">Open throughout the school day for supervised class sessions, silent afternoon reading, and candidate revision.</p>
        </div>

        <div class="jbMediaStack">
          <div class="accordion accordionTwo jbGoldRegAcc">
            <div class="accordionWrap active">
              <div class="accordionBtn jbGoldAccBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>SUPERVISED ICT &amp; DIGITAL LITERACY LAB</h6></div>
              <div class="accordionContent" style="display:block;background:#EEF3F0 !important;"><p>Lower Primary pupils master mouse control, keyboard familiarity, and educational phonics/maths tools, while Upper Primary learners build word-processing, spreadsheet basics, and safe research skills.</p></div>
            </div>
          </div>
          <div class="accordion accordionTwo jbGoldRegAcc">
            <div class="accordionWrap active">
              <div class="accordionBtn jbGoldAccBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>DISTRACTION-FREE SILENT READING ROOM</h6></div>
              <div class="accordionContent" style="display:block;background:#EEF3F0 !important;"><p>Bright, tranquil wooden study tables give scholars a calm sanctuary for independent reading, book-club summaries, and quiet revision before and after classes.</p></div>
            </div>
          </div>
          <div class="accordion accordionTwo jbGoldRegAcc">
            <div class="accordionWrap active">
              <div class="accordionBtn jbGoldAccBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>BILINGUAL ENGLISH &amp; ARABIC COLLECTION</h6></div>
              <div class="accordionContent" style="display:block;background:#EEF3F0 !important;"><p>Curated children’s fiction, Prophetic stories, NCDC Science/SST reference guides, and dictionaries updated regularly by our Library &amp; ICT Instructor.</p></div>
            </div>
          </div>
          <div class="accordion accordionTwo jbGoldRegAcc">
            <div class="accordionWrap active">
              <div class="accordionBtn jbGoldAccBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>PRACTICAL SCIENCE &amp; MICROSCOPE DISCOVERY</h6></div>
              <div class="accordionContent" style="display:block;background:#EEF3F0 !important;"><p>Real leaf, soil, water, and optical practicals make Upper Primary Science tangible, memorable, and deeply enjoyable.</p></div>
            </div>
          </div>
        </div>

        <div class="jbPassTwoPhotos" style="margin-top:38px;">
          <div class="jbPassPhotoCard">
            <img src="/images/home/test-1.webp" alt="Primary scholar working confidently at Jiddah ICT desktop workstation" width="1000" height="750" />
            <p><strong>ICT Lab Focus:</strong> Every learner gains practical hands-on workstation time each week under close educator supervision.</p>
          </div>
          <div class="jbPassPhotoCard">
            <img src="/images/academics/library-reading.webp" alt="Three Jiddah pupils reading illustrated books together in sunlit campus library" width="1280" height="720" />
            <p><strong>Joy of Reading:</strong> Collaborative reading tables foster vocabulary growth, curiosity, and love for lifelong learning.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 7. /ple-and-iple  (Exact Graduation-and-Grading + Embedded Candidate Roadmap PDF!)
// =========================================================================
data['ple-and-iple'] = {
  mode: 'rich-html',
  title: 'P.6 UMEA IPLE & P.7 UNEB PLE Examinations | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/assessment-desk.webp', 'P.6 IPLE & P.7 UNEB PLE', 'Dual national examination excellence — guiding Primary 6 scholars through UMEA IPLE and Primary 7 candidates to Division 1 UNEB PLE distinction.'),

    // Framed Photographic Band ("Prepared to STRIVE BEYOND." — Exact Graduation-and-Grading!)
    `<div class="contentArea contentAreaSmall _bg-gray-light content-style" style="padding:46px 0 !important;">
      <div class="container" style="max-width:1040px;">
        <div class="jbGradHeroFrame" style="background-image:url('/images/about/card-boarding.webp');">
          <div class="jbGradHeroText">
            <span class="jbGradHeroScript">Prepared to</span>
            <span class="jbGradHeroCaps">STRIVE BEYOND.</span>
          </div>
        </div>
      </div>
    </div>`,

    `<div class="jbFamilyGoldBand" style="padding:42px 0;">
      <div class="container jbFamilyGoldInner">
        <p style="font-size:17px !important;margin:0 !important;">A Jiddah Islamic education equips every scholar with both sacred knowledge and national academic readiness — opening doors to Uganda’s finest secondary schools with unshakable faith and discipline.</p>
      </div>
    </div>`,

    // 2-Col Examination Requirements + Official UNEB PLE Grading Matrix
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" style="padding-top:60px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Dual National Examination Structure')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:18px;">Jiddah candidates sit two nationally recognized Ugandan primary leaving examinations across Primary 6 and Primary 7 — giving every scholar both an accredited Islamic Theology credential and a UNEB national primary certificate:</p>
            <div class="jbTwoColList">
              <div>
                <h5 class="jbAffordSubHead" style="margin-top:0 !important;">Primary 6 — UMEA IPLE (4 Papers)</h5>
                <ul class="jbGoldChevList">
                  <li><strong>Holy Qur’an</strong> — Recitation, Memorization &amp; Tajweed</li>
                  <li><strong>Fiqh</strong> — Worship, Purity &amp; Islamic Jurisprudence</li>
                  <li><strong>Tarikh</strong> — Prophetic Biography &amp; Islamic History</li>
                  <li><strong>Lugha</strong> — Arabic Language &amp; Comprehension</li>
                  <li><em>Published 2027 Fee: UGX 100,000 + UGX 25,000</em></li>
                </ul>
              </div>
              <div>
                <h5 class="jbAffordSubHead" style="margin-top:0 !important;">Primary 7 — UNEB PLE (4 Core Papers)</h5>
                <ul class="jbGoldChevList">
                  <li><strong>Mathematics</strong> — Arithmetic, Geometry &amp; Problem Solving</li>
                  <li><strong>English Language</strong> — Grammar, Comprehension &amp; Composition</li>
                  <li><strong>Integrated Science</strong> — Biology, Health, Physics &amp; Agriculture</li>
                  <li><strong>Social Studies (SST)</strong> — Geography, History &amp; Religious Ed.</li>
                  <li><em>Published 2027 Fee: UGX 150,000 (incl. Mock Series)</em></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('UNEB PLE Grading Scale & Divisions')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Understanding Uganda’s official UNEB Primary Leaving Examination aggregate system (sum of 4 core subject grades from best <strong>Aggregate 4</strong> to <strong>36</strong>):</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr><th>UNEB Grade</th><th class="jbNumHead">Score Band</th><th class="jbNumHead">Points</th><th>Division Standard (4-Subject Total Aggregate)</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>D1 &middot; Distinction 1</strong></td><td class="jbNumCell">80% – 100%</td><td class="jbNumCell">1</td><td rowspan="2"><strong>Division 1 (Agg 4–12):</strong> <span class="jbBadgePill jbBadgePill--forest">Jiddah Target Band</span><br/>Qualifies scholars for Uganda’s top national &amp; Islamic secondary schools.</td></tr>
                  <tr><td><strong>D2 &middot; Distinction 2</strong></td><td class="jbNumCell">70% – 79%</td><td class="jbNumCell">2</td></tr>
                  <tr><td><strong>C3 – C6 &middot; Credit</strong></td><td class="jbNumCell">50% – 69%</td><td class="jbNumCell">3 – 6</td><td><strong>Division 2 (Agg 13–23):</strong> Strong secondary school entry performance.</td></tr>
                  <tr><td><strong>P7 – P8 &middot; Pass</strong></td><td class="jbNumCell">40% – 49%</td><td class="jbNumCell">7 – 8</td><td><strong>Division 3 (Agg 24–29):</strong> Flagged early for weekly Scholars Support clinics.</td></tr>
                  <tr><td><strong>F9 &middot; Fail</strong></td><td class="jbNumCell">0% – 39%</td><td class="jbNumCell">9</td><td><strong>Division 4 / U (Agg 30–36):</strong> Actively prevented through termly mock diagnostics.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Embedded Live Candidate Roadmap PDF Viewer -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('2027 Candidate Roadmap (PDF)')}</h3></div>
          <div class="col-lg-9">
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/docs/Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
                  <a href="/docs/Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download PDF</a>
                </div>
              </div>
              <iframe src="/docs/Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf#view=FitH" title="Jiddah 2027 PLE and IPLE Candidate Roadmap PDF" class="jbPdfFrame" style="height:560px;"></iframe>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 8. /academic-results  (Academic Honors, Transparent Benchmarking & Secondary Placement)
// =========================================================================
data['academic-results'] = {
  mode: 'rich-html',
  title: 'Academic Honors, Benchmarks & Secondary Placement | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'Academic Honors & Results', 'Celebrating scholarly discipline, Qur’anic distinction, transparent mock diagnostics, and confident transition to Uganda’s premier secondary schools.'),

    // 4 Scholar Distinction Awards
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div style="text-align:center;margin-bottom:36px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('Celebrating Excellence in Faith & Academics')}</h3>
          <p style="max-width:740px;margin:0 auto;color:#3A4640;">At the close of every term and during Graduation Assembly, Jiddah recognizes learners who shine across both academic rigor and prophetic character.</p>
        </div>
        <div class="jbHonorsGrid4">
          <div class="jbHonorCard">
            <div class="jbHonorIco">${acadIcons.medal}</div>
            <h5>${sc('Academic Honour Roll')}</h5>
            <p>Awarded each term to top-performing scholars achieving Distinction-level averages across core NCDC subjects.</p>
          </div>
          <div class="jbHonorCard">
            <div class="jbHonorIco">${acadIcons.quran}</div>
            <h5>${sc('Al-Qur’an Distinction')}</h5>
            <p>Celebrates exemplary Tajweed fluency, Juz milestones, and Full-Time Tahfeedh 30-Juz completion honours.</p>
          </div>
          <div class="jbHonorCard">
            <div class="jbHonorIco">${acadIcons.microscope}</div>
            <h5>${sc('STEM & Innovation Prize')}</h5>
            <p>Recognizes curiosity and precision in Mathematics, Integrated Science practicals, and ICT lab projects.</p>
          </div>
          <div class="jbHonorCard">
            <div class="jbHonorIco">${acadIcons.compass}</div>
            <h5>${sc('Adab & Servant Leadership')}</h5>
            <p>Honours prefects and peers demonstrating humility, prayer punctuality, kindness, and Four Houses sportsmanship.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // Transparent Benchmarking & Secondary School Guidance (Counseling-inspired!)
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Transparent Exam Benchmarks')}</h3></div>
          <div class="col-lg-9">
            <div class="jbSafetyBox" style="background:#ffffff;margin-bottom:18px;">
              <h5><i class="fas fa-check-circle" aria-hidden="true"></i> Verified UNEB &amp; UMEA Reporting Policy</h5>
              <p>Guided by our Core Value of <strong>Transparency</strong>, Jiddah Islamic Schools never publishes inflated or unverified exam claims online. Prospective families visiting Nsaggu Campus are warmly invited to inspect our official archived UNEB PLE and UMEA IPLE candidate registers and termly mock analytics directly with the Director of Studies.</p>
            </div>
            <p>Every candidate cohort follows a disciplined 3-term mock progression (Beginning-of-Term Diagnostic → Mid-Term Topical → End-of-Term External Mock) so parents track their child’s exact aggregate trajectory well ahead of November UNEB sittings.</p>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Secondary School Counseling & Placement')}</h3></div>
          <div class="col-lg-9">
            <p>Beginning in Primary 6 and intensifying throughout Primary 7, our Headteacher and Director of Studies meet individually with candidate families to guide UNEB secondary-school choice selection — aligning each scholar’s strengths, boarding readiness, and Islamic aspirations with respected Ugandan secondary institutions.</p>
            <div class="jbAffordBtnRow">
              <a href="/ple-and-iple" class="jbBoardPill jbBoardPill--solid">VIEW PLE &amp; IPLE ROADMAP</a>
              <a href="/visit-jiddah" class="jbBoardPill jbBoardPill--outline">MEET OUR DIRECTOR OF STUDIES</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

// =========================================================================
// 9. /holidays-and-careers-day  (Exact 2026 Camps Architecture + Careers Day!)
// =========================================================================
const campCard = (iconSvg, title, sub, dates, hours, fee, desc) => `
<article class="jbCampCard">
  <div class="jbCampIcon">${iconSvg}</div>
  <h4>${sc(title)}</h4>
  ${sub ? `<p class="jbCampSub">${sub}</p>` : ''}
  <div class="jbCampMeta">
    <span><i class="far fa-calendar-alt" aria-hidden="true"></i> ${dates}</span>
    <span><i class="far fa-clock" aria-hidden="true"></i> ${hours}</span>
    <span><i class="fas fa-tag" aria-hidden="true"></i> ${fee}</span>
  </div>
  <p class="jbCampDesc">${desc}</p>
  <a href="/contact-us" class="jbBoardPill jbBoardPill--solid" style="padding:9px 24px;">REGISTER INTEREST</a>
</article>`;

data['holidays-and-careers-day'] = {
  mode: 'rich-html',
  title: 'Holiday Camps & Annual Careers Day | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-cape.webp', 'Holiday Camps & Careers Day', 'Purposeful term-break Qur’an intensives, academic clinics, swimming & ICT camps — plus our signature Annual Visitation & Careers Mentorship Day.'),

    // Academic & Faith Holiday Camps (Exact bfc-acad-camps.png 2-Col Icon Card Grid — Zero Broken PNGs!)
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1100px;">
        <h2 class="jbVisitMainHeading" style="margin-bottom:32px !important;">${sc('Academic & Faith Holiday Camps')}</h2>
        <div class="jbCampGrid">
          ${campCard(
            acadIcons.quran,
            'Holiday Qur’an & Tajweed Intensive',
            'Ages 5–16 · Day or Residential',
            'May, Aug & Dec Breaks',
            '8:30 AM – 4:00 PM',
            'Confirm at Office',
            'Focused holiday Hifdh revision, Yasarnah fluency for beginners, Tajweed polishing, five daily prayers in congregation, and inspiring Prophetic storytelling at Nsaggu Campus.'
          )}
          ${campCard(
            acadIcons.gradCap,
            'PLE & IPLE Candidate Holiday Clinic',
            'Entering P.5, P.6 & P.7',
            'Term 1 & Term 2 Breaks',
            '8:00 AM – 4:30 PM',
            'Confirm at Office',
            'Structured small-group coaching in Mathematics, Integrated Science, English Composition, Social Studies, and UMEA IPLE Arabic past papers led by specialist Jiddah educators.'
          )}
          ${campCard(
            acadIcons.phonics,
            'Reading, Phonics & Yasarnah Boost',
            'Nursery Top Class – Primary 4',
            'May & Dec Breaks',
            '9:00 AM – 3:00 PM',
            'Confirm at Office',
            'Warm confidence-building clinic helping young learners sharpen English reading comprehension, neat handwriting, mental arithmetic, and foundational Arabic letter recognition.'
          )}
          ${campCard(
            acadIcons.computer,
            'ICT Literacy & Creative Discovery Camp',
            'Primary 2 – Primary 7',
            'August & Dec Breaks',
            '9:00 AM – 3:30 PM',
            'Confirm at Office',
            'Hands-on keyboarding, guided educational computing, beginner slide storytelling, science discovery experiments, and creative arts inside our supervised Nsaggu labs.'
          )}
        </div>

        <h2 class="jbVisitMainHeading" style="margin:58px 0 32px !important;">${sc('Athletic & Life-Skills Camps')}</h2>
        <div class="jbCampGrid">
          ${campCard(
            acadIcons.swim,
            'CAPE Swimming & Water Confidence',
            'Ages 6–14 · Coached Groups',
            'Scheduled Holiday Weeks',
            '9:30 AM – 2:30 PM',
            'Confirm at Office',
            'Age-grouped, safety-first swimming instruction covering water confidence, breathing, freestyle strokes, and pool discipline under certified coaches and female matron supervision.'
          )}
          ${campCard(
            acadIcons.ball,
            'Four Houses Football, Netball & Fire-Safety',
            'All Primary Ages Welcome',
            'May, Aug & Dec Breaks',
            '9:00 AM – 3:30 PM',
            'Confirm at Office',
            'Energetic outdoor teamwork across football, netball, relay athletics, and practical 2027 Fire-Safety & First-Aid awareness workshops on our lush green Nsaggu pitch.'
          )}
        </div>
      </div></div>
    </div>`,

    // Signature Annual Visitation & Careers Mentorship Day Matte Charcoal Spotlight
    `<div class="jbTouringDarkBand" style="padding:62px 0;">
      <div class="container" style="max-width:1040px;">
        <h2 class="jbTouringDarkTitle" style="margin-bottom:26px !important;">${sc('Annual Visitation & Careers Day — 27 March 2027')}</h2>
        <div class="jbTouringDarkGrid">
          <div>
            <h4>${sc('Inspiring Halal Ambition Early')}</h4>
            <p>Each year, Muslim doctors, civil engineers, Islamic scholars, teachers, pilots, and entrepreneurs from our parent and alumni community visit Nsaggu Campus to speak face-to-face with scholars — showing children that deep Taqwa and professional excellence walk hand in hand.</p>
          </div>
          <div>
            <h4>${sc('Parent Book Review & Community Joy')}</h4>
            <p>Alongside career mentorship booths, families review termly exercise books with teachers, celebrate learner presentations, and share warm hospitality on campus (following our Zero-Outside-Snacks child health policy).</p>
            <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:12px;">
              <a href="/docs/Jiddah_Holiday_Quran_and_Skills_Camp_Brochure_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbWhitePillBtn">HOLIDAY CAMP BROCHURE (PDF)</a>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    quickMenu(acadQuickLinks),
  ],
};

fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Rebuilt ALL 9 Academics pillar pages cleanly in src/data/subpages.json!');
