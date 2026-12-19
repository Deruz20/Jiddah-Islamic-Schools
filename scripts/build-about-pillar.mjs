import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const quickMenu = (links) => `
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

const aboutQuickLinks = [
  ['/about-jiddah', 'About Jiddah'],
  ['/mission-vision-values', 'Mission &amp; Values'],
  ['/headteachers-welcome', 'The Jiddah Family'],
  ['/board-of-governors', 'Board of Governors'],
  ['/staff-directory', 'Staff Directory'],
  ['/campus-and-facilities', 'Campus &amp; Identity'],
];

const banner = (bg, title, desc = '') => `<div class="mwPageBlock File"><div class="blockContents">
  <div class="pageBanner pageBannerSimple jbAboutSubBanner" style="background: url('${bg}') center 35% no-repeat; background-size: cover !important;">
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

// ---------- 6 Bespoke 92x92 Golden Line-Art SVGs for Mission & Values (Mirrors bfc-mission-belief.png) ----------
const mvIcons = {
  faith: `<svg viewBox="0 0 92 92" width="92" height="92" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="46" cy="46" r="24"/>
    <line x1="46" y1="7" x2="46" y2="16"/><line x1="46" y1="76" x2="46" y2="85"/>
    <line x1="7" y1="46" x2="16" y2="46"/><line x1="76" y1="46" x2="85" y2="46"/>
    <line x1="18" y1="18" x2="25" y2="25"/><line x1="67" y1="67" x2="74" y2="74"/>
    <line x1="74" y1="18" x2="67" y2="25"/><line x1="25" y1="67" x2="18" y2="74"/>
    <path d="M50 32a14 14 0 1 0 0 28 10.5 10.5 0 1 1 0-28z" fill="#E09B18" stroke="none"/>
    <polygon points="56,40 57.5,43.5 61,44 58.2,46.4 59,50 56,48.1 53,50 53.8,46.4 51,44 54.5,43.5" fill="#E09B18" stroke="none"/>
  </svg>`,
  quality: `<svg viewBox="0 0 92 92" width="92" height="92" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polygon points="46,13 70,23 46,33 22,23"/>
    <path d="M32 28v10c0 4 6.3 7 14 7s14-3 14-7V28"/>
    <line x1="46" y1="45" x2="46" y2="78"/>
    <path d="M46 66c-12 0-21-7-21-18 11 0 19 6 21 15"/>
    <path d="M46 60c12 0 21-7 21-18-11 0-19 6-21 15"/>
    <line x1="26" y1="78" x2="66" y2="78"/>
    <path d="M18 36v-12m-4 4 4-4 4 4"/>
    <path d="M74 36v-12m-4 4 4-4 4 4"/>
  </svg>`,
  pathways: `<svg viewBox="0 0 92 92" width="92" height="92" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M46 58V14"/><path d="M38 22l8-8 8 8"/>
    <path d="M46 44C46 31 35 26 22 26"/><path d="M29 19l-7 7 7 7"/>
    <path d="M46 44C46 31 57 26 70 26"/><path d="M63 19l7 7-7 7"/>
    <polygon points="46,56 68,65 46,74 24,65"/>
    <path d="M33 70v8c0 3 5.8 5 13 5s13-2 13-5v-8"/>
  </svg>`,
  talents: `<svg viewBox="0 0 92 92" width="92" height="92" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M34 38a14 14 0 1 1 24 9.5c-2.5 2.5-4 5.5-4 8.5H38c0-3-1.5-6-4-8.5A13.9 13.9 0 0 1 34 38z"/>
    <line x1="39" y1="62" x2="53" y2="62"/>
    <polygon points="46,27 48.2,32.5 54,33 49.5,36.8 50.9,42.5 46,39.4 41.1,42.5 42.5,36.8 38,33 43.8,32.5" fill="#E09B18" stroke="none"/>
    <line x1="46" y1="11" x2="46" y2="16"/><line x1="25" y1="19" x2="29" y2="23"/><line x1="67" y1="19" x2="63" y2="23"/>
    <path d="M18 76V52m-4 4 4-4 4 4"/>
    <path d="M74 76V52m-4 4 4-4 4 4"/>
    <path d="M29 76c0-6 7.5-9 17-9s17 3 17 9"/>
  </svg>`,
  trust: `<svg viewBox="0 0 92 92" width="92" height="92" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M46 14l20 8v15c0 13.5-8.5 24-20 29-11.5-5-20-15.5-20-29V22l20-8z"/>
    <polyline points="37,39 43,45 56,32"/>
    <path d="M16 48v14c0 9 7 16 17 18"/>
    <path d="M76 48v14c0 9-7 16-17 18"/>
    <path d="M24 55v8c0 6 5 11 12 13"/>
    <path d="M68 55v8c0 6-5 11-12 13"/>
  </svg>`,
  together: `<svg viewBox="0 0 92 92" width="92" height="92" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="24" cy="30" r="8"/><circle cx="68" cy="30" r="8"/>
    <path d="M14 74V49c0-5 4-9 10-9h10l6-9"/>
    <path d="M78 74V49c0-5-4-9-10-9H58l-6-9"/>
    <rect x="36" y="16" width="20" height="16" rx="3"/>
    <line x1="46" y1="16" x2="46" y2="32"/>
    <line x1="24" y1="54" x2="24" y2="74"/><line x1="68" y1="54" x2="68" y2="74"/>
  </svg>`,
};

// ---------- Helper for Staff Portrait Monograms (clean emerald/gold executive frames) ----------
const staffCard = ({ name, role, dept, phone, email, photo, initials, category }) => `
<article class="jbStaffCard" data-staff-cat="${category}" data-staff-search="${(name + ' ' + role + ' ' + dept).toLowerCase()}">
  <div class="jbStaffPhoto">
    ${photo
      ? `<img src="${photo}" alt="${name} — ${role}" width="320" height="390" />`
      : `<div class="jbStaffMonogram" aria-hidden="true"><span>${initials}</span><small>${dept}</small></div>`}
  </div>
  <h4 class="jbStaffName">${sc(name)}</h4>
  <p class="jbStaffRole">${role}</p>
  <p class="jbStaffPhone">${phone}</p>
  <a href="mailto:${email}?subject=${encodeURIComponent('Inquiry for ' + role + ' — Jiddah Islamic Schools')}" class="jbStaffEmailBtn">EMAIL</a>
</article>`;

const p = path.resolve('src/data/subpages.json');
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

