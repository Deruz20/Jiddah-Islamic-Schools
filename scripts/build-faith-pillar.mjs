import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const faithQuickLinks = [
  ['/faith', 'Faith &amp; Tarbiyah'],
  ['/salah-and-quran', 'Daily Salah &amp; Adhkar'],
  ['/adab-and-mentoring', 'Prophetic Adab'],
  ['/ramadhan-and-eid', 'Ramadhan &amp; Eid'],
  ['/masjid-endowment', 'Masjid &amp; Waqf'],
  ['/tahfeedh', 'Full-Time Tahfeedh'],
];

const quickMenu = (links = faithQuickLinks) => `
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

const svg = (inner) =>
  `<svg class="jbStudioIllus" viewBox="0 0 96 96" width="90" height="90" fill="none" stroke="#D98E14" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const faithIcons = {
  parentTeachers: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <circle cx="33" cy="34" r="8" fill="#F2B830" fill-opacity="0.16"/>
    <circle cx="63" cy="34" r="8" fill="#F2B830" fill-opacity="0.16"/>
    <path d="M19 67v-5c0-7.5 6.2-13 14-13 5.5 0 10.2 2.8 12.5 7M77 67v-5c0-7.5-6.2-13-14-13-5.5 0-10.2 2.8-12.5 7"/>
    <path d="M48 48s-8-4.5-8-9.5a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 5-8 9.5-8 9.5z" fill="#ffffff"/>
  `),
  birr: svg(`
    <circle cx="48" cy="48" r="40" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M48 20l22 9v16c0 15-9.5 26-22 32-12.5-6-22-17-22-32V29l22-9z" fill="#F2B830" fill-opacity="0.14"/>
    <path d="M48 59s-11-6.5-11-14a6.3 6.3 0 0 1 11-4 6.3 6.3 0 0 1 11 4c0 7.5-11 14-11 14z" fill="#ffffff"/>
  `),
  brotherhood: svg(`
    <rect x="22" y="22" width="52" height="52" rx="4" stroke-opacity="0.35" stroke-width="1.3"/>
    <rect x="22" y="22" width="52" height="52" rx="4" transform="rotate(45 48 48)" fill="#F2B830" fill-opacity="0.13" stroke-width="1.5"/>
    <circle cx="48" cy="48" r="19" fill="#ffffff"/>
    <path d="M38 49l6 6 14-14" stroke-width="2.3"/>
  `),
};

const p = path.resolve('src/data/subpages.json');
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

// =========================================================================
// 1. /faith  (Exact bfc-faith-foley-faith.png Sacred Editorial Masterpiece!)
// =========================================================================
data['faith'] = {
  mode: 'rich-html',
  title: 'Islamic Identity & Tarbiyah | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-faith.webp', 'Faith & Tarbiyah', 'Jiddah Islamic Schools nurtures God-fearing young Muslims grounded in Taqwa, daily congregational Salah, Qur’anic reverence, and living Prophetic Adab.'),

    // Centered Intro Narrative + Masjid Photo Split (Exact Foley-Faith Top Row!)
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width:1100px;">
        <div class="jbFaithIntroGrid">
          <div class="jbFaithIntroCopy">
            <h3>${sc('Scholars Grounded in Taqwa')}</h3>
            <p>At Jiddah Islamic Nursery &amp; Primary School, Islamic identity is never confined to a single classroom period — it is lived joyfully every hour of the day. Our calling is to guide every child to know and love Allah (SWT), honour the Sunnah of Prophet Muhammad (ﷺ), and pursue national academic excellence with humble confidence.</p>
            <p>Childhood is the most treasured season for planting sincere Tawheed, daily prayer habits, respectful speech, and gratitude toward parents. Explore the sacred rhythms that shape life at Nsaggu below.</p>
          </div>
          <div class="jbFaithIntroImg">
            <img src="/images/about/card-faith.webp" alt="Scholars gathered peacefully inside Jiddah sunlit campus Masjid" width="1200" height="680" />
          </div>
        </div>

        <!-- 3 Alternating Hairline-Framed Kicker Editorial Blocks -->
        <div class="jbKickerStack">
          <div class="jbKickerBlock">
            <div class="jbKickerImg"><img src="/images/tahfeedh/halqa-girls.webp" alt="Girls’ Qur’an halqa circle reciting peacefully in the campus masjid" width="1280" height="720" /></div>
            <div class="jbKickerBox">
              <span class="jbKickerLabel">| DAILY SALAH &amp; JUMU’AH |</span>
              <p class="jbKickerGold">Five daily congregational prayers anchor every residential and school day at Jiddah.</p>
              <p>From dawn Subhi prayer at 04:50 AM through Dhuhr, Asr, Maghrib, and Isha, learners walk calmly to our sunlit campus Masjid, learning proper Wudhu, calm Khushu‘ (focus), and Friday Jumu’ah Khutbah etiquette.</p>
              <a href="/salah-and-quran" class="jbBoardPill jbBoardPill--solid" style="padding:9px 22px;margin-top:8px;">DAILY SALAH &amp; ADHKAR</a>
            </div>
          </div>

          <div class="jbKickerBlock jbKickerBlock--reverse">
            <div class="jbKickerImg"><img src="/images/tahfeedh/mutuun-study.webp" alt="Young scholars studying classical Islamic texts and Qur’an" width="1280" height="720" /></div>
            <div class="jbKickerBox">
              <span class="jbKickerLabel">| QUR’AN &amp; ADHKAR |</span>
              <p class="jbKickerGold">Remembrance of Allah opens every morning and closes every evening.</p>
              <p>Every Nursery and Primary scholar recites daily Morning and Evening Adhkar, progresses step-by-step through Yasarnah and Tajweed, and learns authentic Du’as for waking, studying, dining, and gratitude.</p>
              <a href="/tahfeedh" class="jbBoardPill jbBoardPill--solid" style="padding:9px 22px;margin-top:8px;">EXPLORE TAHFEEDH</a>
            </div>
          </div>

          <div class="jbKickerBlock">
            <div class="jbKickerImg"><img src="/images/student-life/halal-dining.webp" alt="Scholars sharing freshly cooked halal meals together in campus dining hall" width="1280" height="720" /></div>
            <div class="jbKickerBox">
              <span class="jbKickerLabel">| RAMADHAN &amp; SUNNAH CARE |</span>
              <p class="jbKickerGold">Voluntary Monday &amp; Thursday fasts and warm Ramadhan campus nights unite our entire family.</p>
              <p>During the blessed month of Ramadhan (expected 8 February – 10 March 2027), our campus kitchen prepares hot pre-dawn Suhoor and nutritious Iftar platters followed by congregational Tarawih and joyful Eid al-Fitr celebrations.</p>
              <a href="/ramadhan-and-eid" class="jbBoardPill jbBoardPill--solid" style="padding:9px 22px;margin-top:8px;">RAMADHAN &amp; EID LIFE</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // 4-Column Scholar Faith Reflection Strip (Exact Foley-Faith 4-Quote Band!)
    `<div class="contentArea contentAreaSmall _bg-gray-light content-style" style="padding:48px 0 !important;">
      <div class="container" style="max-width:1140px;">
        <div class="jbFaithQuotesGrid">
          <blockquote>“My favourite moment at Jiddah is <span class="jbQuoteGold">waking early for Subhi prayer together</span> — the masjid is so calm and peaceful before classes start.”<cite>— Bilal K., Primary 7</cite></blockquote>
          <blockquote>“Learning <span class="jbQuoteGold">Tajweed and Prophetic Adab</span> alongside Mathematics has made me proud of my Islamic identity everywhere I go.”<cite>— Amina N., Class of 2026</cite></blockquote>
          <blockquote>“Breaking fast together on <span class="jbQuoteGold">Ramadhan campus Iftar nights</span> with our teachers and friends feels just like home.”<cite>— Yusuf M., Tahfeedh Wing</cite></blockquote>
          <blockquote>“Our <span class="jbQuoteGold">Parent-Teachers remind us gently</span> to respect our parents, tell the truth, and care for younger Nursery children.”<cite>— Mariam S., Primary 6</cite></blockquote>
        </div>
      </div>
    </div>`,

    // Monumental Vocalized Qur'anic Sanctuary Band (Surah Al-Imran 3:103!)
    ayahBand({
      arabic: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
      trans: 'And hold firmly to the rope of Allah all together and do not become divided.',
      cite: 'Surah Al-Imran · 3:103',
      variant: 'dark',
    }),

    // Overlapping Sadaqah & Waqf Service Feature Block (Exact Foley-Faith Service Callout!)
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1080px;">
        <div class="jbKickerBlock" style="margin-bottom:0;">
          <div class="jbKickerImg"><img src="/images/admissions/tour-family.webp" alt="Headteacher welcoming Muslim family along Nsaggu campus courtyard" width="1280" height="720" /></div>
          <div class="jbKickerBox">
            <span class="jbKickerLabel">| SADAQAH JARIYAH &amp; WAQF |</span>
            <p class="jbKickerGold">Faith expressed through compassion for orphans, scholars, and the House of Allah.</p>
            <p>Through our Orphans Bursary, Young Hafidh sponsorship, and Campus Masjid Endowment, families and well-wishers turn gratitude into lasting Sadaqah Jariyah with full Board accountability.</p>
            <a href="/masjid-endowment" class="jbBoardPill jbBoardPill--solid" style="padding:9px 22px;margin-top:8px;">LEARN MORE</a>
          </div>
        </div>
      </div></div>
    </div>`,

    // Signature Elevated White Sanctuary Card on Soft Gray Backdrop ("The Campus Masjid of Nsaggu" — Exact Foley Chapel Climax!)
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1100px;">
        <div class="jbSanctuarySheet">
          <div class="jbSanctuaryHead">
            <h3>${sc('The Campus Masjid of Nsaggu')}</h3>
            <p>${sc('The Spiritual Heart of Jiddah Islamic Schools')}</p>
          </div>

          <div class="jbSanctuaryRow">
            <div class="jbSanctuaryText">
              <p>Positioned at the heart of our Nsaggu compound, the Jiddah Campus Masjid stands as a daily reminder that every secular lesson, science discovery, and sporting triumph finds its highest meaning in sincere devotion to Allah (SWT).</p>
              <p>Tall arched sunlit windows, spotless green prayer carpets, and quiet ablution bays invite learners of every age — from five-year-old Nursery pupils to senior Tahfeedh Huffadh — into calm reverence five times each day.</p>
            </div>
            <div class="jbSanctuaryPhoto"><img src="/images/about/card-faith.webp" alt="Sunlit arched windows and green prayer carpets inside Jiddah Campus Masjid" width="1200" height="680" /></div>
          </div>

          <div class="jbSanctuaryRow jbSanctuaryRow--rev">
            <div class="jbSanctuaryPhoto"><img src="/images/tahfeedh/halqa-girls.webp" alt="Girls’ Qur’an halqa reciting with wooden rehals inside the sunlit Masjid" width="1280" height="720" /></div>
            <div class="jbSanctuaryText">
              <p>Beyond congregational prayers, the Masjid serves as a living house of sacred knowledge — hosting dawn Hifdh halqas, Friday Jumu’ah sermons tailored to young minds, Ramadhan Tarawih nights, and soulful graduation Du’as.</p>
              <p>Here, learners do not merely study Islam from a textbook — they feel the warmth, discipline, and serenity of belonging to the global Ummah.</p>
            </div>
          </div>

          <div class="jbSanctuaryHeritage">
            <h4>${sc('Living Sacred Rhythms at Nsaggu')}</h4>
            <div class="jbSanctuaryGrid3">
              <div><img src="/images/about/card-faith.webp" alt="Congregational Salah" width="600" height="360" /><span>— FIVE DAILY SALAH —</span><p>Congregational Subhi, Dhuhr, Asr, Maghrib, and Isha led by qualified campus Imams.</p></div>
              <div><img src="/images/tahfeedh/halqa-girls.webp" alt="Qur’an Halqa" width="600" height="360" /><span>— QUR’AN &amp; TAJWEED —</span><p>Daily Yasarnah, Juz Amma, and 30-Juz Full-Time Tahfeedh recitation circles.</p></div>
              <div><img src="/images/about/about-banner.webp" alt="Jumu’ah & Community" width="600" height="360" /><span>— JUMU’AH &amp; EID —</span><p>Youth-centred Friday Khutbahs, Ramadhan Tarawih, and joyful community Eid feasts.</p></div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(faithQuickLinks),
  ],
};

