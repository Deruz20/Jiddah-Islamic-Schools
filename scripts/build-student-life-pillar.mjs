import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const slQuickLinks = [
  ['/campus-life', 'Campus Life'],
  ['/daily-programme', 'Daily Programme'],
  ['/boarding-life', 'Boarding Care'],
  ['/cape-and-sports', 'CAPE &amp; Four Houses'],
  ['/safety-and-nutrition', 'Dining &amp; Safety'],
  ['/student-parent-handbook', 'Handbook &amp; Honor Code'],
  ['/spirit-shop', 'Uniform Store'],
  ['/photo-albums', 'Photo Albums'],
];

const quickMenu = (links = slQuickLinks) => `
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

const svg = (inner) =>
  `<svg class="jbStudioIllus" viewBox="0 0 96 96" width="90" height="90" fill="none" stroke="#D98E14" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const slIcons = {
  wings: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M16 74h64M22 74V40l26-16 26 16v34" fill="#F2B830" fill-opacity="0.12"/>
    <line x1="48" y1="24" x2="48" y2="74" stroke-width="1.5"/>
    <rect x="29" y="47" width="12" height="11" rx="1.5" fill="#ffffff"/>
    <rect x="55" y="47" width="12" height="11" rx="1.5" fill="#ffffff"/>
    <path d="M35 74v-9h6v9M55 74v-9h6v9" stroke-width="1.5"/>
  `),
  matron: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <circle cx="48" cy="31" r="10" fill="#F2B830" fill-opacity="0.18"/>
    <path d="M28 69v-6c0-10 9-17 20-17s20 7 20 17v6" fill="#F2B830" fill-opacity="0.12"/>
    <path d="M48 62s-8-4.8-8-10a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.2-8 10-8 10z" fill="#ffffff" stroke-width="1.5"/>
  `),
  clean: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M48 16l24 9v17c0 16-10 28-24 34-14-6-24-18-24-34V25l24-9z" fill="#F2B830" fill-opacity="0.15"/>
    <polyline points="38,48 45,55 59,40" stroke-width="2.4"/>
  `),
  gate: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <rect x="20" y="34" width="56" height="40" rx="4" fill="#F2B830" fill-opacity="0.13"/>
    <path d="M32 34v-8a16 16 0 0 1 32 0v8"/>
    <circle cx="48" cy="52" r="6" fill="#ffffff"/>
    <line x1="48" y1="58" x2="48" y2="66" stroke-width="2.2"/>
  `),
  sickbay: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <rect x="20" y="28" width="56" height="44" rx="6" fill="#F2B830" fill-opacity="0.14"/>
    <path d="M38 28v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6"/>
    <path d="M44 40h8v6h6v8h-6v6h-8v-6h-6v-8h6v-6z" fill="#ffffff" stroke-width="1.6"/>
  `),
  fire: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M48 18c8 10 18 18 18 32a18 18 0 0 1-36 0c0-8 4-15 10-21 0 6 3 9 6 11 0-8 2-15 2-22z" fill="#F2B830" fill-opacity="0.18"/>
    <path d="M48 44c4 4 7 8 7 13a7 7 0 0 1-14 0c0-4 3-9 7-13z" fill="#ffffff" stroke-width="1.4"/>
    <line x1="26" y1="76" x2="70" y2="76" stroke-width="2"/>
  `),
};

const p = path.resolve('src/data/subpages.json');
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

// =========================================================================
// 1. /campus-life  (Extracurricular Activities Gold Gallery + Vitality Hadith!)
// =========================================================================
const clubs = [
  { title: 'Four Houses Athletics', tag: 'Sports & Teamwork', img: '/images/about/card-sports.webp', desc: 'Green (Jiddah), Blue, Red, and Orange Houses compete joyfully across football, netball, relays, and athletics on our Nsaggu green pitch.' },
  { title: 'CAPE Enrichment & Swimming', tag: 'Vitality & Exploration', img: '/images/about/card-cape.webp', desc: 'Hands-on geography, discovery clubs, and safety-first coached swimming sessions guided by certified instructors and supervised by school matrons.' },
  { title: '2027 Fire-Safety & First Aid', tag: 'Life Readiness', img: '/images/student-life/fire-safety.webp', desc: 'Practical hands-on fire-extinguisher demonstrations, calm evacuation drills, and child safety readiness workshops.' },
  { title: 'Qur’an & Nasheed Circles', tag: 'Spiritual Culture', img: '/images/tahfeedh/halqa-girls.webp', desc: 'Tajweed recitation clubs, group Dhikr circles, and joyful Islamic Nasheed presentations for Visitation & Eid assemblies.' },
  { title: 'Debate, Reading & Library Club', tag: 'Oratory & Literacy', img: '/images/academics/library-reading.webp', desc: 'Weekly inter-class English debates, reading challenges, and bilingual storytelling building articulate young leaders.' },
  { title: 'ICT & Computer Lab Club', tag: 'Digital Fluency', img: '/images/home/test-1.webp', desc: 'Supervised after-class typing practice, educational computing projects, and safe digital exploration.' },
  { title: 'Science & Nature Discovery', tag: 'STEM Inquiry', img: '/images/academics/science-lab.webp', desc: 'Microscope observations, campus botany, clean-environment stewardship, and practical science fairs.' },
  { title: 'Prefects & Servant Leadership', tag: 'Character & Adab', img: '/images/about/card-boarding.webp', desc: 'Elected student prefects model prayer punctuality, queue orderliness, kindness to younger Nursery scholars, and pride in uniform.' },
];