// =========================================================================
// 1. /mission-vision-values  (Exact bfc-mission-belief.png Architecture)
// =========================================================================
data['mission-vision-values'] = {
  mode: 'rich-html',
  title: 'Mission, Vision & Core Values',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-faith.webp', 'Mission & Values', '“Strive For Life And Here After” — the six pillars guiding every academic, spiritual, and residential decision at Jiddah Islamic Schools.'),

    `<div class="contentArea contentAreaMedium _bg-white content-style jbPillarBand">
      <div class="contentAreaWrap"><div class="container">
        <h3 class="jbPillarsHeading">${sc('Pillars of a Jiddah Islamic Education')}</h3>
        <div class="jbPillarRow">
          <div class="jbPillarCol">
            <div class="jbPillarIcon">${mvIcons.faith}</div>
            <h5>${sc('God Fearing & Islamic Identity')}</h5>
            <p>We are committed to nurturing an authentic Islamic identity grounded in Tawheed, daily five congregational prayers, Qur’an recitation, and prophetic Adab in every classroom and dormitory.</p>
            <span class="jbPillarRule jbPillarRule--left" aria-hidden="true"></span>
          </div>
          <div class="jbPillarCol">
            <div class="jbPillarIcon">${mvIcons.quality}</div>
            <h5>${sc('Quality Education & Safe Environment')}</h5>
            <p>Our educators and matrons are committed to delivering rigorous Ugandan NCDC primary academics within a clean, supervised, zero-outside-snacks environment where every child feels safe and valued.</p>
            <span class="jbPillarRule jbPillarRule--right" aria-hidden="true"></span>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div class="contentArea contentAreaMedium _bg-gray-light content-style jbPillarBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbPillarRow">
          <div class="jbPillarCol">
            <div class="jbPillarIcon">${mvIcons.pathways}</div>
            <h5>${sc('Dual Academic & Tahfeedh Pathways')}</h5>
            <p>Families choose seamlessly between Nursery ECD, Day or Boarding Primary (P.1–P.7 preparing for P.6 IPLE and P.7 UNEB PLE), and our Full-Time 30-Juz Residential Tahfeedh wing.</p>
            <span class="jbPillarRule jbPillarRule--left" aria-hidden="true"></span>
          </div>
          <div class="jbPillarCol">
            <div class="jbPillarIcon">${mvIcons.talents}</div>
            <h5>${sc('Opportunity to Develop Talents')}</h5>
            <p>Through CAPE co-curricular life — Four Houses athletics, swimming, ICT literacy, debate, fire-safety workshops, and Careers Day — every learner discovers confidence and practical self-reliance.</p>
            <span class="jbPillarRule jbPillarRule--right" aria-hidden="true"></span>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div class="contentArea contentAreaMedium _bg-white content-style jbPillarBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbPillarRow">
          <div class="jbPillarCol">
            <div class="jbPillarIcon">${mvIcons.trust}</div>
            <h5>${sc('Transparency, Trust & Pride')}</h5>
            <p>We uphold total transparency in termly circulars, UGX fee schedules, optional requirements buy-out receipts, and open parent communication — cultivating mutual trust and pride across Wakiso and the diaspora.</p>
            <span class="jbPillarRule jbPillarRule--left" aria-hidden="true"></span>
          </div>
          <div class="jbPillarCol">
            <div class="jbPillarIcon">${mvIcons.together}</div>
            <h5>${sc('Parent-Teachers Working Together')}</h5>
            <p>The success of Jiddah Islamic Schools rests on active partnership between parents, educators, matrons, alumni, and governors working hand in hand to raise balanced leaders for this life and the Hereafter.</p>
            <span class="jbPillarRule jbPillarRule--right" aria-hidden="true"></span>
          </div>
        </div>
      </div></div>
    </div>`,

    // Dramatic Dark Mission Band (Exact bfc-mission-belief.png black/gold climax!)
    `<div class="jbMissionClimax">
      <div class="jbMissionClimaxStrip">— THE MISSION OF JIDDAH ISLAMIC SCHOOLS —</div>
      <div class="container jbMissionClimaxBody">
        <p class="jbMissionClimaxQuote">${sc('To ensure that every child’s needs are met by keeping children’s')} <span class="jbGoldEmph">${sc('interest, safety and happiness')}</span> ${sc('central to everything we do.')}</p>
        <p class="jbMissionClimaxSub"><strong>OUR VISION:</strong> To be a leading Islamic nursery and primary institution nurturing God-fearing, academically excellent, and self-reliant citizens. &nbsp;&middot;&nbsp; <strong>MOTTO:</strong> <em>Strive For Life And Here After.</em></p>
      </div>
    </div>`,

    quickMenu(aboutQuickLinks),
  ],
};