// =========================================================================
// 2. /salah-and-quran  (Prayer Schedule + Embedded Bilingual Daily Adhkar Booklet PDF!)
// =========================================================================
data['salah-and-quran'] = {
  mode: 'rich-html',
  title: 'Daily Salah, Qur’an & Adhkar | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/tahfeedh/halqa-girls.webp', 'Daily Salah, Qur’an & Adhkar', 'Anchoring every scholar’s heart in punctual five daily congregational prayers, authentic Prophetic Adhkar, and calm daily recitation of the Holy Qur’an.'),

    ayahBand({
      arabic: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ ۗ وَلَذِكْرُ اللَّهِ أَكْبَرُ',
      trans: 'Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater.',
      cite: 'Surah Al-Ankabut · 29:45',
      variant: 'dark',
    }),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage" style="padding-top:60px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Five Daily Campus Prayers')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Every scholar learns proper Wudhu etiquette, calm standing in straight rows (<em>Sufuf</em>), and heartfelt Dhikr after Salah inside our Campus Masjid:</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead><tr><th>Prayer / Worship</th><th class="jbNumHead">Campus Schedule</th><th>Spiritual &amp; Educational Practice</th></tr></thead>
                <tbody>
                  <tr><td><strong>Subhi (Fajr) &amp; Morning Adhkar</strong></td><td class="jbNumCell">04:50 AM – 06:10 AM</td><td>Congregational dawn prayer, Morning Adhkar &amp; brief Aqeedah reminder for all boarders &amp; Huffadh</td></tr>
                  <tr><td><strong>Dhuhr (Midday Prayer)</strong></td><td class="jbNumCell">01:00 PM – 01:30 PM</td><td>Full Day &amp; Boarding congregation prior to freshly cooked campus halal lunch</td></tr>
                  <tr><td><strong>Asr (Afternoon Prayer)</strong></td><td class="jbNumCell">04:00 PM – 04:20 PM</td><td>Afternoon congregation transitioning learners cleanly into CAPE sports &amp; Day departures</td></tr>
                  <tr><td><strong>Maghrib &amp; Evening Adhkar</strong></td><td class="jbNumCell">06:30 PM – 07:30 PM</td><td>Evening Prophetic remembrance, sunset prayer &amp; calm transition into evening study prep</td></tr>
                  <tr><td><strong>Isha (Night Prayer)</strong></td><td class="jbNumCell">09:00 PM – 09:30 PM</td><td>Closing congregational prayer, Witr Sunnah encouragement &amp; peaceful bedtime Du’as</td></tr>
                  <tr><td><strong>Friday Jumu’ah Khutbah</strong></td><td class="jbNumCell">Fridays · 01:00 PM</td><td>Inspiring bilingual youth sermon reinforcing honesty, filial kindness, and scholarly ambition</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Exact Prayer-and-Event-Opportunities Centerpiece: Embedded Bilingual Daily Adhkar Booklet PDF! -->
        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Daily Adhkar & Du’as Booklet')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:18px;">Just as we practice daily remembrance on campus, we invite families to keep our printable bilingual <strong>Daily Adhkar &amp; Du’as Pocket Booklet</strong> (with vocalized Arabic, transliteration, and English meaning) at home:</p>
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/docs/Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full Booklet</a>
                  <a href="/docs/Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download Booklet</a>
                </div>
              </div>
              <iframe src="/docs/Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf#view=FitH" title="Jiddah Daily Adhkar and Duas Pocket Booklet PDF" class="jbPdfFrame" style="height:600px;"></iframe>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    quickMenu(faithQuickLinks),
  ],
};

