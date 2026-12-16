import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const tahQuickLinks = [
  ['/tahfeedh', 'Tahfeedh Overview'],
  ['/tahfeedh-curriculum', 'Hifdh &amp; Six Mutuun'],
  ['/tahfeedh-admissions-and-fees', 'Admissions &amp; Fees'],
  ['/holidays-and-careers-day', 'Holiday Qur’an Intensive'],
  ['/salah-and-quran', 'Salah &amp; Mosque Life'],
  ['/daily-programme', 'Daily Boarding Rhythm'],
];

const quickMenu = (links = tahQuickLinks) => `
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

const banner = (bg, title, desc = '', arabicSub = '') => `<div class="mwPageBlock File"><div class="blockContents">
  <div class="pageBanner pageBannerSimple jbAboutSubBanner" style="background: url('${bg}') center 32% no-repeat; background-size: cover !important;">
    <div class="pageBannerWrap">
      <div class="pageBannerContent">
        <div class="container">
          <div class="pageBannerInner">
            <h1 class="pageBannerTitle">${sc(title)}</h1>
            ${desc ? `<p>${desc}</p>` : ''}
            ${arabicSub ? `<div class="jbArabicSchoolName jbArabic" lang="ar" dir="rtl">${arabicSub}</div>` : ''}
          </div>
        </div>
      </div>
    </div>
  </div>
</div></div>`;

// Ornamental 8-Point Khatam SVG Star (Hairline Geometric Discipline — Zero Kitsch)
const khatamSvg = (color = '#F2B830') =>
  `<svg viewBox="0 0 28 28" width="22" height="22" fill="none" stroke="${color}" stroke-width="1.35" aria-hidden="true"><rect x="6" y="6" width="16" height="16"/><rect x="6" y="6" width="16" height="16" transform="rotate(45 14 14)"/><circle cx="14" cy="14" r="2.2" fill="${color}" stroke="none"/></svg>`;

const ayahBand = ({ arabic, trans, cite, variant = 'dark' }) => `
<div class="jbAyahBand ${variant === 'parchment' ? 'jbAyahBand--parchment' : ''}">
  <div class="container jbAyahInner">
    <div class="jbAyahOrnament"><span></span>${khatamSvg(variant === 'parchment' ? '#B87209' : '#F2B830')}<span></span></div>
    <p class="jbAyahArabic jbArabic" lang="ar" dir="rtl">${arabic}</p>
    <p class="jbAyahTrans">“${trans}”</p>
    <span class="jbAyahCite">${cite}</span>
  </div>
</div>`;

const hadithCard = ({ arabic, trans, cite }) => `
<div class="jbHadithCard">
  <p class="jbHadithArabic jbArabic" lang="ar" dir="rtl">${arabic}</p>
  <p class="jbHadithTrans">“${trans}”</p>
  <p class="jbHadithCite">${cite}</p>
</div>`;

// Studio-Grade Dual-Weight Duotone SVG Illustrations for Hifdh Methodology (94x94)
const svg = (inner) =>
  `<svg class="jbStudioIllus" viewBox="0 0 96 96" width="92" height="92" fill="none" stroke="#D98E14" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const tahIcons = {
  sabaq: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M16 38c10 0 22 2.5 32 9 10-6.5 22-9 32-9v26c-10 0-22 2.5-32 9-10-6.5-22-9-32-9V38z" fill="#ffffff"/>
    <path d="M16 38c10 0 22 2.5 32 9v26c-10-6.5-22-9-32-9V38z" fill="#F2B830" fill-opacity="0.16"/>
    <line x1="48" y1="47" x2="48" y2="73"/>
    <path d="M23 47h17M23 54h15M56 47h17M56 54h15" stroke-width="1.25"/>
    <path d="M48 14v11M36 19l4 5M60 19l-4 5" stroke-width="1.6"/>
    <circle cx="48" cy="31" r="4.5" fill="#F2B830" fill-opacity="0.28"/>
  `),
  sabqi: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M68 38a22 22 0 1 0 3 16" fill="#F2B830" fill-opacity="0.12" stroke-width="2.1"/>
    <polyline points="68,26 68,39 55,39"/>
    <path d="M36 44c5 0 9 1.5 12 4.5 3-3 7-4.5 12-4.5v14c-5 0-9 1.5-12 4.5-3-3-7-4.5-12-4.5V44z" fill="#ffffff" stroke-width="1.5"/>
    <line x1="48" y1="48.5" x2="48" y2="62.5" stroke-width="1.3"/>
  `),
  murajaah: svg(`
    <rect x="20" y="20" width="56" height="56" rx="4" stroke-opacity="0.35" stroke-width="1.3"/>
    <rect x="20" y="20" width="56" height="56" rx="4" transform="rotate(45 48 48)" fill="#F2B830" fill-opacity="0.13" stroke-width="1.5"/>
    <circle cx="48" cy="48" r="20" fill="#ffffff"/>
    <path d="M48 35l3.2 6.8 7.5 1-5.5 5.2 1.4 7.4L48 51.8l-6.6 3.6 1.4-7.4-5.5-5.2 7.5-1z" fill="#F2B830" fill-opacity="0.28" stroke-width="1.5"/>
  `),
};