// =========================================================================
// 2. /headteachers-welcome  (Exact bfc-foley-family.png "The Jiddah Family")
// =========================================================================
data['headteachers-welcome'] = {
  mode: 'rich-html',
  title: 'Headteacher’s Welcome & The Jiddah Family',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'The Jiddah Family', 'A warm community of Parent-Teachers supporting your child from Early Childhood Nursery through Primary 7 and beyond.'),

    // Signature JIDDAH family wordmark band (mirrors FOLEY family!)
    `<div class="contentArea contentAreaSmall _bg-white content-style jbFamilyWordmarkBand">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbFamilyLockup" aria-label="Jiddah Family">
          <span class="jbFamilyCaps">JIDDAH</span>
          <span class="jbFamilyScript">family</span>
        </div>
        <div class="jbFamilyDots" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      </div></div>
    </div>`,

    // Full-Width Warm Gold Headteacher Welcome Story Band
    `<div class="jbFamilyGoldBand">
      <div class="container jbFamilyGoldInner">
        <p class="jbFamilySalutation">Assalamu Alaikum wa Rahmatullahi wa Barakatuh.</p>
        <p>The phrase “Parent-Teachers” is heard across our Nsaggu corridors every day, and at Jiddah it is never just a slogan. It lives in the teacher who stays after class to walk a pupil through fractions, the matron who ensures every boarder wakes peacefully for Subhi prayer, and the warm greetings families receive at our campus gate each morning.</p>
        <p>We warmly invite you to visit Nsaggu along Nakawuka Road and experience the Jiddah Family for yourself.</p>
        <p class="jbFamilySig">— Ustadh Luqman Swaleh Ngobi, Headteacher &amp; Principal</p>
      </div>
    </div>`,

    // 5 Alternating Framed Photo-and-Copy Blocks (exact bfc-foley-family.png rhythm!)
    `<div class="contentArea contentAreaLarge _bg-white content-style jbFamilyAspects">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectsHead">
          <h4>${sc('A few aspects of The Jiddah Family')}</h4>
          <span class="jbAspectsChevron" aria-hidden="true">&#8964;</span>
        </div>

        <div class="jbAspectBlock">
          <div class="jbAspectImg"><img src="/images/about/card-academics.webp" alt="Jiddah teacher guiding smiling pupils in class" width="1200" height="680" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Parent-Teachers Who Know Every Child')}</h5>
            <p>Our class sizes are intentional, allowing teachers to know every pupil’s academic strengths, personality, and pace of growth. From Nursery phonics to Primary 7 UNEB PLE coaching, no learner is ever just a seat number at Jiddah.</p>
          </div>
        </div>

        <div class="jbAspectBlock jbAspectBlock--reverse">
          <div class="jbAspectImg"><img src="/images/about/card-sports.webp" alt="Pupils in Four Houses sports kits playing football on campus" width="1200" height="680" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Brotherhood, Sisterhood & Four Houses')}</h5>
            <p>Whether cheering for Green (Jiddah), Blue, Red, or Orange House during afternoon athletics, sharing study prep tables, or walking together to Jumu’ah prayers, learners build lifelong friendships rooted in respect and Islamic brotherhood.</p>
          </div>
        </div>

        <div class="jbAspectBlock">
          <div class="jbAspectImg"><img src="/images/about/card-cape.webp" alt="Pupils collaborating on science and geography discovery" width="1200" height="680" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Annual Visitation & Careers Day')}</h5>
            <p>Each term, parents, guardians, and grandparents gather on our Nsaggu lawn to review books, meet teachers face-to-face, and inspire learners during our signature Careers Mentorship Day — celebrating every milestone together.</p>
          </div>
        </div>

        <div class="jbAspectBlock jbAspectBlock--reverse">
          <div class="jbAspectImg"><img src="/images/about/card-faith.webp" alt="Tahfeedh scholars and Ustadh reciting Qur’an in the masjid" width="1200" height="680" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Daily Salah & Shared Ramadhan Blessings')}</h5>
            <p>Faith is woven gently into daily joy: congregational prayers in our sunlit campus masjid, morning Adab circles, and unforgettable Ramadhan campus Iftar platters where boarders and staff break their fast together as one household.</p>
          </div>
        </div>

        <div class="jbAspectBlock">
          <div class="jbAspectImg"><img src="/images/about/card-boarding.webp" alt="Smiling Jiddah boys and girls walking across the Nsaggu courtyard" width="1200" height="680" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Always Part of the Jiddah Family')}</h5>
            <p>Long after Primary 7 graduation or completing 30 Juz of the Holy Qur’an, our alumni return to Nsaggu to mentor younger scholars and share their secondary-school achievements — proving that once you join Jiddah, you belong for life.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // Gold 3-Card Video Perspectives Climax Band (exact bfc-foley-family.png!)
    `<div class="jbFamilyVideoBand">
      <div class="container">
        <h2>${sc('What Does The Jiddah Family Mean To You?')}</h2>
        <div class="jbFamilyVideoGrid">
          <a href="/videos/Perspective_Scholar.mp4" class="jbFamilyVidCard video-popup" data-video-src="/videos/Perspective_Scholar.mp4" data-video-title="Ask Bilal — What Jiddah Family Means" data-video-summary="Bilal shares how teachers, friends, and dormitory mentors make Nsaggu feel like a true second home." style="background-image: url('/images/home/perspective-bilal.webp');">
            <span class="jbFamilyVidPlay"><img src="/images/play-button-large.png" alt="" aria-hidden="true" /></span>
            <span class="jbFamilyVidMeta"><strong>${sc('Ask Bilal')}</strong><span>Primary 7 Scholar</span></span>
          </a>
          <a href="/videos/Perspective_Graduation.mp4" class="jbFamilyVidCard video-popup" data-video-src="/videos/Perspective_Graduation.mp4" data-video-title="Ask Amina — Class of 2026" data-video-summary="Amina reflects on boarding sisterhood, evening prep coaching, and graduation pride at Jiddah." style="background-image: url('/images/home/perspective-amina.webp');">
            <span class="jbFamilyVidPlay"><img src="/images/play-button-large.png" alt="" aria-hidden="true" /></span>
            <span class="jbFamilyVidMeta"><strong>${sc('Ask Amina')}</strong><span>Class of 2026</span></span>
          </a>
          <a href="/videos/Perspective_Campus.mp4" class="jbFamilyVidCard video-popup" data-video-src="/videos/Perspective_Campus.mp4" data-video-title="Ask Ustadh Luqman — Principal & Mentor" data-video-summary="Headteacher Ustadh Luqman explains Jiddah’s Parent-Teachers ethos and child-first residential care." style="background-image: url('/images/home/perspective-ustadh.webp');">
            <span class="jbFamilyVidPlay"><img src="/images/play-button-large.png" alt="" aria-hidden="true" /></span>
            <span class="jbFamilyVidMeta"><strong>${sc('Ask Ustadh Luqman')}</strong><span>Principal &amp; Mentor</span></span>
          </a>
        </div>
      </div>
    </div>`,

    quickMenu(aboutQuickLinks),
  ],
};

// =========================================================================
// 3. /board-of-governors  (Exact bfc-board-of-directors.png + Embedded 6-Page PDF!)
// =========================================================================
data['board-of-governors'] = {
  mode: 'rich-html',
  title: 'Board of Governors & Governance',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'Board of Governors'),

    // Gray-light Intro Statement
    `<div class="contentArea contentAreaSmall _bg-gray-light content-style jbBoardIntro">
      <div class="contentAreaWrap"><div class="container" style="max-width: 960px;">
        <h4>${sc('Jiddah Islamic Schools Board of Governors')}</h4>
        <p>A Board of Governors plays a vital role in the governance, accountability, and strategic direction of our school. As stewards of Jiddah Islamic Schools’ mission and vision, the Board acts as a collective body responsible for guiding educational standards, safeguarding child welfare, overseeing transparent financial management, and strengthening ties across Wakiso, Greater Kampala, and the Ugandan diaspora.</p>
        <p class="jbBoardEst"><em>— Governing Charter &amp; Operations Standards · Nsaggu, Wakiso —</em></p>
      </div></div>
    </div>`,

    // Meet the Board 3-Col Roster + Charter CTA Pills
    `<div class="contentArea contentAreaMedium _bg-white content-style jbBoardMeet">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1040px;">
        <h4 class="jbBoardSecTitle">${sc('Meet the Board')}</h4>
        <div class="jbBoardGrid">
          <div class="jbBoardMember">
            <div class="jbBoardAvatar jbBoardAvatar--crest"><span>BG</span><small>Governance Chair</small></div>
            <strong>Chairperson of the Board</strong>
            <span>Strategic Oversight &amp; Policy</span>
          </div>
          <div class="jbBoardMember">
            <div class="jbBoardAvatar"><img src="/images/about/ethos-portrait.webp" alt="Ustadh Luqman Swaleh Ngobi" width="320" height="360" /></div>
            <strong>Ustadh Luqman Swaleh Ngobi</strong>
            <span>Headteacher &middot; <em>Ex-Officio</em></span>
          </div>
          <div class="jbBoardMember">
            <div class="jbBoardAvatar jbBoardAvatar--crest"><span>IT</span><small>Islamic Affairs</small></div>
            <strong>Sheikh &amp; Tahfeedh Advisor</strong>
            <span>Qur’an &amp; Tarbiyah Standards</span>
          </div>
          <div class="jbBoardMember">
            <div class="jbBoardAvatar jbBoardAvatar--crest"><span>FA</span><small>Finance &amp; Audit</small></div>
            <strong>Treasurer &amp; Finance Lead</strong>
            <span>Bursar Audit &amp; Fee Transparency</span>
          </div>
          <div class="jbBoardMember">
            <div class="jbBoardAvatar jbBoardAvatar--crest"><span>AI</span><small>Academics</small></div>
            <strong>Academic Standards Representative</strong>
            <span>NCDC, PLE &amp; IPLE Excellence</span>
          </div>
          <div class="jbBoardMember">
            <div class="jbBoardAvatar jbBoardAvatar--crest"><span>PR</span><small>PTA Liaison</small></div>
            <strong>Parents &amp; Welfare Representative</strong>
            <span>Boarding Care &amp; Community Voice</span>
          </div>
        </div>

        <div class="jbBoardCtaStack">
          <a href="#board-charter-pdf" class="jbBoardPill jbBoardPill--solid">JIDDAH BOARD OF GOVERNORS CHARTER, BYLAWS &amp; POLICIES</a>
          <a href="/calendar" class="jbBoardPill jbBoardPill--outline">TERMLY GOVERNANCE &amp; VISITATION CALENDAR</a>
        </div>
      </div></div>
    </div>`,

    // Matte Charcoal Accreditation Alignment Strip
    `<div class="jbBoardAlignBand">
      <div class="container" style="max-width: 820px; text-align: center;">
        <p>The Jiddah Islamic Schools Board of Governors aligns school operations with Uganda’s Ministry of Education &amp; Sports (MoES), UNEB, and the Uganda Muslim Education Association (UMEA).</p>
        <a href="/mission-vision-values" class="jbBoardPill jbBoardPill--solid">OUR MISSION &amp; INSTITUTIONAL STANDARDS</a>
      </div>
    </div>`,

    // 7 Standing Subcommittees (4-col Row 1 + 3-col Row 2 — exact bfc-board-of-directors.png!)
    `<div class="contentArea contentAreaMedium _bg-white content-style jbBoardCommittees">
      <div class="contentAreaWrap"><div class="container">
        <h4 class="jbBoardSecTitle">${sc('Board of Governors Subcommittees')}</h4>
        <div class="jbSubcomGrid jbSubcomGrid--4">
          <div class="jbSubcomCard">
            <h6>Islamic Identity &amp; Tahfeedh</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Safeguards daily Salah, Arabic instruction, six classical Mutuun, and 30-Juz Full-Time Tahfeedh rigor.</li>
              <li><strong>Purpose:</strong> Ensures every policy honours Qur’anic reverence, Ramadhan care, and dignified Islamic Adab.</li>
            </ul>
          </div>
          <div class="jbSubcomCard">
            <h6>Finance &amp; Bursar Audit</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Reviews termly budgets, itemized UGX fee circulars, and optional requirements cash buy-out receipts.</li>
              <li><strong>Purpose:</strong> Protects family affordability, financial transparency, and Orphans Bursary stewardship.</li>
            </ul>
          </div>
          <div class="jbSubcomCard">
            <h6>Campus Grounds &amp; Safety</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Oversees classroom upkeep, dormitory ventilation, halal kitchen hygiene, clean water, and fire-safety drills.</li>
              <li><strong>Purpose:</strong> Maintains a secure, welcoming Nsaggu environment with verified gate access protocols.</li>
            </ul>
          </div>
          <div class="jbSubcomCard">
            <h6>Admissions &amp; Welfare</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Reviews Nursery, Primary, and Tahfeedh admissions fairness, matron ratios, and zero-outside-snacks nutrition.</li>
              <li><strong>Purpose:</strong> Guarantees smooth orientation for Wakiso, Kampala, and diaspora transfer families.</li>
            </ul>
          </div>
        </div>

        <div class="jbSubcomGrid jbSubcomGrid--3">
          <div class="jbSubcomCard">
            <h6>Academic Integrity (PLE &amp; IPLE)</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Tracks NCDC syllabus coverage, Primary 6 IPLE preparation, Primary 7 UNEB PLE performance, and ICT growth.</li>
              <li><strong>Purpose:</strong> Ensures our teachers receive continuous training and every pupil gets targeted prep coaching.</li>
            </ul>
          </div>
          <div class="jbSubcomCard">
            <h6>Parent &amp; Diaspora Engagement</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Coordinates Annual Visitation &amp; Careers Day, parent feedback forums, and alumni mentorship ties.</li>
              <li><strong>Purpose:</strong> Keeps local and overseas guardians actively informed and connected throughout each term.</li>
            </ul>
          </div>
          <div class="jbSubcomCard">
            <h6>CAPE &amp; Sports Development</h6>
            <a href="/contact-us" class="jbSubcomLink">Contact Subcommittee</a>
            <ul>
              <li><strong>Focus:</strong> Guides Four Houses athletics (Blue, Green, Red, Orange), swimming instruction, and practical life skills.</li>
              <li><strong>Purpose:</strong> Promotes physical vitality, teamwork, and joyful recreation alongside academic discipline.</li>
            </ul>
          </div>
        </div>
      </div></div>
    </div>`,

    // Application & Membership Accordions (4 interactive accordions matching bfc-board-of-directors.png!)
    `<div class="contentArea contentAreaSmall _bg-gray-light content-style jbBoardAccordions">
      <div class="contentAreaWrap"><div class="container" style="max-width: 980px;">
        <h4 class="jbBoardSecTitle">${sc('Board of Governors Application and Membership')}</h4>
        <p style="margin-bottom: 24px;">Jiddah Islamic Schools welcomes dedicated community leaders, educators, and professionals committed to advancing Islamic primary education in Uganda. Prospective governors may review the standards below and submit expressions of interest via <a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a>.</p>
        <div class="accordion accordionTwo accordionGroup">
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>MEMBERSHIP REQUIREMENTS</h6></div>
            <div class="accordionContent _bg-white"><p>Governors demonstrate strong Islamic character, commitment to child safeguarding, attendance at quarterly Board meetings at Nsaggu Campus, and active service on at least one standing subcommittee.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>APPLICATION AND APPROVAL</h6></div>
            <div class="accordionContent _bg-white"><p>Candidates submit a brief biography and area of expertise (education, finance, law, health, engineering, or Islamic scholarship) to the Governance Desk for vetting and formal appointment.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>MEMBERS ELIGIBLE AND SOUGHT</h6></div>
            <div class="accordionContent _bg-white"><p>Current and alumni parents, Ugandan educators, Islamic scholars, accountants, healthcare professionals, and community builders passionate about raising confident young Muslims.</p></div>
          </div>
          <div class="accordionWrap">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>SAFEGUARDING &amp; CONFLICT OF INTEREST</h6></div>
            <div class="accordionContent _bg-white"><p>All Board members adhere to Jiddah’s Child Protection Code and sign an annual conflict-of-interest disclosure covering school procurement, transport, and bursary decisions.</p></div>
          </div>
        </div>
      </div></div>
    </div>`,

    // REAL EMBEDDED PDF VIEWER (Exact User Screenshot #1 Match!)
    `<div id="board-charter-pdf" class="contentArea contentAreaMedium _bg-white content-style jbPdfEmbedBand">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1040px;">
        <div class="jbPdfShell">
          <div class="jbPdfBar">
            <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Board_of_Governors_Charter_2027.pdf</span>
            <div class="jbPdfActions">
              <a href="/docs/Jiddah_Board_of_Governors_Charter_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
              <a href="/docs/Jiddah_Board_of_Governors_Charter_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download Charter</a>
            </div>
          </div>
          <iframe src="/docs/Jiddah_Board_of_Governors_Charter_2027.pdf#view=FitH" title="Jiddah Islamic Schools Board of Governors Charter and Operations Guidelines PDF" class="jbPdfFrame"></iframe>
        </div>
      </div></div>
    </div>`,

    quickMenu(aboutQuickLinks),
  ],
};

// =========================================================================
// 4. /staff-directory  (Exact bfc-staff-directory.png 4-Column Portrait Cards!)
// =========================================================================
const adminStaff = [
  { name: 'Ustadh Luqman Swaleh Ngobi', role: 'Headteacher &amp; Principal', dept: 'Administration', phone: '+256 745 527 821', email: 'info@jiddahislamicschools.ac.ug', photo: '/images/about/ethos-portrait.webp', initials: 'LN', category: 'admin' },
  { name: 'Deputy Headteacher — Academics', role: 'Director of Studies (NCDC &amp; PLE)', dept: 'Administration', phone: '+256 705 399 893', email: 'academics@jiddahislamicschools.ac.ug', initials: 'DS', category: 'admin' },
  { name: 'School Bursar & Accounts', role: 'Fees, Buy-Out &amp; Bursaries', dept: 'Finance Office', phone: '+256 788 057 499', email: 'bursar@jiddahislamicschools.ac.ug', initials: 'BA', category: 'admin' },
  { name: 'Director of Tahfeedh & Theology', role: '30-Juz Qur’an &amp; Mutuun Lead', dept: 'Tahfeedh Wing', phone: '+256 705 399 893', email: 'tahfeedh@jiddahislamicschools.ac.ug', initials: 'DT', category: 'admin' },
];

const facultyStaff = [
  { name: 'Upper Primary Candidate Lead', role: 'Primary 6 IPLE &amp; Primary 7 PLE', dept: 'Upper Primary', phone: '+256 705 399 893', email: 'academics@jiddahislamicschools.ac.ug', initials: 'UP', category: 'faculty' },
  { name: 'Mathematics & Science Lead', role: 'NCDC STEM &amp; Practical Labs', dept: 'Sciences', phone: '+256 705 399 893', email: 'academics@jiddahislamicschools.ac.ug', initials: 'MS', category: 'faculty' },
  { name: 'English & Literacy Coordinator', role: 'Reading, Debate &amp; Composition', dept: 'Languages', phone: '+256 705 399 893', email: 'academics@jiddahislamicschools.ac.ug', initials: 'EL', category: 'faculty' },
  { name: 'Lower Primary Lead (P.1–P.4)', role: 'Foundational Numeracy &amp; Adab', dept: 'Lower Primary', phone: '+256 705 399 893', email: 'academics@jiddahislamicschools.ac.ug', initials: 'LP', category: 'faculty' },
  { name: 'Early Childhood (ECD) Head', role: 'Baby, Middle &amp; Top Class Nursery', dept: 'Nursery ECD', phone: '+256 705 399 893', email: 'admissions@jiddahislamicschools.ac.ug', initials: 'EC', category: 'faculty' },
  { name: 'Senior Tahfeedh Ustadh', role: 'Hifdh, Tajweed &amp; Daily Muraja’ah', dept: 'Tahfeedh', phone: '+256 745 527 821', email: 'tahfeedh@jiddahislamicschools.ac.ug', initials: 'TU', category: 'tahfeedh' },
  { name: 'Arabic & Islamic Theology Lead', role: 'Fiqh, Aqeedah &amp; Classical Mutuun', dept: 'Theology', phone: '+256 705 399 893', email: 'tahfeedh@jiddahislamicschools.ac.ug', initials: 'AT', category: 'tahfeedh' },
  { name: 'ICT & Computer Lab Instructor', role: 'Digital Literacy &amp; Library Studies', dept: 'ICT &amp; Library', phone: '+256 705 399 893', email: 'academics@jiddahislamicschools.ac.ug', initials: 'IC', category: 'faculty' },
];

const supportStaff = [
  { name: 'Admissions & Parent Registrar', role: 'Interviews, Transfers &amp; Records', dept: 'Admissions', phone: '+256 705 399 893', email: 'admissions@jiddahislamicschools.ac.ug', initials: 'AR', category: 'support' },
  { name: 'Senior Boarding Matron', role: 'Girls’ Dormitory &amp; Pastoral Care', dept: 'Boarding Care', phone: '+256 745 527 821', email: 'welfare@jiddahislamicschools.ac.ug', initials: 'BM', category: 'support' },
  { name: 'Boys’ Boarding Warden', role: '04:00 AM–10:00 PM Supervision', dept: 'Boarding Care', phone: '+256 745 527 821', email: 'welfare@jiddahislamicschools.ac.ug', initials: 'BW', category: 'support' },
  { name: 'CAPE & Four Houses Coordinator', role: 'Football, Netball, Swimming &amp; Safety', dept: 'Athletics &amp; CAPE', phone: '+256 788 057 499', email: 'sports@jiddahislamicschools.ac.ug', initials: 'CP', category: 'support' },
  { name: 'Campus Sickbay & Nutrition Lead', role: 'Halal Kitchen &amp; Learner Health', dept: 'Health &amp; Meals', phone: '+256 788 057 499', email: 'welfare@jiddahislamicschools.ac.ug', initials: 'SN', category: 'support' },
  { name: 'School Transport Coordinator', role: 'Wakiso, Kampala &amp; Entebbe Routes', dept: 'Transport', phone: '+256 788 057 499', email: 'transport@jiddahislamicschools.ac.ug', initials: 'TC', category: 'support' },
];

data['staff-directory'] = {
  mode: 'rich-html',
  title: 'Leadership & Staff Directory',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-academics.webp', 'Staff Directory', 'Meet our dedicated school administrators, academic faculty, Tahfeedh mentors, and residential care team at Nsaggu Campus.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbStaffDirPage" data-jb-staff-dir>
      <div class="contentAreaWrap"><div class="container">
        <div class="jbDirControls">
          <div class="jbDirTabs" role="tablist" aria-label="Filter staff by department">
            <button type="button" class="jbDirTab active" data-staff-filter="all">All Staff (18)</button>
            <button type="button" class="jbDirTab" data-staff-filter="admin">School Administrators</button>
            <button type="button" class="jbDirTab" data-staff-filter="faculty">Academic Faculty</button>
            <button type="button" class="jbDirTab" data-staff-filter="tahfeedh">Tahfeedh &amp; Theology</button>
            <button type="button" class="jbDirTab" data-staff-filter="support">Boarding &amp; Support</button>
          </div>
          <div class="jbDirSearchWrap">
            <i class="fas fa-search" aria-hidden="true"></i>
            <input type="search" data-staff-query placeholder="Search by role, department, or office…" aria-label="Search staff directory" />
          </div>
        </div>

        <section class="jbStaffGroup" data-staff-group>
          <h3 class="jbStaffGroupTitle">${sc('School Administrators')}</h3>
          <div class="jbStaffGrid">${adminStaff.map(staffCard).join('')}</div>
        </section>

        <section class="jbStaffGroup" data-staff-group>
          <h3 class="jbStaffGroupTitle">${sc('Academic & Tahfeedh Faculty')}</h3>
          <div class="jbStaffGrid">${facultyStaff.map(staffCard).join('')}</div>
        </section>

        <section class="jbStaffGroup" data-staff-group>
          <h3 class="jbStaffGroupTitle">${sc('Boarding & Support Staff')}</h3>
          <div class="jbStaffGrid">${supportStaff.map(staffCard).join('')}</div>
        </section>

        <p class="jbDirNote"><em>Note: Individual teacher biographies and updated 2027 portraits are maintained by the Main Office. Reach any department directly via <a href="tel:+256705399893">+256 705 399 893</a> or <a href="/contact-us">Contact Us</a>.</em></p>
      </div></div>
    </div>`,

    quickMenu(aboutQuickLinks),
  ],
};