data['campus-life'] = {
  mode: 'rich-html',
  title: 'Student Life & Co-Curricular Activities | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-sports.webp', 'Student Life at Jiddah', 'Balancing spiritual serenity, focused classroom learning, and joyful co-curricular discovery across sports, clubs, halal dining, and residential care.'),

    // Intro 2-Col Band (Exact bfc-sl-extracurricular.png!)
    `<div class="contentArea contentAreaSmall _bg-white content-style jbAffordPage" style="padding-bottom:44px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1100px;">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Whole-Child Student Life')}</h3></div>
          <div class="col-lg-9">
            <p style="font-size:16px;line-height:1.74;color:#2E3A34;margin-bottom:18px;">Student life at Jiddah Islamic Schools nurtures confident, joyful, and disciplined children beyond classroom desks. Through our structured 2027 CAPE programme, Four Houses athletics, supervised clubs, and calm residential boarding care, every scholar discovers God-given talents and lifelong friendships rooted in Islamic brotherhood and sisterhood.</p>
            ${hadithCard({
              arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ',
              trans: 'The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.',
              cite: 'Prophet Muhammad (ﷺ) · Sahih Muslim (2664)',
            })}
          </div>
        </div>
      </div></div>
    </div>`,

    // Signature Warm-Gold Co-Curricular Photo Grid (Directly inspired by bfc-sl-extracurricular.png, upgraded to crisp 2-col cards!)
    `<div class="jbGoldClubsBand">
      <div class="container" style="max-width:1120px;">
        <div style="text-align:center;margin-bottom:36px;">
          <h2 class="jbTouringDarkTitle" style="color:#ffffff !important;margin-bottom:10px !important;">${sc('Co-Curricular Activities & Clubs')}</h2>
          <p style="color:rgba(255,255,255,0.92);max-width:720px;margin:0 auto;font-size:15.5px;">Every Nursery, Primary, and Tahfeedh learner participates in structured afternoon enrichment designed to build vitality, teamwork, and practical confidence.</p>
        </div>
        <div class="jbClubsGrid">
          ${clubs.map((c) => `
          <article class="jbClubCard" style="background-image:url('${c.img}');">
            <div class="jbClubCardInner">
              <span class="jbClubTag">${c.tag}</span>
              <h5>${sc(c.title)}</h5>
              <p>${c.desc}</p>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 2. /daily-programme  (Interactive 04:00 AM – 10:00 PM Schedule + Live PDF!)