const p = path.resolve('src/data/subpages.json');
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

// =========================================================================
// 1. /tahfeedh  (Full-Time Residential Tahfeedh Centre — Overview)
// =========================================================================
data['tahfeedh'] = {
  mode: 'rich-html',
  title: 'Full-Time Residential Tahfeedh Centre | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner(
      '/images/about/card-faith.webp',
      'Full-Time Tahfeedh Centre',
      'A serene residential sanctuary at Nsaggu Campus where young Huffadh commit the entire 30 Juz of the Holy Qur’an to memory with Tajweed alongside six revered classical Islamic texts.',
      'مدرسة جدة الإسلامية للروضة الإبتدائية بنساغو - كامبالا'
    ),

    // Sacred Qur'anic Sanctuary Band #1 (Surah Al-Qamar 54:17)
    ayahBand({
      arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِنْ مُدَّكِرٍ',
      trans: 'And We have certainly made the Qur’an easy for remembrance, so is there any who will remember?',
      cite: 'Surah Al-Qamar · 54:17',
      variant: 'dark',
    }),

    // Three Pillars of Jiddah Hifdh (Studio Illustrations + Golden Track!)
    `<div class="contentArea contentAreaMedium _bg-white content-style jbWhyBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('The Three Pillars of Jiddah Hifdh')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${tahIcons.sabaq}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Sabaq — New Memorization</h6>
                <p>Daily dawn memorization using standardized Madiinah-printed Mushafs, ensuring crisp page memory and verified Makhaarij under experienced Huffadh mentors.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${tahIcons.sabqi}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Sabqi — Active Juz Review</h6>
                <p>Mid-morning consolidation of recently memorized pages paired with six foundational classical Islamic texts (<em>Mutuun</em>) so sacred knowledge deepens alongside Hifdh.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${tahIcons.murajaah}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Muraja’ah — Lifelong Retention</h6>
                <p>Structured afternoon and evening cumulative revision circles guarding every previously completed Juz so scholars retain the Book of Allah with lifetime precision.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // Sahih Hadith Feature + Overlapping Girls' Halqa Documentary Photo
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectBlock" style="margin-bottom:44px;">
          <div class="jbAspectImg"><img src="/images/tahfeedh/halqa-girls.webp" alt="Jiddah Tahfeedh Ustadhah guiding four Muslim girls in white and green jilbabs reciting Qur’an on wooden rehals" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('A Dedicated Sanctuary for Young Huffadh')}</h5>
            <p>Aligned seamlessly with Uganda’s Ministry of Education and Sports (MoES) three-term calendar, Jiddah’s Full-Time Residential Tahfeedh wing provides a serene, distraction-free boarding community where boys and girls immerse fully in the Holy Qur’an and classical Islamic sciences.</p>
            <p style="margin-top:12px !important;">Separate, supervised residential wings, five daily congregational prayers, balanced halal meals, and loving matron and Ustadh oversight nurture confident, humble memorizers of the Qur’an.</p>
            <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/tahfeedh-curriculum" class="jbBoardPill jbBoardPill--solid" style="padding:10px 22px;">EXPLORE SIX MUTUUN</a>
              <a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline" style="padding:10px 18px;">2027 CIRCULAR (PDF)</a>
            </div>
          </div>
        </div>

        ${hadithCard({
          arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
          trans: 'The best among you are those who learn the Qur’an and teach it.',
          cite: 'Prophet Muhammad (ﷺ) · Sahih al-Bukhari (5027)',
        })}
      </div></div>
    </div>`,

    // Core Tahfeedh Charter 4-Card Row
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container">
        <h3 class="jbBoardSecTitle" style="text-align:center;margin-bottom:28px !important;">${sc('Tahfeedh Charter at a Glance')}</h3>
        <div class="jbCharterGrid4">
          <div class="jbCharterTile">
            <strong>Strictly Boarding Only</strong>
            <span>Residential immersion protects dawn memorization focus, daily Muraja’ah consistency, and calm Islamic Adab.</span>
          </div>
          <div class="jbCharterTile">
            <strong>Age Eligibility</strong>
            <span>Welcomes dedicated girls below <strong>18 years</strong> and boys below <strong>15 years</strong> ready for full-time Qur’an study.</span>
          </div>
          <div class="jbCharterTile">
            <strong>Dedicated Full-Time Track</strong>
            <span>Scholars focus completely on 30-Juz Hifdh, Tajweed, and 6 classical Mutuun without secular timetable conflicts.</span>
          </div>
          <div class="jbCharterTile">
            <strong>Transparent 2027 Fees</strong>
            <span>Continuing boarding tuition is <strong>UGX 750,000/term</strong>; complete 22-item New Comer package is <strong>UGX 1,476,600</strong>.</span>
          </div>
        </div>
      </div></div>
    </div>`,

    // Matte Charcoal Navigation Band
    `<div class="jbTouringDarkBand" style="padding:58px 0;">
      <div class="container">
        <h3 class="jbTouringDarkTitle" style="font-size:clamp(24px,2.8vw,34px) !important;margin-bottom:30px !important;">${sc('Explore the Tahfeedh Wing')}</h3>
        <div class="jbWingGrid4">
          <a href="/tahfeedh-curriculum" class="jbWingCard"><span class="jbWingStep">01</span><h6>Hifdh &amp; Six Mutuun</h6><p>Explore Kitaabu Tawheed, Arba’uuna Nawawiyyah, Umdatul Ahkaam, Buluughul Maraam &amp; daily rhythm.</p></a>
          <a href="/tahfeedh-admissions-and-fees" class="jbWingCard"><span class="jbWingStep">02</span><h6>Admissions &amp; 22-Item Fees</h6><p>Review the 7 mandatory vetting documents, boys’ &amp; girls’ uniform sets, and UGX 1,476,600 breakdown.</p></a>
          <a href="/holidays-and-careers-day" class="jbWingCard"><span class="jbWingStep">03</span><h6>Holiday Qur’an Intensive</h6><p>Discover our May, August, and December holiday Tajweed &amp; Surah memorization camps.</p></a>
          <a href="/salah-and-quran" class="jbWingCard"><span class="jbWingStep">04</span><h6>Daily Mosque &amp; Salah</h6><p>See how five daily congregational prayers and morning/evening Adhkar anchor campus life.</p></a>
        </div>
      </div>
    </div>`,

    quickMenu(tahQuickLinks),
  ],
};

// =========================================================================
// 2. /tahfeedh-curriculum  (Hifdh & Six Classical Mutuun + 04:00–22:00 Timetable!)
// =========================================================================
const mutuunBooks = [
  { cat: 'fundamental', badge: 'Fundamental Book 1', ar: 'كِتَابُ التَّوْحِيدِ', title: 'Kitaabu Tawheed', desc: 'Listed first among the three fundamental noble books in Jiddah’s Tahfeedh charter. Scholars memorize core chapters affirming pure Islamic monotheism (Tawheed), sincere worship of Allah alone, and clarity of Aqeedah.' },
  { cat: 'fundamental', badge: 'Fundamental Book 2', ar: 'الأَرْبَعُونَ النَّوَوِيَّةُ', title: 'Al-Arba’uuna Al-Nawawiyyah', desc: 'Imam al-Nawawi’s celebrated Forty Hadith encapsulating foundational Prophetic principles on sincerity of intention, halal livelihood, brotherhood, restraint, and everyday righteousness.' },
  { cat: 'fundamental', badge: 'Fundamental Book 3', ar: 'عُمْدَةُ الأَحْكَامِ', title: 'Umdatul Ahkaam', desc: 'A universally respected compilation of agreed-upon Bukhari and Muslim narrations establishing clear practical rulings for purification (Taharah), prayer (Salah), fasting, Zakah, and worship.' },
  { cat: 'subsidiary', badge: 'Subsidiary Book 1', ar: 'بُلُوغُ المَرَامِ', title: 'Buluughul Maraam', desc: 'Imam Ibn Hajar’s classic Hadith treasury deepening scholars’ mastery of textual evidences underpinning Islamic jurisprudence, strengthening memory and scholarly precision.' },
  { cat: 'subsidiary', badge: 'Subsidiary Book 2', ar: 'المُتُونُ العِلْمِيَّةُ', title: 'Mutuuni Al-Ilmiyyah', desc: 'Concise classical primers cultivating structured memorization discipline, core Arabic theological vocabulary, and timeless Islamic study habits.' },
  { cat: 'subsidiary', badge: 'Subsidiary Book 3', ar: 'الأُصُولُ الثَّلَاثَةُ', title: 'Usuul Thalaatha', desc: 'The Three Fundamental Principles grounding every young scholar clearly in knowing their Lord, their religion of Islam, and the life and mission of Prophet Muhammad (ﷺ).' },
];

data['tahfeedh-curriculum'] = {
  mode: 'rich-html',
  title: 'Hifdh Methodology & Six Classical Mutuun | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/tahfeedh/mutuun-study.webp', 'Hifdh & Six Mutuun', 'Complete 30-Juz Holy Qur’an memorization with verified Tajweed paired with three fundamental and three subsidiary classical Islamic texts.'),

    // Sacred Qur'anic Sanctuary Band (Surah Ta-Ha 20:114)
    ayahBand({
      arabic: 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
      trans: 'And say, ‘My Lord, increase me in knowledge.’',
      cite: 'Surah Ta-Ha · 20:114',
      variant: 'parchment',
    }),

    // Interactive 6 Classical Mutuun Showcase (with Vocalized Arabic Titles!)
    `<div class="contentArea contentAreaMedium _bg-white content-style" data-jb-dept-explorer>
      <div class="contentAreaWrap"><div class="container">
        <div style="text-align:center;margin-bottom:26px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('The Six Classical Texts (Mutuun)')}</h3>
          <p style="max-width:760px;margin:0 auto;color:#3A4640;">Alongside 30-Juz Holy Qur’an memorization using uniform Madiinah-printed Mushafs, every Tahfeedh scholar masters three fundamental and three subsidiary classical texts.</p>
        </div>

        <div class="jbDirTabs" role="tablist" aria-label="Filter classical Islamic texts" style="justify-content:center;margin-bottom:30px;">
          <button type="button" class="jbDirTab active" data-dept-filter="all">All Six Texts (6)</button>
          <button type="button" class="jbDirTab" data-dept-filter="fundamental">Three Fundamental Books</button>
          <button type="button" class="jbDirTab" data-dept-filter="subsidiary">Three Subsidiary Books</button>
        </div>

        <div class="jbMutuunGrid">
          ${mutuunBooks.map((b) => `
          <article class="jbMutuunCard ${b.cat === 'subsidiary' ? 'jbMutuunCard--sub' : ''}" data-dept-cat="${b.cat}">
            <div class="jbMutuunTop">
              <span class="jbCorridorBadge" style="margin-bottom:0;">${b.badge}</span>
              <span class="jbMutuunAr jbArabic" lang="ar" dir="rtl">${b.ar}</span>
            </div>
            <h5>${sc(b.title)}</h5>
            <p>${b.desc}</p>
          </article>`).join('')}
        </div>
      </div></div>
    </div>`,

    // Sahih Muslim 798 Hadith Band (Excellence in Qur'an Recitation)
    ayahBand({
      arabic: 'الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ',
      trans: 'The one who is proficient in the recitation of the Qur’an will be with the honourable and obedient scribes (angels).',
      cite: 'Prophet Muhammad (ﷺ) · Sahih Muslim (798)',
      variant: 'dark',
    }),

    // Daily 04:00 AM – 10:00 PM Memorization & Worship Rhythm + Standardized Book Kit
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" style="padding-top:60px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Daily Hifdh & Muraja’ah Rhythm')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Aligned seamlessly with Nsaggu Campus’s calm 04:00 AM – 10:00 PM prayer, dining, and residential care timetable:</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead><tr><th class="jbNumHead">Time Window</th><th>Memorization &amp; Worship Focus</th><th>Halqa Structure</th></tr></thead>
                <tbody>
                  <tr><td class="jbNumCell">04:00 AM – 04:50 AM</td><td><strong>Wake-up, Bathing &amp; Early Tea</strong></td><td>Fresh, punctual preparation; dormitories lock cleanly at 04:30 AM</td></tr>
                  <tr><td class="jbNumCell">04:50 AM – 06:10 AM</td><td><strong>Morning Aqeedah, Subhi (Fajr) &amp; Adhkar</strong></td><td>Congregational Fajr prayer and complete morning Prophetic remembrance</td></tr>
                  <tr><td class="jbNumCell">06:10 AM – 09:50 AM</td><td><strong>Primary Hifdh (Sabaq) &amp; Tajweed</strong></td><td>Peak dawn retention using Madiinah Mushafs &amp; individual Tajweed logs</td></tr>
                  <tr><td class="jbNumCell">10:20 AM – 01:00 PM</td><td><strong>Classical Mutuun &amp; Sabqi Circles</strong></td><td>Reciting and mastering the 6 classical texts alongside active Juz review</td></tr>
                  <tr><td class="jbNumCell">01:00 PM – 04:40 PM</td><td><strong>Dhuhr, Halal Lunch, Rest &amp; Muraja’ah</strong></td><td>Consolidating previously memorized Juz through structured cumulative checks</td></tr>
                  <tr><td class="jbNumCell">04:40 PM – 07:10 PM</td><td><strong>Asr, Recreation, Supper, Adhkar &amp; Maghrib</strong></td><td>Balanced physical exercise, bathing, nutritious supper &amp; mosque gathering</td></tr>
                  <tr><td class="jbNumCell">07:10 PM – 10:00 PM</td><td><strong>Evening Prep, Isha &amp; Supervised Lights-Out</strong></td><td>Preparing next morning’s Sabaq lines before calm 10:00 PM rest</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Standardized Study Texts & Kit')}</h3></div>
          <div class="col-lg-9">
            <p>Uniform Madiinah page layouts across every halqa circle allow scholars to build crisp visual page recall while tutors verify exact Makhaarij and Tajweed rules:</p>
            <ul class="jbGoldChevList">
              <li><strong>Holy Qur’an (Standard Madiinah Print):</strong> UGX 10,000</li>
              <li><strong>Yasarnah Primer (Pakistan Print):</strong> UGX 5,000 <em>(one-off foundational reader)</em></li>
              <li><strong>Complete 6-Book Classical Mutuun Set:</strong> UGX 50,000</li>
              <li><strong>½ Dozen 96-Page Picfare Tajweed Notebooks:</strong> UGX 6,000 <em>(termly)</em></li>
            </ul>
            <div class="jbAffordBtnRow">
              <a href="/tahfeedh-admissions-and-fees" class="jbBoardPill jbBoardPill--solid">VIEW FULL 22-ITEM FEE SCHEDULE</a>
              <a href="/files/Jiddah_Daily_School_Programme_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline">DAILY PROGRAMME (PDF)</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(tahQuickLinks),
  ],
};

// =========================================================================
// 3. /tahfeedh-admissions-and-fees  (7 Vetting Docs + 22-Item Table + Boys/Girls Uniform Tabs + PDF!)
// =========================================================================
data['tahfeedh-admissions-and-fees'] = {
  mode: 'rich-html',
  title: 'Tahfeedh Admissions, Uniforms & 2027 Fees | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-boarding.webp', 'Tahfeedh Admissions & Fees', 'Mandatory community & religious vetting documents, complete boys’ and girls’ uniform sets, and the itemized UGX 1,476,600 New Comer 2027 schedule.'),

    // Prophetic Hadith Sanctuary Band (Sahih Muslim 2699)
    ayahBand({
      arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
      trans: 'Whoever treads a path in pursuit of knowledge, Allah will make easy for him a path to Paradise.',
      cite: 'Prophet Muhammad (ﷺ) · Sahih Muslim (2699)',
      variant: 'dark',
    }),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" style="padding-top:62px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">

        <!-- Row 1: 7 Mandatory Safeguarding & Entry Vetting Documents -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('7 Mandatory Entry Documents')}</h3></div>
          <div class="col-lg-9">
            <p>To uphold deep spiritual safeguarding and parent trust in our residential Tahfeedh wing (strictly <strong>Boarding Only</strong>; admitting girls under 18 and boys under 15), every applicant presents all seven verification items before admission is granted:</p>
            <ul class="jbGoldChevList">
              <li><strong>1. Religious Leader Recommendation:</strong> Official letter from a recognized Muslim religious leader (Imam, County Sheikh, District Kadhi/Qadhwi, or the eminent Mufti).</li>
              <li><strong>2. Guardian Identification:</strong> Photocopy of the parent or guardian’s valid National Identity Card (or valid passport for diaspora/international guardians).</li>
              <li><strong>3. Learner NIRA Birth Certificate:</strong> Valid NIRA birth certificate confirming identity and age eligibility.</li>
              <li><strong>4. Four (4) Passport Photographs:</strong> Two recent passport photos of the applicant and two of the primary parent/guardian.</li>
              <li><strong>5. Stamped LC1 Recommendation:</strong> Formal stamped recommendation letter from the Local Council I (LC1) Chairperson.</li>
              <li><strong>6. Active LC1 Telephone Contact:</strong> Valid, operating telephone contact for the Local Council I Chairperson.</li>
              <li><strong>7. Previous School Reports:</strong> Latest academic or Islamic school report cards (where applicable).</li>
            </ul>
          </div>
        </div>

        <!-- Row 2: Complete 22-Item Official Circular Table (UGX 1,476,600) -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('2027 Tuition & 22-Item New Comer Schedule')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Continuing termly Tahfeedh boarding tuition is <strong>UGX 750,000</strong>. First-time entrants settle the complete official itemized New Comer schedule totalling <strong>UGX 1,476,600</strong>:</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr><th>Official Circular Line Item</th><th class="jbNumHead">Amount (UGX)</th><th>Frequency / Scope</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Tuition (Full-Time Tahfeedh — Boarding Only)</strong></td><td class="jbNumCell">750,000</td><td>Termly <span class="jbBadgePill jbBadgePill--forest">Core Tuition</span></td></tr>
                  <tr><td>1. Admission Fee &amp; 2. Annual Development Fee</td><td class="jbNumCell">30,000 + 50,000</td><td>Admission once on entry; Development annually</td></tr>
                  <tr><td>3. Complete Tahfeedh Uniform Set (Boys or Girls)</td><td class="jbNumCell">250,000</td><td>Entry / as needed (full breakdown below)</td></tr>
                  <tr><td>4. Medical Fee &amp; Ramadhan Campus Care Fee</td><td class="jbNumCell">40,000 + 50,000</td><td>Medical termly; Ramadhan fee Term 1</td></tr>
                  <tr><td>5. 5 kg Rice (4,500/kg) &amp; 19. 5 kg Sugar</td><td class="jbNumCell">22,500 + 18,000</td><td>Termly campus nutrition contributions</td></tr>
                  <tr><td>6. Yasarnah (Pakistan) &amp; 7. Holy Qur’an (Madiinah)</td><td class="jbNumCell">5,000 + 10,000</td><td>Standardized Tahfeedh study copies</td></tr>
                  <tr><td>8. Complete 6 Classical Mutuun Books Set</td><td class="jbNumCell">50,000</td><td>3 Fundamental + 3 Subsidiary classical texts</td></tr>
                  <tr><td>9. ½ Doz 96p Picfare Books &amp; 10. Pens/Pencils Set</td><td class="jbNumCell">6,000 + 5,100</td><td>Termly Tajweed logs, 3 pens, 3 pencils, rubber &amp; sharpener</td></tr>
                  <tr><td>11. Sanitation Fee &amp; 12. Hair Trimming</td><td class="jbNumCell">15,000 + 10,000</td><td>Termly campus care</td></tr>
                  <tr><td>13. School ID Card &amp; 14. Visitation Day (V.D) Card</td><td class="jbNumCell">10,000 + 10,000</td><td>ID card annually; V.D card termly</td></tr>
                  <tr><td>15. 10 Rolls Toilet Paper &amp; 16. 10L + 3L Ablution Jerry Cans</td><td class="jbNumCell">5,000 + 15,000</td><td>Toilet tissue termly; jerry cans annually</td></tr>
                  <tr><td>17. Plastic Plate &amp; Cup &amp; 18. 5 Bars Washing Soap (7,000/bar)</td><td class="jbNumCell">5,000 + 35,000</td><td>Termly dining &amp; laundry supplies</td></tr>
                  <tr><td>20. Nail Cutter, 21. 2 Bathing Sponges &amp; 22. Bucket/Basin</td><td class="jbNumCell">1,000 + 2,000 + 7,000</td><td>Termly personal hygiene kit</td></tr>
                  <tr style="background:#EAF4EE !important;"><td><strong>OFFICIAL TOTAL BILLED NEW COMER PACKAGE</strong></td><td class="jbNumCell" style="font-size:16px;">UGX 1,476,600</td><td><strong>All-In Term 1 New Comer Entry Schedule</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Row 3: Interactive Boys' vs Girls' Uniform & Personal Trunk Switcher -->
        <div class="row jbAffordRow" data-jb-req-tabs>
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Uniforms & Personal Packing Lists')}</h3></div>
          <div class="col-lg-9">
            <div class="jbDirTabs" role="tablist" aria-label="Switch Boys and Girls Tahfeedh uniform lists" style="margin-bottom:22px;">
              <button type="button" class="jbDirTab active" data-req-tab="boys">Boys’ Tahfeedh Wing (&lt;15 yrs)</button>
              <button type="button" class="jbDirTab" data-req-tab="girls">Girls’ Tahfeedh Wing (&lt;18 yrs)</button>
            </div>

            <div class="jbReqPanel active" data-req-panel="boys">
              <div class="jbChoiceCards" style="margin-top:0;">
                <div class="jbChoiceCard jbChoiceCard--accent">
                  <span class="jbChoiceTag">School-Issued Uniform Set · UGX 250,000</span>
                  <h5>Boys’ Tahfeedh Uniform Package</h5>
                  <ul class="jbGoldChevList" style="margin-bottom:0 !important;">
                    <li>2 burnt-orange class tunics (kanzus), 2 white under-trousers &amp; 2 white caps</li>
                    <li>2 casual wear tunics</li>
                    <li>1 sportswear trouser, 1 sportswear T-shirt &amp; 1 sportswear jacket</li>
                    <li>2 pairs of stockings &amp; 1 school jacket</li>
                  </ul>
                </div>
                <div class="jbChoiceCard">
                  <span class="jbChoiceTag">Brought Physically on Arrival (Not in Cash)</span>
                  <h5>Boys’ Personal Boarding Trunk</h5>
                  <ul class="jbGoldChevList" style="margin-bottom:0 !important;">
                    <li>Mattress (4-inch maximum), blanket/bed cover, 2 pairs <strong>green</strong> bedsheets &amp; white mosquito net</li>
                    <li>Metallic suitcase, pegs, 1 pair closed shoes &amp; 1 pair sandals</li>
                    <li>At least 5 boxers, 3 vests, 3 handkerchiefs, towel &amp; shavers (if needed)</li>
                    <li>3 toothbrushes, toothpaste &amp; non-perfumed Vaseline</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="jbReqPanel" data-req-panel="girls">
              <div class="jbChoiceCards" style="margin-top:0;">
                <div class="jbChoiceCard jbChoiceCard--accent">
                  <span class="jbChoiceTag">School-Issued Uniform Set · UGX 250,000</span>
                  <h5>Girls’ Tahfeedh Uniform Package</h5>
                  <ul class="jbGoldChevList" style="margin-bottom:0 !important;">
                    <li>2 burnt-orange class dresses &amp; 2 green casual dresses</li>
                    <li>2 full modest jilbabs (1 white and 1 green)</li>
                    <li>Complete modest sportswear set (skirt, jacket, and T-shirt)</li>
                    <li>2 pairs of school stockings</li>
                  </ul>
                </div>
                <div class="jbChoiceCard">
                  <span class="jbChoiceTag">Brought Physically on Arrival (Not in Cash)</span>
                  <h5>Girls’ Personal Boarding Trunk</h5>
                  <ul class="jbGoldChevList" style="margin-bottom:0 !important;">
                    <li>Mattress (4-inch maximum), blanket/bed cover, 2 pairs <strong>pink</strong> bedsheets &amp; pink mosquito net</li>
                    <li>Metallic suitcase, pegs, 1 pair closed shoes &amp; 1 pair sandals</li>
                    <li>At least 6 knickers, 4 bras, 3 packets of sanitary pads &amp; bottle of disinfectant (JIK)</li>
                    <li>Bathing towel, 3 toothbrushes, toothpaste &amp; non-perfumed Vaseline</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Row 4: Live Embedded Official 2027 Tahfeedh Circular PDF -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Official 2027 Tahfeedh Circular')}</h3></div>
          <div class="col-lg-9">
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Tahfeedh_Circular_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
                  <a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download Circular</a>
                </div>
              </div>
              <iframe src="/files/Jiddah_Tahfeedh_Circular_2027.pdf#view=FitH" title="Official 2027 Full-Time Tahfeedh Circular PDF" class="jbPdfFrame" style="height:560px;"></iframe>
            </div>
            <div class="jbAffordBtnRow">
              <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY FOR TAHFEEDH ONLINE</a>
              <a href="/visit-jiddah" class="jbBoardPill jbBoardPill--outline">BOOK A CAMPUS VISIT</a>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(tahQuickLinks),
  ],
};

// =========================================================================
// BONUS CROSS-SITE COHESION: Add Vocalized Qur'anic Sanctuary Bands to
// /mission-vision-values (Surah Al-Baqarah 2:201 — "Strive For Life And Here After")
// and /academics (Surah Al-Mujadilah 58:11 — Elevating People of Knowledge)
// =========================================================================
const baqarahBand = ayahBand({
  arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  trans: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
  cite: 'Surah Al-Baqarah · 2:201 — Guiding “Strive For Life And Here After”',
  variant: 'parchment',
});
if (data['mission-vision-values']?.sections && !data['mission-vision-values'].sections.some((s) => s.includes('jbAyahBand'))) {
  data['mission-vision-values'].sections.splice(1, 0, baqarahBand);
}

const mujadilahBand = ayahBand({
  arabic: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ',
  trans: 'Allah will raise those who have believed among you and those who were given knowledge, by degrees.',
  cite: 'Surah Al-Mujadilah · 58:11',
  variant: 'dark',
});
if (data['academics']?.sections && !data['academics'].sections.some((s) => s.includes('jbAyahBand'))) {
  data['academics'].sections.splice(1, 0, mujadilahBand);
}

fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Rebuilt ALL 3 Tahfeedh pages + injected vocalized Qur’anic Ayat bands on Mission & Academics!');