// =========================================================================
// 5. /campus-and-facilities  (Campus Showcase + Exact bfc-visual-guidelines.png!)
// =========================================================================
data['campus-and-facilities'] = {
  mode: 'rich-html',
  title: 'Campus, Facilities & Visual Guidelines',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'Campus & Visual Identity', 'Explore our sunlit learning spaces along Nakawuka Road in Nsaggu alongside Jiddah Islamic Schools’ official crest, color palette, and brand guidelines.'),

    // 3-Column Intro + CTA (exact bfc-visual-guidelines.png top band!)
    `<div class="contentArea contentAreaMedium _bg-white content-style jbBrandIntro">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1020px; text-align: center;">
        <h3 class="jbBrandHeadline">${sc('A Campus & Brand Built for Excellence, Faith and Pride')}</h3>
        <div class="jbBrandThreeCols">
          <p>Purpose-built in tranquil Nsaggu along Nakawuka Road, our campus balances airy sunlit classrooms, a serene masjid hall, safe dormitories, and open green pitches.</p>
          <p>All Jiddah Islamic Schools crests, colors, and uniform marks are maintained under clear visual standards so circulars, signage, and apparel stay unified and dignified.</p>
          <p>For campus tours, press imagery, or official branding inquiries, please reach our Main Office at <a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a>.</p>
        </div>
        <div style="margin-top: 28px; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center;">
          <a href="/visit-jiddah" class="jbBoardPill jbBoardPill--solid">PLAN A CAMPUS TOUR</a>
          <a href="/docs/Jiddah_Visual_Brand_Guidelines_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline">JIDDAH BRANDING STANDARDS (PDF)</a>
        </div>
      </div></div>
    </div>`,

    // Matte Charcoal Banner + 6 Real Campus Facility Photo Cards
    `<div class="jbCharcoalStripe"><h3>${sc('Campus Facilities at Nsaggu')}</h3></div>`,
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbFacilityGrid">
          <article class="jbFacilityCard">
            <img src="/images/about/card-academics.webp" alt="Primary classrooms at Jiddah" width="1200" height="680" />
            <div class="jbFacilityBody"><h5>${sc('Bright Primary & ECD Classrooms')}</h5><p>Well-ventilated classrooms with focused pupil-to-teacher ratios across Baby Class through Primary 7 candidate rooms.</p></div>
          </article>
          <article class="jbFacilityCard">
            <img src="/images/home/test-1.webp" alt="ICT and Computer Lab" width="1000" height="750" />
            <div class="jbFacilityBody"><h5>${sc('ICT & Computer Lab')}</h5><p>Dedicated desktop workstations introducing learners to typing, digital research, and foundational computing skills.</p></div>
          </article>
          <article class="jbFacilityCard">
            <img src="/images/about/card-faith.webp" alt="Campus Masjid and Tahfeedh Hall" width="1200" height="680" />
            <div class="jbFacilityBody"><h5>${sc('Campus Masjid & Tahfeedh Hall')}</h5><p>Sunlit carpeted prayer and memorization hall hosting five daily Salah, Jumu’ah Khutbah, and 30-Juz Qur’an halqahs.</p></div>
          </article>
          <article class="jbFacilityCard">
            <img src="/images/about/card-boarding.webp" alt="Sunlit courtyard and boarding wings" width="1200" height="680" />
            <div class="jbFacilityBody"><h5>${sc('Courtyard & Boarding Wings')}</h5><p>Separate supervised boys’ and girls’ dormitories, clean halal dining kitchen, sickbay, and controlled-access campus gate.</p></div>
          </article>
          <article class="jbFacilityCard">
            <img src="/images/about/card-sports.webp" alt="Green sports pitch" width="1200" height="680" />
            <div class="jbFacilityBody"><h5>${sc('Four-Houses Sports Pitch')}</h5><p>Lush green field for football, netball, track athletics, and fire-safety drills across Green, Blue, Red, and Orange Houses.</p></div>
          </article>
          <article class="jbFacilityCard">
            <img src="/images/about/card-cape.webp" alt="Science and library discovery" width="1200" height="680" />
            <div class="jbFacilityBody"><h5>${sc('Science, Library & CAPE Spaces')}</h5><p>Hands-on discovery tables, storybooks, Arabic/English readers, and debate circles nurturing curiosity beyond textbooks.</p></div>
          </article>
        </div>
      </div></div>
    </div>`,

    // Matte Charcoal Banner + Logos (Exact bfc-visual-guidelines.png!)
    `<div class="jbCharcoalStripe"><h3>${sc('Official Logos')}</h3></div>`,
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1020px;">
        <div class="jbLogoShowcaseGrid">
          <div class="jbLogoTile">
            <div class="jbLogoPreview"><img src="/brand/jiddah-crest.svg" alt="Jiddah Royal Shield Crest" width="98" height="118" /></div>
            <h5>${sc('Royal Shield Crest')}</h5>
            <p>Primary heraldic seal for uniform pockets, graduation certificates, campus gates, and official reports.</p>
          </div>
          <div class="jbLogoTile">
            <div class="jbLogoPreview jbLogoPreview--lockup">
              <img src="/brand/jiddah-crest.svg" alt="" width="52" height="64" />
              <div class="jbLogoLockupDivider" aria-hidden="true"></div>
              <div class="jbLogoLockupText"><strong>JIDDAH</strong><span>ISLAMIC SCHOOLS</span><small>NURSERY · PRIMARY · TAHFEEDH</small></div>
            </div>
            <h5>${sc('Primary Coat-of-Arms Lockup')}</h5>
            <p>Preferred institutional lockup for letterheads, termly circulars, digital headers, and official publications.</p>
          </div>
          <div class="jbLogoTile">
            <div class="jbLogoPreview jbLogoPreview--dark">
              <img src="/brand/jiddah-crest-light.svg" alt="Jiddah Crest on Dark Emerald" width="96" height="116" />
            </div>
            <h5>${sc('Dark-Field Apparel Mark')}</h5>
            <p>Ivory-and-emerald two-tone crest specification for dark forest-green sweaters, blazers, photo heroes, and banners.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    // Matte Charcoal Banner + Color Palette Swatches (Exact bfc-visual-guidelines.png!)
    `<div class="jbCharcoalStripe"><h3>${sc('Color Palette')}</h3></div>`,
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1080px;">
        <div class="jbPaletteRow">
          <div class="jbPaletteIntro">
            <p>The Jiddah Islamic Schools color palette reflects spiritual serenity, vibrant primary-school energy, and dignified academic honour.</p>
            <p>Dedicated Four-Houses athletic colors (Green, Blue, Red, Orange) appear strictly on CAPE sports kits and house banners.</p>
          </div>
          <div class="jbSwatchesGrid">
            <div class="jbSwatch">
              <div class="jbSwatchChip" style="background: #0F2E20;"></div>
              <strong>Deep Forest</strong>
              <span>HEX #0F2E20<br/>RGB 15, 46, 32<br/>Structural &amp; Ink</span>
            </div>
            <div class="jbSwatch">
              <div class="jbSwatchChip" style="background: #0B6E3B;"></div>
              <strong>Jiddah Emerald</strong>
              <span>HEX #0B6E3B<br/>RGB 11, 110, 59<br/>Crest &amp; Uniform</span>
            </div>
            <div class="jbSwatch">
              <div class="jbSwatchChip" style="background: #E57217;"></div>
              <strong>Uniform Orange</strong>
              <span>HEX #E57217<br/>RGB 229, 114, 23<br/>Action &amp; Energy</span>
            </div>
            <div class="jbSwatch">
              <div class="jbSwatchChip" style="background: #F2B830;"></div>
              <strong>Honor Gold</strong>
              <span>HEX #F2B830<br/>RGB 242, 184, 48<br/>Distinction Accent</span>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    // Gold Inquiries Strip + Available Downloads (Exact bfc-visual-guidelines.png!)
    `<div class="jbGoldInquiryStrip">
      <div class="container">For official signage, print circular artwork, or press logo requests, please contact <strong>info@jiddahislamicschools.ac.ug</strong>.</div>
    </div>`,
    `<div class="contentArea contentAreaMedium _bg-white content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1040px;">
        <div class="jbDownloadsLayout">
          <div class="jbDownloadsHead"><h4>${sc('Available Downloads')}</h4></div>
          <div class="jbDownloadsMain">
            <p>Official logos and standards documents are provided for authorized school communications and parent/partner use and must remain unaltered in color and proportion.</p>
            <div class="jbDownloadRows">
              <div class="jbDownloadRow"><span>Jiddah Royal Shield Crest (Vector SVG)</span><a href="/brand/jiddah-crest.svg" download="Jiddah_Crest_Royal.svg">Download File</a></div>
              <div class="jbDownloadRow"><span>Jiddah Dark-Field &amp; Apparel Crest (Vector SVG)</span><a href="/brand/jiddah-crest-light.svg" download="Jiddah_Crest_Dark_Field.svg">Download File</a></div>
              <div class="jbDownloadRow"><span>Jiddah Brand &amp; Uniform Visual Standards 2027 (PDF)</span><a href="/docs/Jiddah_Visual_Brand_Guidelines_2027.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>Board of Governors Charter &amp; Operations Guidelines 2027 (PDF)</span><a href="/docs/Jiddah_Board_of_Governors_Charter_2027.pdf" download>Download File</a></div>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(aboutQuickLinks),
  ],
};