// =========================================================================
const dailySlots = [
  ['dawn', '04:00 AM – 04:30 AM', 'Wake-Up, Ablution & Dormitory Lock', 'Matrons & Boys’ Warden ensure calm rising, bathing, bed-making, and punctual 04:30 AM dormitory lock.'],
  ['dawn', '04:30 AM – 04:50 AM', 'Early Morning Warm Tea', 'Light warm campus tea prepares boarders warmly for dawn worship and morning focus.'],
  ['dawn', '04:50 AM – 06:10 AM', 'Aqeedah, Subhi (Fajr) Prayer & Morning Adhkar', 'Congregational Fajr prayer in the sunlit campus Masjid followed by complete Prophetic morning remembrance.'],
  ['dawn', '06:10 AM – 07:00 AM', 'Early Yasarnah & Qur’an Recitation Circles', 'Peak morning retention session for Qur’an reading, Tajweed, and Tahfeedh Sabaq memorization.'],
  ['academic', '07:00 AM – 07:50 AM', 'Nutritious Campus Breakfast & Day Arrival', 'Hot halal breakfast served in the dining hall as Day scholars arrive via school vans and morning gate.'],
  ['academic', '07:50 AM – 08:10 AM', 'Morning Assembly, Du’a & Uniform Inspection', 'School anthem, daily moral reminder (Nasihah), and neatness check across all classes.'],
  ['academic', '08:10 AM – 10:30 AM', 'Core Morning Academic & Theology Lessons', 'High-focus NCDC Mathematics, English, Integrated Science, Social Studies & Arabic sessions.'],
  ['academic', '10:30 AM – 11:00 AM', 'Mid-Morning Porridge Break & Courtyard Play', 'Nutritious hot porridge and supervised fresh-air stretch on the Nsaggu grounds.'],
  ['academic', '11:00 AM – 01:00 PM', 'Late-Morning Classes, ICT Lab & Library', 'Subject specialization, hands-on science practicals, computer lab, and bilingual library reading.'],
  ['academic', '01:00 PM – 02:15 PM', 'Dhuhr Congregational Prayer & Hot Halal Lunch', 'Midday Dhuhr prayer at the Masjid followed by freshly cooked rice, stew, greens, and fruit.'],
  ['academic', '02:15 PM – 04:00 PM', 'Afternoon Lessons & Practical Discovery', 'Continued thematic/upper-primary instruction, remedial clinics, and Theology revision.'],
  ['evening', '04:00 PM – 05:15 PM', 'Asr Prayer, CAPE Sports & Day Departure', 'Congregational Asr prayer, Four Houses football/netball/swimming/clubs, and supervised Day van departures.'],
  ['evening', '05:15 PM – 06:30 PM', 'Evening Bathing, Fresh Attire & Nutritious Supper', 'Boarders bathe, change into clean evening wear, and enjoy freshly cooked campus supper.'],
  ['evening', '06:30 PM – 07:30 PM', 'Evening Adhkar & Maghrib Congregational Prayer', 'Peaceful sunset remembrance and congregational Maghrib prayer at the campus Masjid.'],
  ['evening', '07:30 PM – 09:00 PM', 'Teacher-Supervised Evening Prep & Revision', 'Focused homework, P.6 IPLE & P.7 PLE candidate coaching, and quiet Qur’an review.'],
  ['evening', '09:00 PM – 10:00 PM', 'Isha Prayer, Final Roll Call & Lights-Out', 'Congregational Isha prayer, dormitory evening checks by matrons/wardens, and restful 10:00 PM lights-out.'],
];