// =========================================================================
// 3. /adab-and-mentoring  (Prophetic Character + Catholic-Corner Monthly Series!)
// =========================================================================
data['adab-and-mentoring'] = {
  mode: 'rich-html',
  title: 'Prophetic Adab & Tarbiyah Mentoring | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/tahfeedh/mutuun-study.webp', 'Prophetic Adab & Mentoring', 'Cultivating noble Islamic character (Akhlaq), loving Parent-Teacher mentorship, filial gratitude, and courageous truthfulness across every grade.'),

    ayahBand({
      arabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ',
      trans: 'Indeed, I was sent only to perfect noble character.',
      cite: 'Prophet Muhammad (ﷺ) · Musnad Ahmad (8952) & Al-Adab al-Mufrad',
      variant: 'parchment',
    }),

    // 3 Studio-Illustrated Tarbiyah Pillars
    `<div class="contentArea contentAreaMedium _bg-white content-style jbWhyBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('How We Nurture Noble Character')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${faithIcons.parentTeachers}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Parent-Teachers Mentorship</h6>
                <p>Educators and matrons correct with gentle wisdom, model dignified Islamic speech, and partner openly with parents whenever a child needs encouragement.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${faithIcons.birr}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Filial Kindness (Birr al-Walidayn)</h6>
                <p>Daily morning assemblies remind scholars to honour mothers and fathers, speak softly at home, and make regular Du’a for their families.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${faithIcons.brotherhood}</div>
                <div class="jbWhyTrackLine" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Zero-Bullying Brotherhood</h6>
                <p>Senior P.6, P.7, and Tahfeedh prefects mentor younger Nursery and Lower Primary learners — building a warm, protective campus family.</p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // Exact bfc-faith-catholic-corner.png Inspired "Tarbiyah Corner: Termly Family Themes & Archive"!
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1060px;">
        <div style="text-align:center;margin-bottom:34px;">
          <h3 class="jbBoardSecTitle" style="margin-bottom:8px !important;">${sc('Jiddah Tarbiyah Corner — Termly Character Themes')}</h3>
          <p style="max-width:740px;margin:0 auto;color:#3A4640;">Each month, our Theology &amp; Mentoring team highlights one Prophetic virtue across morning assemblies, classroom discussions, and home family conversations.</p>
        </div>

        <div class="jbCornerGrid3">
          <article class="jbCornerCard">
            <span class="jbCornerDate">— Term 1 · February 2027 —</span>
            <h5>${sc('Truthfulness & Trust (Sidq & Amanah)')}</h5>
            <p>Helping children understand that honesty in classwork, homework, and speech is the foundation of faith and leadership.</p>
            <a href="/student-parent-handbook" class="jbBoardPill jbBoardPill--solid" style="padding:8px 20px;">HONOR CODE</a>
          </article>
          <article class="jbCornerCard">
            <span class="jbCornerDate">— Term 1 · March 2027 —</span>
            <h5>${sc('Gratitude & Ramadhan Mercy')}</h5>
            <p>Teaching empathy for orphaned and needy neighbours, mindful eating without waste, and joyful sharing during Iftar and Eid.</p>
            <a href="/ramadhan-and-eid" class="jbBoardPill jbBoardPill--solid" style="padding:8px 20px;">RAMADHAN GUIDE</a>
          </article>
          <article class="jbCornerCard">
            <span class="jbCornerDate">— Term 1 · April 2027 —</span>
            <h5>${sc('Respect for Parents & Elders')}</h5>
            <p>Practical Sunnah manners for greeting elders with Salaam, helping joyfully at home during holidays, and lowering the wing of humility.</p>
            <a href="/salah-and-quran" class="jbBoardPill jbBoardPill--solid" style="padding:8px 20px;">DAILY DU’AS PDF</a>
          </article>
        </div>

        <div class="accordion accordionTwo jbGoldRegAcc" style="margin-top:34px;">
          <div class="accordionWrap active">
            <div class="accordionBtn jbGoldAccBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>FAMILY TARBIYAH ARCHIVE — GUIDING SCHOLARS AT HOME</h6></div>
            <div class="accordionContent" style="display:block;">
              <div class="jbCornerArchive">
                <div><strong>— Screen-Free Evenings &amp; Sleep Hygiene —</strong><p>Encourage calm bedtime Adhkar and storybooks instead of late-night phones so children wake refreshed for Subhi prayer and school.</p></div>
                <div><strong>— Encouraging Consistent Salah Without Harshness —</strong><p>Praying Maghrib and Isha together as a household turns worship into a child’s warmest family memory.</p></div>
                <div><strong>— Building Pride in Islamic Modesty —</strong><p>Praise clean uniforms, gentle speech, and dignified posture as expressions of self-respect and gratitude to Allah.</p></div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(faithQuickLinks),
  ],
};

// =========================================================================
// 4. /ramadhan-and-eid  (Term 1 2027 Ramadhan & Eid + Christian-Service Tabbed Card!)
// =========================================================================
data['ramadhan-and-eid'] = {
  mode: 'rich-html',
  title: 'Ramadhan, Iftar & Eid Campus Life | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/student-life/halal-dining.webp', 'Ramadhan, Iftar & Eid Life', 'Experiencing the serenity of Ramadhan 2027 on campus — hot pre-dawn Suhoor, shared halal Iftar platters, Tarawih prayers, and joyful Eid al-Fitr celebrations.'),

    ayahBand({
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
      trans: 'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may attain Taqwa (God-consciousness).',
      cite: 'Surah Al-Baqarah · 2:183',
      variant: 'dark',
    }),

    // Warm Gold Ramadhan 2027 Highlight Strip (Exact bfc-faith-christian-service.png Gold Band!)
    `<div class="jbFamilyGoldBand" style="padding:46px 0;">
      <div class="container jbFamilyGoldInner">
        <p style="font-size:17.5px !important;font-weight:700;margin-bottom:8px !important;">Term 1 2027 Blessed Ramadhan Schedule: Expected Start 8 February 2027 &middot; Eid al-Fitr 10 March 2027</p>
        <p style="font-size:15.5px !important;margin-bottom:22px !important;">Term 1 2027 Ramadhan Campus Care Contribution: <strong>UGX 50,000</strong> (supporting warm Suhoor, dates, fresh fruit, shared campus Iftar, and Eid festivities).</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">
          <a href="/calendar" class="jbWhitePillBtn">VIEW 2027 TERM CALENDAR</a>
          <a href="/masjid-endowment" class="jbWhitePillBtn">SPONSOR A CAMPUS IFTAR</a>
        </div>
      </div>
    </div>`,

    // Exact bfc-faith-christian-service.png 3-Tab Underline Card!
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1040px;">
        <div class="jbUnderlineTabsCard" data-jb-underline-tabs>
          <div class="jbUTabBar" role="tablist" aria-label="Ramadhan and Eid campus life tabs">
            <button type="button" class="jbUTab active" data-utab="programme">TERM 1 RAMADHAN PROGRAMME</button>
            <button type="button" class="jbUTab" data-utab="sunnah">AGE CARE &amp; MON/THU FASTS</button>
            <button type="button" class="jbUTab" data-utab="eid">EID AL-FITR CELEBRATION</button>
          </div>

          <div class="jbUPanel active" data-upanel="programme">
            <h4>How Jiddah Nurtures Fasting Scholars Throughout Ramadhan</h4>
            <ul class="jbGoldChevList">
              <li><strong>Warm Pre-Dawn Suhoor (04:15 AM):</strong> Our campus kitchen serves freshly cooked, hydrating Suhoor meals before Subhi prayer so fasting learners stay energized through morning lessons.</li>
              <li><strong>Gentle Academic Pacing:</strong> Strenuous outdoor athletics pause during peak afternoon hours, replaced by calm Qur’an Khatm recitation circles and reflective Seerah storytelling.</li>
              <li><strong>Shared Sunset Iftar &amp; Tarawih:</strong> Learners break fast together with dates, fresh seasonal fruit, juice, and a full warm meal followed by Maghrib, Isha, and age-appropriate congregational Tarawih prayers.</li>
            </ul>
          </div>

          <div class="jbUPanel" data-upanel="sunnah">
            <h4>Compassionate Age Guidance &amp; Year-Round Sunnah Fasts</h4>
            <p>Islamic mercy guides every decision regarding young children’s health. Nursery and Lower Primary learners are never pressured to fast full days — they enjoy full regular halal meals while learning the beauty of Ramadhan gradually alongside their families’ wishes.</p>
            <p>For older Primary and Full-Time Tahfeedh scholars who are ready to fast, matrons and the campus sickbay monitor hydration closely. Beyond Ramadhan, Jiddah’s kitchen also joyfully prepares Suhoor and Iftar for scholars observing <strong>voluntary Monday and Thursday Sunnah fasts</strong> throughout the school year.</p>
          </div>

          <div class="jbUPanel" data-upanel="eid">
            <h4>Joyful Eid al-Fitr Unity at Nsaggu (Expected 10 March 2027)</h4>
            <p>After thirty days of spiritual discipline, campus resounds with joyful <em>Eid Takbeerat</em>, crisp festive attire, an uplifting Eid Khutbah, special freshly prepared halal pilau and fruit feasts, and joyful scholar Nasheeds — ensuring every Day, Boarding, and Tahfeedh child treasures the sweetness of Islamic celebration.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(faithQuickLinks),
  ],
};

// =========================================================================
// 5. /masjid-endowment  (Exact Christian-Service Monumental Hadith + Tabbed Waqf Matrix + Live PDF!)
// =========================================================================
data['masjid-endowment'] = {
  mode: 'rich-html',
  title: 'Masjid & Waqf Endowment — Sadaqah Jariyah | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-faith.webp', 'Masjid & Waqf Endowment', 'Invest in a legacy of ongoing reward — supporting Jiddah’s Campus Masjid, young Huffadh of the Holy Qur’an, and orphaned scholars with complete institutional transparency.'),

    // Monumental Sahih Muslim 1631 Sadaqah Jariyah Sanctuary Band
    ayahBand({
      arabic: 'إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ',
      trans: 'When a person dies, all their deeds come to an end except three: a continuing charity (Sadaqah Jariyah), beneficial knowledge, or a righteous child who prays for them.',
      cite: 'Prophet Muhammad (ﷺ) · Sahih Muslim (1631)',
      variant: 'parchment',
    }),

    // Warm Gold Action Strip (Exact bfc-faith-christian-service.png Gold Band!)
    `<div class="jbFamilyGoldBand" style="padding:46px 0;">
      <div class="container jbFamilyGoldInner">
        <p style="font-size:16.5px !important;margin-bottom:22px !important;">Every Waqf gift — whether sponsoring an orphan scholar, donating Madiinah Mushafs, hosting a Ramadhan Iftar, or upgrading Masjid facilities — is transparently receipted by our Bursar and Governance Finance Subcommittee.</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">
          <a href="/contact-us" class="jbWhitePillBtn">SPEAK WITH HEADTEACHER &amp; BURSAR</a>
          <a href="/docs/Jiddah_Masjid_and_Waqf_Endowment_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbWhitePillBtn">DOWNLOAD 2027 WAQF PROSPECTUS</a>
        </div>
      </div>
    </div>`,

    // Exact bfc-faith-christian-service.png 3-Tab Underline Card!
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width:1080px;">
        <div class="jbUnderlineTabsCard" data-jb-underline-tabs>
          <div class="jbUTabBar" role="tablist" aria-label="Waqf endowment categories">
            <button type="button" class="jbUTab active" data-utab="funds">WAQF &amp; SPONSORSHIP ALLOCATIONS</button>
            <button type="button" class="jbUTab" data-utab="give">HOW TO CONTRIBUTE (UGANDA &amp; DIASPORA)</button>
            <button type="button" class="jbUTab" data-utab="trust">GOVERNANCE &amp; RECEIPT ACCOUNTABILITY</button>
          </div>

          <div class="jbUPanel active" data-upanel="funds">
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead><tr><th>Endowment Channel</th><th>Direct Scholar &amp; Campus Impact</th><th class="jbNumHead">Indicative Unit</th></tr></thead>
                <tbody>
                  <tr><td><strong>Orphan Scholar Bursary (Kafalah)</strong></td><td>Confidential Day or Boarding tuition, uniforms &amp; balanced halal meals for an orphaned learner</td><td class="jbNumCell">UGX 250k – 750k / term</td></tr>
                  <tr><td><strong>Young Hafidh Sponsorship</strong></td><td>Full-Time Residential Tahfeedh care, 6 classical Mutuun &amp; Madiinah Mushaf</td><td class="jbNumCell">UGX 750,000 / term</td></tr>
                  <tr><td><strong>Mushaf &amp; Mutuun Library Waqf</strong></td><td>Madiinah-printed Holy Qur’an copies (UGX 10k), wooden rehals &amp; 6-book Mutuun sets (UGX 50k)</td><td class="jbNumCell">Any Amount</td></tr>
                  <tr><td><strong>Ramadhan Campus Iftar Night</strong></td><td>Warm Suhoor, dates, fresh fruit &amp; shared campus Iftar platters for fasting boarders</td><td class="jbNumCell">UGX 50,000+</td></tr>
                  <tr><td><strong>Campus Masjid &amp; Solar Upkeep</strong></td><td>Prayer carpets, ablution water systems, solar lighting &amp; peaceful sanctuary maintenance</td><td class="jbNumCell">Any Amount / In-Kind</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="jbUPanel" data-upanel="give">
            <h4>Direct, Verified Channels for Local &amp; Overseas Well-Wishers</h4>
            <ul class="jbGoldChevList">
              <li><strong>In-Person at Nsaggu Campus:</strong> Visit the Headteacher’s Office or School Bursar Monday – Saturday (8:00 AM – 5:00 PM) to tour the Masjid and deliver cash or in-kind Mushaf/carpet donations.</li>
              <li><strong>Direct Telephone Coordination:</strong> Call Headteacher Ustadh Luqman Swaleh Ngobi directly on <strong>+256 745 527 821</strong> or Main Office <strong>+256 705 399 893</strong> / <strong>+256 788 057 499</strong>.</li>
              <li><strong>Diaspora Transfers:</strong> Email <a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a> to receive official verified school bank coordinates and an immediate stamped electronic receipt.</li>
            </ul>
          </div>

          <div class="jbUPanel" data-upanel="trust">
            <h4>Protected Dignity &amp; Institutional Audit Standards</h4>
            <p>All Waqf funds are strictly earmarked for their stated purpose under the oversight of the <strong>Board of Governors Finance &amp; Islamic Identity Subcommittees</strong>. Orphaned bursary scholars are never publicly identified or paraded for photos — protecting every child’s Islamic dignity while providing sponsors transparent financial receipts and anonymized termly progress reports.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // Embedded Live 2027 Waqf Prospectus PDF Viewer
    `<div class="contentArea contentAreaMedium _bg-white content-style jbAffordPage" style="padding-top:52px !important;">
      <div class="contentAreaWrap"><div class="container" style="max-width:1040px;">
        <div class="jbPdfShell">
          <div class="jbPdfBar">
            <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Masjid_and_Waqf_Endowment_2027.pdf</span>
            <div class="jbPdfActions">
              <a href="/docs/Jiddah_Masjid_and_Waqf_Endowment_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
              <a href="/docs/Jiddah_Masjid_and_Waqf_Endowment_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download Prospectus</a>
            </div>
          </div>
          <iframe src="/docs/Jiddah_Masjid_and_Waqf_Endowment_2027.pdf#view=FitH" title="Jiddah 2027 Masjid and Waqf Endowment Prospectus PDF" class="jbPdfFrame" style="height:560px;"></iframe>
        </div>
      </div></div>
    </div>`,

    quickMenu(faithQuickLinks),
  ],
};

fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Rebuilt ALL 5 Faith & Tarbiyah pillar pages cleanly in src/data/subpages.json!');