// =========================================================================
// 6. /community-events  (Exact bfc-community-events.png 5 Photo Cards + Warm Support Panel!)
// =========================================================================
data['community-events'] = {
  mode: 'rich-html',
  title: 'Community Events & Support',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-sports.webp', 'Community & Events', 'Gathering Jiddah families, alumni, and neighbours across Wakiso and Kampala for faith, sports, mentorship, and celebration.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbEventsSection">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Our Events')}</h3></div>
          <div class="col-lg-9">
            <div class="jbEventCardsTop">
              <a href="/visitation-day" class="jbEventPhotoCard" style="background-image: url('/images/about/card-cape.webp');">
                <div class="jbEventPhotoInner">
                  <h5>${sc('Annual Visitation & Careers Day')}</h5>
                  <span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span>
                </div>
              </a>
              <a href="/ramadhan-and-eid" class="jbEventPhotoCard" style="background-image: url('/images/about/card-faith.webp');">
                <div class="jbEventPhotoInner">
                  <h5>${sc('Ramadhan Iftar & Eid Feast')}</h5>
                  <span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span>
                </div>
              </a>
              <a href="/cape-and-sports" class="jbEventPhotoCard" style="background-image: url('/images/about/card-sports.webp');">
                <div class="jbEventPhotoInner">
                  <h5>${sc('Four-Houses Sports Finals')}</h5>
                  <span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span>
                </div>
              </a>
            </div>
            <div class="jbEventCardsBottom">
              <a href="/photo-albums" class="jbEventPhotoCard" style="background-image: url('/images/home/test-3.webp');">
                <div class="jbEventPhotoInner">
                  <h5>${sc('Top Class & P.7 Graduation')}</h5>
                  <span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span>
                </div>
              </a>
              <a href="/visit-jiddah" class="jbEventPhotoCard" style="background-image: url('/images/about/card-boarding.webp');">
                <div class="jbEventPhotoInner">
                  <h5>${sc('Term 1 Admissions Open Days')}</h5>
                  <span class="jbEventExploreBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> EXPLORE</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div class="row" style="margin-top: 72px;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Ways to Support')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom: 22px; color: #36413C;">There are meaningful ways for families, alumni, and well-wishers to partner with Jiddah Islamic Schools throughout the year.</p>
            <div class="jbSupportCreamBox">
              <h5>${sc('Orphans & Needy Scholars Bursary')}</h5>
              <p>Every term, compassionate community members help sponsor tuition, uniforms, and boarding requirements for bright orphaned and vulnerable Muslim learners. Learn more on our <a href="/orphans-bursary">Orphans Bursary page</a>.</p>

              <h5>${sc('Campus Masjid & Tahfeedh Sadaqah Jariyah')}</h5>
              <p>Support Mushaf copies, wooden rehals, prayer carpets, and residential care for young Huffadh memorizing the 30 Juz of the Holy Qur’an through our <a href="/masjid-endowment">Masjid &amp; Tahfeedh Endowment</a>.</p>

              <h5>${sc('Parent Volunteering & Careers Mentorship')}</h5>
              <p>Doctors, engineers, Islamic scholars, teachers, and entrepreneurs in our parent community regularly volunteer to speak at Careers Day and mentor Upper Primary learners. Reach the Main Office on <strong>+256 705 399 893</strong> or <a href="/contact-us">sign up online</a>.</p>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu([
      ['/calendar', 'Full 2027 Calendar'],
      ['/orphans-bursary', 'Orphans Bursary'],
      ['/masjid-endowment', 'Masjid Endowment'],
      ['/visitation-day', 'Visitation Day'],
      ['/support', 'Support Jiddah'],
    ]),
  ],
};