data['daily-programme'] = {
  mode: 'rich-html',
  title: 'Daily Boarding Programme (04:00 AM – 10:00 PM) | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'Daily Boarding Programme', 'Every hour from 04:00 AM Subhi to 10:00 PM lights-out is purposefully structured to balance worship, academic excellence, halal meals, and joyful rest.'),

    // Surah Al-Asr Sanctuary Band (Time Stewardship!)
    ayahBand({
      arabic: 'وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ',
      trans: 'By time — indeed, mankind is in loss, except for those who believe and do righteous deeds, and advise one another to truth and patience.',
      cite: 'Surah Al-Asr · 103:1–3',
      variant: 'dark',
    }),

    // Interactive Filterable 04:00–22:00 Timetable
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" style="padding-top:60px !important;" data-jb-dept-explorer>
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Complete 04:00–22:00 Schedule')}</h3></div>
          <div class="col-lg-9">
            <div class="jbDirTabs" role="tablist" aria-label="Filter daily schedule blocks" style="margin-bottom:22px;">
              <button type="button" class="jbDirTab active" data-dept-filter="all">Full Day (16 Blocks)</button>
              <button type="button" class="jbDirTab" data-dept-filter="dawn">Dawn &amp; Worship</button>
              <button type="button" class="jbDirTab" data-dept-filter="academic">Academic &amp; Midday</button>
              <button type="button" class="jbDirTab" data-dept-filter="evening">CAPE, Prep &amp; Rest</button>
            </div>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead><tr><th class="jbNumHead">Time Window</th><th>Programme Activity</th><th>Care &amp; Supervision</th></tr></thead>
                <tbody>
                  ${dailySlots.map(([cat, time, act, desc]) => `
                  <tr data-dept-cat="${cat}">
                    <td class="jbNumCell">${time}</td>
                    <td><strong>${act}</strong></td>
                    <td>${desc}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Official Programme PDF')}</h3></div>
          <div class="col-lg-9">
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Daily_School_Programme_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/files/Jiddah_Daily_School_Programme_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
                  <a href="/files/Jiddah_Daily_School_Programme_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download Schedule</a>
                </div>
              </div>
              <iframe src="/files/Jiddah_Daily_School_Programme_2027.pdf#view=FitH" title="Jiddah Daily School Programme 2027 PDF" class="jbPdfFrame" style="height:540px;"></iframe>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 3. /boarding-life  (Residential Boarding Care — Home Away From Home!)
// =========================================================================
data['boarding-life'] = {
  mode: 'rich-html',
  title: 'Residential Boarding Care | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-boarding.webp', 'Residential Boarding Care', 'A loving, disciplined home away from home in tranquil Nsaggu — combining 24/7 matron and warden care, halal meals, and serene spiritual brotherhood and sisterhood.'),

    ayahBand({
      arabic: 'لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيُوَقِّرْ كَبِيرَنَا',
      trans: 'He is not of us who does not show mercy to our young ones and respect to our elders.',
      cite: 'Prophet Muhammad (ﷺ) · Jami‘ at-Tirmidhi (1919)',
      variant: 'parchment',
    }),

    `<div class="contentArea contentAreaMedium _bg-white content-style jbWhyBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Three Pillars of Boarding Care')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${slIcons.wings}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Separate Boys’ &amp; Girls’ Wings</h6>
                <p>Clean, well-ventilated, strictly segregated residential dormitories ensure complete modesty, dignity, and restful sleep for every age group.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${slIcons.matron}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>24/7 Matrons &amp; Wardens</h6>
                <p>Dedicated female matrons and boys’ wardens live alongside learners — assisting younger children with bathing, laundry habits, bedtime Du’as, and emotional warmth.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${slIcons.clean}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Orderly Hygiene &amp; Study Focus</h6>
                <p>Daily bed inspection, clean ablution bays, all-green weekend attire, and supervised evening prep cultivate lifelong independence and self-reliance.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectBlock" style="margin-bottom:0;">
          <div class="jbAspectImg"><img src="/images/student-life/halal-dining.webp" alt="Smiling Jiddah boarders sharing freshly cooked halal meals in the sunlit dining hall" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Why Families Trust Jiddah Boarding')}</h5>
            <p>Whether enrolling a young Nursery/Primary boarder, a mandatory Primary 6 (IPLE) or Primary 7 (UNEB PLE) candidate, or a Full-Time Tahfeedh scholar, parents across Wakiso, Kampala, and the Ugandan diaspora choose Nsaggu for its calm, traffic-free environment and loving residential structure.</p>
            <p style="margin-top:12px !important;">Every weekend, boarders change into crisp all-green weekend wear, wash and organize personal belongings under supervision, and enjoy balanced recreation and Qur’an circles.</p>
            <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/requirements-and-buy-out" class="jbBoardPill jbBoardPill--solid" style="padding:10px 22px;">BOARDING PACKING LIST</a>
              <a href="/daily-programme" class="jbBoardPill jbBoardPill--outline" style="padding:10px 20px;">04:00–22:00 SCHEDULE</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage" style="padding-top:52px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Residential Care Standards')}</h3></div>
          <div class="col-lg-9">
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>1. DORMITORY SUPERVISION, LOCKS &amp; MOSQUITO PROTECTION</h6></div>
                <div class="accordionContent _bg-white" style="display:block;"><p>Matrons and wardens conduct morning wake-up at 04:00 AM, lock dormitories cleanly at 04:30 AM to keep belongings safe during classes, inspect mosquito nets every evening, and verify attendance before 10:00 PM lights-out.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>2. SUNDAY/WEEKEND LAUNDRY &amp; PERSONAL CARE</h6></div>
                <div class="accordionContent _bg-white"><p>Younger Nursery and Lower Primary boarders receive direct matron washing assistance, while Upper Primary scholars learn responsible neat laundry, shoe polishing, and trunk organization using school-standard soap and basins.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>3. PARENT CHECK-INS &amp; ZERO PERSONAL PHONES</h6></div>
                <div class="accordionContent _bg-white"><p>Learners do not keep personal mobile phones on campus so attention stays pure and serene. Local and diaspora parents coordinate warm check-in calls anytime through the Main Office (+256 705 399 893 / +256 745 527 821).</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>4. VISITATION DAY &amp; AUTHORIZED HOLIDAY PICK-UP</h6></div>
                <div class="accordionContent _bg-white"><p>Families reunite joyfully on Annual Visitation &amp; Careers Day (Saturday, 27 March 2027) and official term closings. Boarders are released strictly to registered parents or pre-authorized guardians verified at the gate desk.</p></div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 4. /cape-and-sports  (CAPE, Sports & Official Four Houses Showcase!)
// =========================================================================
data['cape-and-sports'] = {
  mode: 'rich-html',
  title: 'CAPE, Sports & Four Houses | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-sports.webp', 'CAPE, Sports & Four Houses', 'Active bodies, fair play, and practical life skills — uniting Green (Jiddah), Blue, Red, and Orange Houses across football, netball, swimming, running, and fire safety.'),

    // Official Four Houses Banner Cards (Strict House Colors Used Here Only!)
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div style="text-align:center;margin-bottom:32px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('The Four Houses of Jiddah')}</h3>
          <p style="max-width:740px;margin:0 auto;color:#3A4640;">Every Jiddah scholar is inducted into one of our four vibrant houses — wearing their house shirt and white-striped track trousers (modest skirt-trousers &amp; long sleeves for girls) for inter-house games and sports days.</p>
        </div>
        <div class="jbHousesGrid4">
          <div class="jbHouseCard jbHouseCard--green">
            <span class="jbHouseDot"></span>
            <h5>Jiddah House (Green)</h5>
            <p>Named in honour of our founding campus heritage — embodying growth, resilience, and servant leadership.</p>
          </div>
          <div class="jbHouseCard jbHouseCard--blue">
            <span class="jbHouseDot"></span>
            <h5>Blue House</h5>
            <p>Celebrated for calm discipline, strategic teamwork on the football and netball courts, and steady endurance.</p>
          </div>
          <div class="jbHouseCard jbHouseCard--red">
            <span class="jbHouseDot"></span>
            <h5>Red House</h5>
            <p>Known for bold energy, sprinting speed on the Nsaggu track, and passionate encouragement of younger peers.</p>
          </div>
          <div class="jbHouseCard jbHouseCard--orange">
            <span class="jbHouseDot"></span>
            <h5>Orange House</h5>
            <p>Inspired by our joyful daily uniform warmth — shining in sportsmanship, swimming confidence, and unity.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // 5 Core 2027 CAPE Activities + Dual Documentary Photo Showcase
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Five Core 2027 CAPE Pillars')}</h3></div>
          <div class="col-lg-9">
            <ul class="jbGoldChevList">
              <li><strong>Football &amp; Netball Leagues:</strong> Weekly supervised boys’ football and girls’ netball fixtures building coordination, fairness, and joyful teamwork on our green Nsaggu pitch.</li>
              <li><strong>Coached Swimming Instruction:</strong> Structured, safety-monitored water confidence and stroke training guided by certified instructors and female matrons.</li>
              <li><strong>Track Athletics &amp; Running:</strong> Sprints, relays, and endurance events culminating in our high-energy Inter-House Sports Finals.</li>
              <li><strong>2027 Practical Fire-Safety Workshops:</strong> Hands-on demonstrations teaching learners calm emergency assembly, hazard spotting, and fire-extinguisher awareness.</li>
              <li><strong>Modest Islamic Sportswear Standard:</strong> Girls wear full long-sleeve house shirts, modest skirt-trousers, and secure athletic hijabs so every girl competes freely and comfortably.</li>
            </ul>
          </div>
        </div>

        <div class="jbPassTwoPhotos">
          <div class="jbPassPhotoCard">
            <img src="/images/about/card-sports.webp" alt="Jiddah scholars playing football in Four Houses sports kits on green pitch" width="1200" height="680" />
            <p><strong>Inter-House Sports Pitch:</strong> Afternoon recreation after Asr prayer keeps learners physically strong, alert for evening prep, and united in fair play.</p>
          </div>
          <div class="jbPassPhotoCard">
            <img src="/images/student-life/fire-safety.webp" alt="Uniformed fire-safety instructor demonstrating extinguisher readiness to attentive Jiddah pupils" width="1280" height="720" />
            <p><strong>2027 Fire-Safety &amp; Life Skills:</strong> Practical campus safety drills equip pupils with calm awareness that serves their families well beyond school.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 5. /safety-and-nutrition  (Halal Dining, Weekly Menu & Campus Safety!)
// =========================================================================
data['safety-and-nutrition'] = {
  mode: 'rich-html',
  title: 'Halal Dining, Sickbay & Campus Safety | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/student-life/halal-dining.webp', 'Halal Dining & Campus Safety', 'Freshly cooked 100% halal Ugandan meals, strict zero-outside-snacks child protection, controlled gate security, and attentive sickbay care.'),

    // Surah Al-Baqarah 2:168 Sanctuary Band (Halal & Tayyib Nourishment!)
    ayahBand({
      arabic: 'يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا',
      trans: 'O mankind, eat from whatever is on earth that is lawful (Halal) and pure (Tayyib).',
      cite: 'Surah Al-Baqarah · 2:168',
      variant: 'dark',
    }),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" style="padding-top:60px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div class="jbAspectBlock" style="margin-bottom:54px;">
          <div class="jbAspectImg"><img src="/images/student-life/halal-dining.webp" alt="Jiddah kitchen staff serving steaming halal rice, beans, greens and fruit to smiling pupils" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Freshly Cooked 100% Halal Campus Kitchen')}</h5>
            <p>Every meal at Jiddah is prepared freshly on campus inside our spotless, inspected halal kitchen using wholesome Ugandan staples — clean rice (supported by boarders’ 5 kg termly contribution), rich bean and groundnut stews, posho, green vegetables, warm porridge, and seasonal fruit.</p>
            <p style="margin-top:12px !important;">Learners begin every meal with <em>Bismillah</em> and end with gratitude — plus our kitchen joyfully supports voluntary Monday/Thursday Sunnah fasts and complete Ramadhan Suhoor &amp; Iftar platters.</p>
          </div>
        </div>

        <div class="jbSafetyBox" style="margin-bottom:46px;">
          <h5><i class="fas fa-shield-alt" aria-hidden="true"></i> Strict Zero-Outside-Snacks Policy (Protecting Every Child)</h5>
          <p>To prevent food poisoning, unmonitored allergies, dental decay, and inequality between dormmates, <strong>no external snacks, sodas, sweets, or street foods</strong> are allowed inside trunks or during Visitation Days. Parents consistently praise this rule for keeping learners healthier and more focused throughout the term.</p>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Daily Nutritional Rhythm')}</h3></div>
          <div class="col-lg-9">
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead><tr><th>Meal Window</th><th>Typical Wholesome Ugandan Halal Menu</th><th>Applies To</th></tr></thead>
                <tbody>
                  <tr><td><strong>Early Tea (04:30 AM)</strong></td><td>Warm spiced tea before Subhi prayer</td><td>Boarding &amp; Tahfeedh</td></tr>
                  <tr><td><strong>Breakfast (07:00 AM)</strong></td><td>Nutritious millet/maize porridge or tea with fresh accompaniment</td><td>All Boarders &amp; Early Arrivals</td></tr>
                  <tr><td><strong>Mid-Morning Break (10:30 AM)</strong></td><td>Hot sweetened campus porridge for sustained classroom energy</td><td>All Day &amp; Boarding Scholars</td></tr>
                  <tr><td><strong>Hot Lunch (01:30 PM)</strong></td><td>Steaming rice or posho, seasoned beans/beef/g-nut stew, greens &amp; fruit</td><td>All Day &amp; Boarding Scholars</td></tr>
                  <tr><td><strong>Supper (05:45 PM)</strong></td><td>Balanced warm evening meal prior to Maghrib &amp; evening prep</td><td>Boarding &amp; Tahfeedh</td></tr>
                  <tr><td><strong>Ramadhan Special</strong></td><td>Hot pre-dawn Suhoor &amp; dates, fruit, juice &amp; campus Iftar platters</td><td>Fasting Scholars (Term 1 2027)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Three Layers of Campus Safety')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${slIcons.gate}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Controlled Gate Security</h6>
                <p>Walled green compound with 24/7 manned gate logbook and strict authorized-guardian sign-out verification for every learner.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${slIcons.sickbay}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Sickbay &amp; Medication Control</h6>
                <p>Dedicated campus sickbay with Senior Matron triage; prescribed medications are logged securely with written dosage instructions and immediate parent alerts.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${slIcons.fire}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Fire-Safety &amp; Drills</h6>
                <p>Termly hands-on fire-safety instruction, inspected extinguishers, and calm assembly drills across classrooms and dormitories.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 6. /student-parent-handbook  (Exact Honor Code + Live Embedded 2027 Handbook PDF!)
// =========================================================================
data['student-parent-handbook'] = {
  mode: 'rich-html',
  title: 'Student & Parent Handbook & Islamic Honor Code | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-academics.webp', 'Handbook & Honor Code', 'Our shared covenant of Islamic Adab, truthfulness, safety, and Parent-Teacher partnership — alongside the complete printable 2027 Student & Parent Handbook.'),

    // Exact bfc-sl-honor-code.png 2-Col Architecture!
    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1100px;">
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Description of Our Honor Code (Adab)')}</h3></div>
          <div class="col-lg-9">
            <p>At Jiddah Islamic Schools, discipline is never harshness — it is loving, predictable <em>Adab</em> rooted in awe of Allah (SWT) and respect for every human person. Our Honor Code is established so learners take proud personal responsibility for their speech, honesty, worship, and kindness, creating a campus atmosphere free from suspicion, bullying, or dishonesty.</p>
            <p>Every Jiddah scholar is first a servant of Allah, a beloved child of their family, and an ambassador of the Jiddah Family across Wakiso and Uganda.</p>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Scholar Commitments')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:12px;">Every Day, Boarding, and Full-Time Tahfeedh learner upholds five clear commitments:</p>
            <ul class="jbGoldChevList">
              <li><strong>Always Speak the Truth (Sidq):</strong> Be honest and cooperative with teachers, matrons, wardens, and classmates — even when acknowledging a mistake.</li>
              <li><strong>Uphold Academic Integrity (Amanah):</strong> Complete homework, topical tests, IPLE, and UNEB PLE examinations purely through honest personal effort.</li>
              <li><strong>Respect Property &amp; Belongings:</strong> Never take or borrow another scholar’s books, clothing, or items without explicit permission.</li>
              <li><strong>Protect Brotherhood &amp; Sisterhood:</strong> Reject teasing, harsh language, or exclusion; look after younger Nursery and Lower Primary siblings kindly.</li>
              <li><strong>Honour Worship, Uniform &amp; Safety Rules:</strong> Observe five daily prayers, wear full clean school uniform, and respect our Zero-Outside-Snacks and Zero-Personal-Phones policies.</li>
            </ul>
          </div>
        </div>

        <!-- Exact bfc-sl-handbook.png Upgraded with REAL Multi-Page Embedded PDF Viewer! -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('2027 Student & Parent Handbook')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:18px;"><em>Official 2027 Edition · Updated for Term 1 2027 Reporting.</em> Browse the complete handbook directly below or download a printable copy for your family reference:</p>
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Student_and_Parent_Handbook_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/docs/Jiddah_Student_and_Parent_Handbook_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
                  <a href="/docs/Jiddah_Student_and_Parent_Handbook_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download Handbook</a>
                </div>
              </div>
              <iframe src="/docs/Jiddah_Student_and_Parent_Handbook_2027.pdf#view=FitH" title="Jiddah Islamic Schools 2027 Student and Parent Handbook PDF" class="jbPdfFrame" style="height:620px;"></iframe>
            </div>
            <div style="text-align:center;margin-top:24px;">
              <a href="/docs/Jiddah_Student_and_Parent_Handbook_2027.pdf" download class="jbBoardPill jbBoardPill--solid">DOWNLOAD 2027 STUDENT &amp; PARENT HANDBOOK (PDF)</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 7. /spirit-shop  (Official Uniform & Scholastic Store — 4 Crisp Apparel Cards!)
// =========================================================================
data['spirit-shop'] = {
  mode: 'rich-html',
  title: 'Official Uniform & Scholastic Store | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-boarding.webp', 'Uniform & Scholastic Store', 'Every official burnt-orange and forest-green class uniform, all-green boarding weekend outfit, Four Houses sports kit, and Tahfeedh set — fitted directly at our Nsaggu Campus Store.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">
        <div style="text-align:center;margin-bottom:36px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('Official 2027 Apparel & Uniform Collections')}</h3>
          <p style="max-width:740px;margin:0 auto;color:#3A4640;">All school uniforms are tailored to uniform fabric, color, and modesty standards directly through our Campus Uniform Desk so every scholar looks smart and feels proud.</p>
        </div>

        <div class="jbApparelGrid">
          <article class="jbApparelCard">
            <img src="/images/about/card-academics.webp" alt="Boys and girls wearing burnt-orange and forest-green main Jiddah class uniforms" width="1200" height="680" />
            <div class="jbApparelBody">
              <div class="jbApparelHead"><h5>${sc('Main Class Uniform')}</h5><span class="jbBadgePill jbBadgePill--forest">UGX 190,000 Day</span></div>
              <p><strong>Boys:</strong> Burnt-orange collared shirt, forest-green trousers, green-with-orange-stripe (or white) stockings, black leather shoes &amp; white/black prayer cap.<br/><strong>Girls:</strong> Long-sleeve orange top, forest-green dress, forest-green veil with orange edging, stockings &amp; black shoes.</p>
            </div>
          </article>

          <article class="jbApparelCard">
            <img src="/images/about/card-boarding.webp" alt="Jiddah boarding scholars walking across campus courtyard" width="1200" height="680" />
            <div class="jbApparelBody">
              <div class="jbApparelHead"><h5>${sc('Boarding + Weekend Set')}</h5><span class="jbBadgePill jbBadgePill--amber">UGX 240,000 All-In</span></div>
              <p>Includes full main class uniform plus Jiddah’s crisp <strong>all-green boarding weekend wear</strong> (green shirt &amp; green trousers for boys; modest all-green dress &amp; matching veil for girls) for peaceful weekend campus life.</p>
            </div>
          </article>

          <article class="jbApparelCard">
            <img src="/images/about/card-sports.webp" alt="Pupils wearing Four Houses Green, Blue, Red, and Orange athletic kits" width="1200" height="680" />
            <div class="jbApparelBody">
              <div class="jbApparelHead"><h5>${sc('Four Houses CAPE Sportswear')}</h5><span class="jbBadgePill jbBadgePill--forest">4 House Colors</span></div>
              <p>Breathable Green (Jiddah), Blue, Red, or Orange house shirt paired with white-striped track trousers — featuring dedicated <strong>long-sleeve tops and modest skirt-trousers</strong> plus athletic veils for girls.</p>
            </div>
          </article>

          <article class="jbApparelCard">
            <img src="/images/tahfeedh/mutuun-study.webp" alt="Tahfeedh scholars in burnt-orange class kanzus and white kofias" width="1280" height="720" />
            <div class="jbApparelBody">
              <div class="jbApparelHead"><h5>${sc('Full-Time Tahfeedh Set')}</h5><span class="jbBadgePill jbBadgePill--amber">UGX 250,000 Full Set</span></div>
              <p><strong>Boys:</strong> 2 orange class kanzus, 2 white under-trousers &amp; caps, 2 casual tunics, sports set &amp; jacket.<br/><strong>Girls:</strong> 2 orange class dresses, 2 green casual dresses, 2 full jilbabs (white &amp; green) &amp; modest sports set.</p>
            </div>
          </article>
        </div>

        <div class="jbSafetyBox" style="margin-top:42px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;">
          <div style="max-width:680px;">
            <h5><i class="fas fa-store" aria-hidden="true"></i> Nsaggu Campus Uniform &amp; Scholastic Fitting Desk</h5>
            <p>Open <strong>Monday – Saturday, 8:00 AM – 5:00 PM</strong> during reporting weeks and throughout the term. Also stocks official Madiinah Mushafs (UGX 10,000), Pakistan Yasarnah primers (UGX 5,000), 6-book Mutuun sets (UGX 50,000), and optional requirements cash buy-out packs.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="/requirements-and-buy-out" class="jbBoardPill jbBoardPill--solid" style="padding:10px 20px;">REQUIREMENTS &amp; BUY-OUT</a>
            <a href="/contact-us" class="jbBoardPill jbBoardPill--outline" style="padding:10px 18px;">INQUIRE SIZING</a>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

// =========================================================================
// 8. /photo-albums  (Exact bfc-sl-photo-albums.png 4-Col Square Grid + Filter + Lightbox!)
// =========================================================================
const albums = [
  { cat: 'campus', title: 'Nsaggu Campus Welcome & Tours', img: '/images/admissions/tour-family.webp' },
  { cat: 'academics', title: 'Upper Primary Science Discovery', img: '/images/academics/science-lab.webp' },
  { cat: 'academics', title: 'Nursery & ECD Joyful Play', img: '/images/academics/nursery-ecd.webp' },
  { cat: 'academics', title: 'Sunlit Bilingual Library Reading', img: '/images/academics/library-reading.webp' },
  { cat: 'faith', title: 'Girls’ Tahfeedh Qur’an Halqa', img: '/images/tahfeedh/halqa-girls.webp' },
  { cat: 'faith', title: 'Classical Mutuun Study Hall', img: '/images/tahfeedh/mutuun-study.webp' },
  { cat: 'faith', title: 'Campus Masjid Congregation', img: '/images/about/card-faith.webp' },
  { cat: 'sports', title: 'Four Houses Football & Athletics', img: '/images/about/card-sports.webp' },
  { cat: 'sports', title: '2027 Fire-Safety Workshop', img: '/images/student-life/fire-safety.webp' },
  { cat: 'campus', title: 'Spotless Halal Campus Dining', img: '/images/student-life/halal-dining.webp' },
  { cat: 'campus', title: 'Supervised School Van Fleet', img: '/images/admissions/school-van.webp' },
  { cat: 'academics', title: 'ICT & Computer Lab Focus', img: '/images/home/test-1.webp' },
];

data['photo-albums'] = {
  mode: 'rich-html',
  title: 'Campus Photo Albums & Galleries | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'Photo Albums', 'Capturing the joyful classrooms, serene Qur’an circles, Four Houses sports finals, and daily warmth of our Nsaggu campus community.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" data-jb-dept-explorer>
      <div class="contentAreaWrap"><div class="container" style="max-width:1140px;">
        <div style="margin-bottom:28px;">
          <h2 class="jbVisitMainHeading" style="margin-bottom:10px !important;">${sc('Photo Galleries')}</h2>
          <p style="font-size:15.5px;color:#3A4640;max-width:820px;margin-bottom:22px;">Welcome to the Jiddah Islamic Schools Photo Gallery. Click any photograph below to inspect full resolution in our lightbox viewer. For official press or parent portrait requests, email <a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a>.</p>
          <div class="jbDirTabs" role="tablist" aria-label="Filter photo galleries">
            <button type="button" class="jbDirTab active" data-dept-filter="all">All Albums (12)</button>
            <button type="button" class="jbDirTab" data-dept-filter="academics">Academics &amp; STEM</button>
            <button type="button" class="jbDirTab" data-dept-filter="faith">Faith &amp; Tahfeedh</button>
            <button type="button" class="jbDirTab" data-dept-filter="sports">CAPE &amp; Sports</button>
            <button type="button" class="jbDirTab" data-dept-filter="campus">Campus &amp; Dining</button>
          </div>
        </div>

        <div class="jbPhotoAlbumGrid">
          ${albums.map((a) => `
          <a href="${a.img}" class="jbAlbumTile img-popup" data-dept-cat="${a.cat}" data-lightbox-img="${a.img}" title="${a.title}">
            <div class="jbAlbumThumb">
              <img src="${a.img}" alt="${a.title}" width="640" height="640" />
              <span class="jbAlbumZoom" aria-hidden="true"><i class="fas fa-search-plus"></i></span>
            </div>
            <h5>${sc(a.title)}</h5>
          </a>`).join('')}
        </div>
      </div></div>
    </div>`,

    quickMenu(slQuickLinks),
  ],
};

fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Rebuilt ALL 8 Student Life pillar pages cleanly in src/data/subpages.json!');