// =========================================================================
// 7. /news  (Exact bfc-news.png Horizontal Editorial Articles + Category Filter!)
// =========================================================================
data['news'] = {
  mode: 'rich-html',
  title: 'News and Updates',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-cape.webp', 'News and Updates', 'Official Term 1 2027 circulars, academic milestones, Ramadhan notices, and CAPE highlights from Nsaggu Campus.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbNewsPage" data-jb-news>
      <div class="contentAreaWrap"><div class="container" style="max-width: 1080px;">
        <div class="jbNewsFilterBar" role="tablist" aria-label="Filter news by topic">
          <button type="button" class="jbDirTab active" data-news-filter="all">All Updates</button>
          <button type="button" class="jbDirTab" data-news-filter="admissions">Admissions &amp; Fees</button>
          <button type="button" class="jbDirTab" data-news-filter="academics">Academics &amp; PLE</button>
          <button type="button" class="jbDirTab" data-news-filter="faith">Faith &amp; Ramadhan</button>
          <button type="button" class="jbDirTab" data-news-filter="cape">CAPE &amp; Sports</button>
        </div>

        <article class="jbNewsRow" data-news-cat="admissions">
          <h5>${sc('Term 1 2027 Admissions, Boarding & Tahfeedh Interviews Now Open')}</h5>
          <div class="jbNewsGrid">
            <div class="jbNewsThumb"><img src="/images/about/card-boarding.webp" alt="Smiling Jiddah pupils walking across Nsaggu courtyard" width="1200" height="680" /></div>
            <div class="jbNewsBody">
              <p class="jbNewsDate">For immediate release: January 11, 2027</p>
              <p>Jiddah Islamic Nursery and Primary School is now welcoming prospective Day, Boarding, and Full-Time Tahfeedh families for Term 1 2027 placement interviews at Nsaggu Campus along Nakawuka Road. Boarding learners report on Saturday–Sunday, January 30–31, 2027, followed by Day learners on Monday, February 1, 2027. Transparent termly UGX fees and optional requirements cash buy-out schedules are now published online.</p>
              <div class="jbNewsBtns">
                <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY ONLINE</a>
                <a href="/school-fees" class="jbBoardPill jbBoardPill--solid">2027 FEES &amp; BUY-OUT</a>
              </div>
            </div>
          </div>
        </article>

        <article class="jbNewsRow" data-news-cat="academics">
          <h5>${sc('Jiddah Scholars Prepare for Dual Primary 6 IPLE & Primary 7 UNEB PLE Excellence')}</h5>
          <div class="jbNewsGrid">
            <div class="jbNewsThumb"><img src="/images/about/card-academics.webp" alt="Teacher guiding Upper Primary learners in classroom" width="1200" height="680" /></div>
            <div class="jbNewsBody">
              <p class="jbNewsDate">For immediate release: January 18, 2027</p>
              <p>Our Upper Primary academic wing has launched its structured Term 1 2027 candidate coaching programme integrating Uganda’s NCDC Mathematics, English, Science, and Social Studies with UMEA Islamic Primary Leaving Examinations (IPLE). Dedicated morning Yasarnah sessions, computer lab literacy, and evening teacher-supervised prep give every candidate personalized attention.</p>
              <div class="jbNewsBtns">
                <a href="/ple-and-iple" class="jbBoardPill jbBoardPill--solid">PLE &amp; IPLE GUIDE</a>
                <a href="/academics" class="jbBoardPill jbBoardPill--solid">ACADEMICS OVERVIEW</a>
              </div>
            </div>
          </div>
        </article>

        <article class="jbNewsRow" data-news-cat="faith">
          <h5>${sc('Blessed Ramadhan 2027 Campus Suhoor, Iftar & Qur’an Recitation Programme')}</h5>
          <div class="jbNewsGrid">
            <div class="jbNewsThumb"><img src="/images/about/card-faith.webp" alt="Tahfeedh scholars reciting Qur’an in the sunlit campus masjid" width="1200" height="680" /></div>
            <div class="jbNewsBody">
              <p class="jbNewsDate">Campus Notice: February 8, 2027 (Expected)</p>
              <p>In preparation for the blessed month of Ramadhan falling within Term 1 2027, Jiddah’s campus kitchen, matrons, and Tahfeedh faculty have arranged warm Suhoor meals, nutritious campus-cooked Iftar platters, congregational Tarawih prayers, and daily Qur’an revision circles — culminating in our joyful Eid al-Fitr campus celebration.</p>
              <div class="jbNewsBtns">
                <a href="/ramadhan-and-eid" class="jbBoardPill jbBoardPill--solid">RAMADHAN &amp; EID LIFE</a>
                <a href="/tahfeedh" class="jbBoardPill jbBoardPill--solid">TAHFEEDH CENTRE</a>
              </div>
            </div>
          </div>
        </article>

        <article class="jbNewsRow" data-news-cat="cape">
          <h5>${sc('Four Houses CAPE Season Launches with Football, Swimming & 2027 Fire-Safety Drills')}</h5>
          <div class="jbNewsGrid">
            <div class="jbNewsThumb"><img src="/images/about/card-sports.webp" alt="Pupils competing in Four Houses sportswear on green pitch" width="1200" height="680" /></div>
            <div class="jbNewsBody">
              <p class="jbNewsDate">Campus Athletics &amp; Safety: February 2027</p>
              <p>Green (Jiddah), Blue, Red, and Orange Houses kick off Term 1 inter-house competitions on our Nsaggu sports pitch alongside coached swimming lessons and our practical 2027 Fire-Safety &amp; Emergency Assembly workshops. Every learner builds physical vitality, teamwork, and real-world readiness.</p>
              <div class="jbNewsBtns">
                <a href="/cape-and-sports" class="jbBoardPill jbBoardPill--solid">CAPE &amp; FOUR HOUSES</a>
                <a href="/calendar" class="jbBoardPill jbBoardPill--solid">TERM 1 CALENDAR</a>
              </div>
            </div>
          </div>
        </article>

        <div class="jbSocialFollowBand">
          <h3><em>${sc('Stay Connected With Jiddah!')}</em></h3>
          <div class="jbSocialCards">
            <a href="/circulars" class="jbSocialCard">
              <svg class="jbSocialSvg" viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="#E07217" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H10a2 2 0 0 0-2 2v22a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V12z"/><polyline points="21 5 21 12 28 12"/><line x1="13" y1="18" x2="23" y2="18"/><line x1="13" y1="23" x2="20" y2="23"/></svg>
              <strong>Official Term Circulars</strong>
              <span>Browse fee schedules, reporting dates &amp; requirements</span>
            </a>
            <a href="/photo-albums" class="jbSocialCard">
              <svg class="jbSocialSvg" viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="#E07217" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="26" height="22" rx="3"/><line x1="11" y1="7" x2="11" y2="29"/><line x1="25" y1="7" x2="25" y2="29"/><polygon points="16,14 22,18 16,22" fill="#E07217" stroke="none"/></svg>
              <strong>Campus Films &amp; Gallery</strong>
              <span>Watch campus life, graduation &amp; CAPE reels</span>
            </a>
            <a href="/contact-us" class="jbSocialCard">
              <svg class="jbSocialSvg" viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="#E07217" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="8" width="26" height="20" rx="3"/><polyline points="6,10 18,19 30,10"/></svg>
              <strong>Direct Parent Desk</strong>
              <span>Tel: +256 705 399 893 &middot; +256 745 527 821</span>
            </a>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu(aboutQuickLinks),
  ],
};

// =========================================================================
// 8. /find-us  (Complete Location, Embedded Interactive Map & Transport Directions)
// =========================================================================
data['find-us'] = {
  mode: 'rich-html',
  title: 'Find Us in Nsaggu — Location & Directions',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/about-banner.webp', 'Find Us in Nsaggu', 'Conveniently located along Nakawuka Road in Nsaggu, Wakiso District — peaceful green grounds within easy reach of Kampala, Nateete, Kajjansi, and Entebbe.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbFindUsPage">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbMapSplit">
          <div class="jbMapInfo">
            <h3>${sc('Nsaggu Main Campus')}</h3>
            <p class="jbMapAddr"><strong>Jiddah Islamic Nursery &amp; Primary School</strong><br/>Nsaggu, along Nakawuka Road<br/>Wakiso District &middot; P.O. Box 34008, Kampala (Uganda)</p>
            <dl class="jbMapMeta">
              <div><dt>Main Office</dt><dd><a href="tel:+256705399893">+256 705 399 893</a></dd></div>
              <div><dt>Direct Principal Line</dt><dd><a href="tel:+256745527821">+256 745 527 821</a></dd></div>
              <div><dt>Bursar &amp; Inquiries</dt><dd><a href="tel:+256788057499">+256 788 057 499</a></dd></div>
              <div><dt>Email</dt><dd><a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a></dd></div>
              <div><dt>Office &amp; Tour Hours</dt><dd>Monday – Saturday &middot; 8:00 AM – 5:00 PM</dd></div>
            </dl>
            <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 22px;">
              <a href="https://maps.google.com/?q=Nsaggu,Nakawuka+Road,Wakiso,Uganda" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid">OPEN IN GOOGLE MAPS</a>
              <a href="/visit-jiddah" class="jbBoardPill jbBoardPill--outline">BOOK A CAMPUS TOUR</a>
            </div>
          </div>
          <div class="jbMapEmbed">
            <iframe
              title="Map showing Nsaggu along Nakawuka Road in Wakiso District, Uganda"
              src="https://www.google.com/maps?q=Nsaggu,Nakawuka+Road,Wakiso,Uganda&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
            <p class="jbMapCaption"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> Nsaggu, Nakawuka Road Corridor · Wakiso District (call <strong>+256 705 399 893</strong> for live gate directions on arrival).</p>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div class="jbCharcoalStripe"><h3>${sc('Driving & School Van Corridors')}</h3></div>`,
    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbCorridorGrid">
          <div class="jbCorridorCard">
            <span class="jbCorridorBadge">Route 01</span>
            <h5>${sc('From Kampala & Nateete')}</h5>
            <p>Proceed west via Nateete–Masaka Road to Kyengera/Nsangi, turn south onto the tarmac Nakawuka Road, and continue calmly to Nsaggu Trading Centre where Jiddah signage guides you directly to the campus gate.</p>
          </div>
          <div class="jbCorridorCard">
            <span class="jbCorridorBadge">Route 02</span>
            <h5>${sc('From Kajjansi & Entebbe Road')}</h5>
            <p>Connect directly via the Kajjansi–Nakawuka link road westward into Nsaggu — a scenic, low-traffic corridor used daily by families commuting from Kajjansi, Lubowa, Seguku, and Entebbe.</p>
          </div>
          <div class="jbCorridorCard">
            <span class="jbCorridorBadge">Route 03</span>
            <h5>${sc('Supervised School Vans')}</h5>
            <p>Day scholars enjoy safe morning pick-up and afternoon drop-off across designated Wakiso and Kampala zones. View routes and termly transport tiers on <a href="/transport-zones">Transport Zones</a>.</p>
          </div>
        </div>
      </div></div>
    </div>`,

    quickMenu([
      ['/visit-jiddah', 'Plan a Visit'],
      ['/transport-zones', 'Transport Zones'],
      ['/contact-us', 'Contact Office'],
      ['/campus-and-facilities', 'Campus &amp; Facilities'],
      ['/about-jiddah', 'About Jiddah'],
    ]),
  ],
};

fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Rebuilt ALL 8 remaining About Jiddah sub-pages cleanly in src/data/subpages.json!');
