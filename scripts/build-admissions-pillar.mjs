import fs from 'node:fs';
import path from 'node:path';

const sc = (txt) => txt.replace(/(&[a-zA-Z0-9#]+;)|([a-z]+)/g, (m, ent, low) => (ent ? ent : `<span class="sc-sm">${low}</span>`));

const admQuickLinks = [
  ['/admissions', 'Why Choose Jiddah'],
  ['/visit-jiddah', 'Visit Campus'],
  ['/school-fees', 'Affording Jiddah'],
  ['/requirements-and-buy-out', 'Requirements &amp; Buy-Out'],
  ['/orphans-bursary', 'Scholarships &amp; Aid'],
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

// =========================================================================
// STUDIO-GRADE MULTI-LAYERED DUOTONE EDITORIAL SVG ILLUSTRATIONS (96x96)
// Dual-weight line craft (2.0px primary + 1.15px ornamental detail) + warm duotone washes
// =========================================================================
const studioSvg = (inner, stroke = '#D98E14') =>
  `<svg class="jbStudioIllus" viewBox="0 0 96 96" width="94" height="94" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const admIcons = {
  // 1. Nursery, Primary & Tahfeedh — Ornate Heraldic Satchel & Rising Star Crest
  backpack: studioSvg(`
    <circle cx="48" cy="48" r="41" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M24 36a10 10 0 0 1 10-10h28a10 10 0 0 1 10 10v34a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V36z" fill="#F2B830" fill-opacity="0.13"/>
    <path d="M36 26v-6a12 12 0 0 1 24 0v6"/>
    <path d="M40 26v-5a8 8 0 0 1 16 0v5" stroke-width="1.2"/>
    <path d="M24 44c8 4 16 6 24 6s16-2 24-6"/>
    <rect x="33" y="55" width="30" height="16" rx="4" fill="#ffffff"/>
    <line x1="33" y1="62" x2="63" y2="62" stroke-width="1.2"/>
    <rect x="44" y="45" width="8" height="10" rx="2" fill="#ffffff"/>
    <path d="M18 44h6v22h-6a3 3 0 0 1-3-3V47a3 3 0 0 1 3-3z"/>
    <path d="M72 44h6a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3h-6V44z"/>
    <circle cx="48" cy="36" r="5" fill="#F2B830" fill-opacity="0.25" stroke-width="1.3"/>
    <line x1="48" y1="33" x2="48" y2="39" stroke-width="1.2"/><line x1="45" y1="36" x2="51" y2="36" stroke-width="1.2"/>
  `),

  // 2. Focused Class Sizes — Mentor & Three Scholars Framed by Arch & Laurel
  campus: studioSvg(`
    <path d="M20 74a38 38 0 0 1-7-26c0-19 16-35 35-35s35 16 35 35a38 38 0 0 1-7 26" stroke-opacity="0.25" stroke-width="1.2"/>
    <circle cx="48" cy="31" r="8.5" fill="#F2B830" fill-opacity="0.16"/>
    <path d="M34 56c0-7.5 6.2-13 14-13s14 5.5 14 13v8H34v-8z" fill="#F2B830" fill-opacity="0.12"/>
    <circle cx="24" cy="40" r="6"/>
    <path d="M14 64v-4c0-5 4.2-9 10-9 3.6 0 6.8 1.5 8.8 4"/>
    <circle cx="72" cy="40" r="6"/>
    <path d="M82 64v-4c0-5-4.2-9-10-9-3.6 0-6.8 1.5-8.8 4"/>
    <polygon points="48,14 60,19 48,24 36,19" fill="#ffffff"/>
    <line x1="60" y1="19" x2="60" y2="27" stroke-width="1.3"/>
    <path d="M16 74h64" stroke-width="2.1"/>
    <path d="M26 79h44" stroke-width="1.2" stroke-opacity="0.6"/>
  `),

  // 3. Whole-Child Growth — Botanical Sprout Rising from Nurturing Palms + Sun Rays
  seedling: studioSvg(`
    <circle cx="48" cy="30" r="18" fill="#F2B830" fill-opacity="0.10" stroke="none"/>
    <path d="M48 56V26"/>
    <path d="M48 44c-14 0-22-8-22-21 12 0 20 6 22 17" fill="#F2B830" fill-opacity="0.16"/>
    <path d="M48 39c14 0 22-8 22-21-12 0-20 6-22 17" fill="#F2B830" fill-opacity="0.16"/>
    <path d="M32 29c5 3 10 7 15 13" stroke-width="1.15"/>
    <path d="M64 24c-5 3-10 7-15 13" stroke-width="1.15"/>
    <path d="M16 61c6-3 12-3 18 1l14 7h22c4 0 7-2.8 7-6.2S74 57 69 58l-15 2"/>
    <path d="M16 61v13l24 6h26c5 0 11-5 14-10"/>
    <path d="M48 11v5M26 14l3 4M70 14l-3 4" stroke-width="1.4"/>
  `),

  // 4. Five Daily Prayers — Architectural Campus Masjid with Dome, Minarets & Crescent
  masjid: studioSvg(`
    <path d="M12 78h72"/>
    <rect x="24" y="48" width="48" height="30" fill="#F2B830" fill-opacity="0.11"/>
    <path d="M30 48c0-15 8-24 18-30 10 6 18 15 18 30" fill="#F2B830" fill-opacity="0.18"/>
    <path d="M38 48c0-10 4.5-17 10-22 5.5 5 10 12 10 22" stroke-width="1.15"/>
    <line x1="48" y1="10" x2="48" y2="18"/>
    <path d="M51 9a4.2 4.2 0 1 0 0 8 3.2 3.2 0 1 1 0-8z" fill="#D98E14" stroke="none"/>
    <path d="M40 78V63c0-5 3.6-9 8-11 4.4 2 8 6 8 11v15" fill="#ffffff"/>
    <path d="M48 52v26" stroke-width="1.1" stroke-opacity="0.45"/>
    <path d="M14 78V38l5-8 5 8v40"/>
    <path d="M72 78V38l5-8 5 8v40"/>
    <line x1="14" y1="48" x2="24" y2="48" stroke-width="1.2"/><line x1="72" y1="48" x2="82" y2="48" stroke-width="1.2"/>
    <path d="M29 64v6m38-6v6" stroke-width="1.4"/>
  `),

  // 5. Qur'an & Classical Mutuun — Open Mushaf on Carved Wooden Rehal + Octagram
  quran: studioSvg(`
    <path d="M48 11l4 6 7-1-1 7 6 4-6 4 1 7-7-1-4 6-4-6-7 1 1-7-6-4 6-4-1-7 7 1z" fill="#F2B830" fill-opacity="0.16" stroke-width="1.2"/>
    <circle cx="48" cy="25" r="4" stroke-width="1.2"/>
    <path d="M16 40c10 0 22 2.5 32 9 10-6.5 22-9 32-9v24c-10 0-22 2.5-32 9-10-6.5-22-9-32-9V40z" fill="#ffffff"/>
    <path d="M16 40c10 0 22 2.5 32 9v24c-10-6.5-22-9-32-9V40z" fill="#F2B830" fill-opacity="0.13"/>
    <line x1="48" y1="49" x2="48" y2="73"/>
    <path d="M23 48c5 .5 11 1.8 17 4.2M23 55c5 .5 11 1.8 17 4.2M73 48c-5 .5-11 1.8-17 4.2M73 55c-5 .5-11 1.8-17 4.2" stroke-width="1.2"/>
    <path d="M30 71l18 11 18-11M36 84l12-7 12 7" stroke-width="2"/>
  `),

  // 6. Adab & Ramadhan Care — Islamic Rub-el-Hizb Medallion with Radiant Heart & Crescent
  heart: studioSvg(`
    <rect x="22" y="22" width="52" height="52" rx="4" stroke-opacity="0.45" stroke-width="1.4"/>
    <rect x="22" y="22" width="52" height="52" rx="4" transform="rotate(45 48 48)" fill="#F2B830" fill-opacity="0.12" stroke-width="1.5"/>
    <circle cx="48" cy="48" r="22" fill="#ffffff" stroke-width="1.5"/>
    <path d="M48 61s-13-7.8-13-16.5a7.5 7.5 0 0 1 13-4.8 7.5 7.5 0 0 1 13 4.8C61 53.2 48 61 48 61z" fill="#F2B830" fill-opacity="0.24"/>
    <path d="M48 12v5M48 79v5M12 48h5M79 48h5" stroke-width="1.5"/>
  `),

  // 7. Ugandan NCDC Rigor — Laurel-Crowned Academic Shield & Open Book
  grad: studioSvg(`
    <path d="M24 26c-8 10-8 28 2 40 5 6 12 10 22 12 10-2 17-6 22-12 10-12 10-30 2-40" stroke-width="1.4" stroke-dasharray="4 3"/>
    <polygon points="48,14 74,25 48,36 22,25" fill="#F2B830" fill-opacity="0.18"/>
    <path d="M32 30v12c0 5 7.2 8.5 16 8.5s16-3.5 16-8.5V30"/>
    <line x1="74" y1="25" x2="74" y2="44"/><circle cx="74" cy="47" r="2.8" fill="#D98E14"/>
    <path d="M26 57h44v15H26z" fill="#ffffff"/>
    <path d="M26 57c7-2 15-1 22 3 7-4 15-5 22-3v15c-7-2-15-1-22 3-7-4-15-5-22-3V57z" fill="#F2B830" fill-opacity="0.12"/>
    <line x1="48" y1="60" x2="48" y2="75"/>
  `),

  // 8. Dual P.6 IPLE & P.7 UNEB PLE — Formal Diploma Scroll with Wax Seal & Ribbons
  exam: studioSvg(`
    <rect x="22" y="14" width="46" height="62" rx="4" fill="#F2B830" fill-opacity="0.11"/>
    <rect x="27" y="19" width="36" height="52" rx="2" stroke-width="1.1" stroke-opacity="0.55"/>
    <line x1="33" y1="29" x2="57" y2="29"/><line x1="33" y1="37" x2="57" y2="37"/>
    <line x1="33" y1="45" x2="47" y2="45" stroke-width="1.3"/>
    <circle cx="60" cy="56" r="12" fill="#ffffff"/>
    <circle cx="60" cy="56" r="8.5" fill="#F2B830" fill-opacity="0.22" stroke-width="1.3"/>
    <polyline points="56,56 59,59 64.5,53" stroke-width="2"/>
    <path d="M54 67l-3 14 9-5 9 5-3-14" fill="#F2B830" fill-opacity="0.18"/>
  `),

  // 9. ICT, Library & Study Skills — Modern Workstation + Laurel Excellence Crest
  lab: studioSvg(`
    <rect x="14" y="18" width="68" height="44" rx="5" fill="#F2B830" fill-opacity="0.12"/>
    <rect x="20" y="24" width="56" height="32" rx="2" fill="#ffffff" stroke-width="1.2"/>
    <line x1="36" y1="74" x2="60" y2="74" stroke-width="2.2"/>
    <path d="M43 62l-2 12M53 62l2 12"/>
    <circle cx="48" cy="40" r="11" fill="#F2B830" fill-opacity="0.20" stroke-width="1.4"/>
    <polyline points="43,40 46.5,43.5 53.5,36" stroke-width="2"/>
    <line x1="25" y1="32" x2="32" y2="32" stroke-width="1.2"/><line x1="25" y1="38" x2="31" y2="38" stroke-width="1.2"/>
    <line x1="64" y1="32" x2="71" y2="32" stroke-width="1.2"/><line x1="65" y1="38" x2="71" y2="38" stroke-width="1.2"/>
  `),

  // 10. Four Houses Athletics — Laurel-Wreathed Championship Chalice Trophy
  trophy: studioSvg(`
    <path d="M29 18h38v19a19 19 0 0 1-38 0V18z" fill="#F2B830" fill-opacity="0.16"/>
    <path d="M29 23H16v10c0 7 5.5 12 13 12"/>
    <path d="M67 23h13v10c0 7-5.5 12-13 12"/>
    <polygon points="48,26 50.4,31.5 56,32 51.8,35.8 53,41.5 48,38.4 43,41.5 44.2,35.8 40,32 45.6,31.5" fill="#D98E14" stroke="none"/>
    <line x1="48" y1="56" x2="48" y2="69"/>
    <rect x="33" y="69" width="30" height="8" rx="2.5" fill="#F2B830" fill-opacity="0.22"/>
    <line x1="26" y1="77" x2="70" y2="77" stroke-width="2.1"/>
    <path d="M18 66c3 4 7 7 12 8M78 66c-3 4-7 7-12 8" stroke-width="1.3"/>
  `),

  // 11. 2027 CAPE Swimming & Fire Safety — Lifesaver Ring + Crisp Water Waves
  swim: studioSvg(`
    <circle cx="48" cy="37" r="20" fill="#F2B830" fill-opacity="0.14"/>
    <circle cx="48" cy="37" r="10" fill="#ffffff"/>
    <line x1="34" y1="23" x2="41" y2="30"/><line x1="62" y1="23" x2="55" y2="30"/>
    <line x1="34" y1="51" x2="41" y2="44"/><line x1="62" y1="51" x2="55" y2="44"/>
    <path d="M12 66c6 4.5 12 4.5 18 0s12-4.5 18 0 12 4.5 18 0 12-4.5 18 0"/>
    <path d="M16 76c6 4 11 4 16 0s11-4 16 0 11 4 16 0 11-4 16 0" stroke-width="1.35" stroke-opacity="0.7"/>
  `),

  // 12. Careers Day & Mentorship — Executive Briefcase + Rising Compass Star
  career: studioSvg(`
    <rect x="16" y="32" width="64" height="44" rx="6" fill="#F2B830" fill-opacity="0.13"/>
    <path d="M35 32v-7a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v7"/>
    <path d="M16 49c10 4 21 6 32 6s22-2 32-6"/>
    <rect x="42" y="48" width="12" height="10" rx="2" fill="#ffffff"/>
    <line x1="48" y1="51" x2="48" y2="55" stroke-width="1.4"/>
    <path d="M24 39h8M64 39h8" stroke-width="1.2"/>
    <path d="M48 9v6M33 13l3 4M63 13l-3 4" stroke-width="1.4"/>
  `),

  // White Studio Illustrations for Full-Width Gold Band (Why Day, Boarding & Tahfeedh!)
  whiteDay: studioSvg(`
    <circle cx="48" cy="48" r="36" stroke-opacity="0.32" stroke-dasharray="3 4" stroke-width="1.3"/>
    <circle cx="48" cy="36" r="12" fill="#ffffff" fill-opacity="0.15"/>
    <path d="M48 16v4M48 52v4M28 36h4M64 36h4M34 22l3 3M62 22l-3 3"/>
    <path d="M22 68h52M30 68V54l18-10 18 10v14"/>
    <path d="M43 68v-9h10v9"/>
  `, '#FFFFFF'),

  whiteBoarding: studioSvg(`
    <circle cx="48" cy="48" r="36" stroke-opacity="0.32" stroke-dasharray="3 4" stroke-width="1.3"/>
    <path d="M54 20a18 18 0 1 0 14 29 14 14 0 1 1-14-29z" fill="#ffffff" fill-opacity="0.18"/>
    <path d="M24 68h48M28 68V52h40v16"/>
    <path d="M36 52v-6a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v6"/>
    <circle cx="68" cy="24" r="2.2" fill="#ffffff"/><circle cx="75" cy="32" r="1.5" fill="#ffffff"/>
  `, '#FFFFFF'),

  whiteTahfeedh: studioSvg(`
    <circle cx="48" cy="48" r="36" stroke-opacity="0.32" stroke-dasharray="3 4" stroke-width="1.3"/>
    <path d="M22 36c9 0 19 2.5 26 8 7-5.5 17-8 26-8v25c-9 0-19 2.5-26 8-7-5.5-17-8-26-8V36z" fill="#ffffff" fill-opacity="0.16"/>
    <line x1="48" y1="44" x2="48" y2="69"/>
    <path d="M35 72l13 8 13-8"/>
    <path d="M48 18l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z" fill="#ffffff" stroke="none"/>
  `, '#FFFFFF'),

  // Transport Safety Illustrations (Studio Quality!)
  matron: studioSvg(`
    <circle cx="48" cy="48" r="39" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <path d="M48 16l24 9v17c0 16-10 28-24 34-14-6-24-18-24-34V25l24-9z" fill="#F2B830" fill-opacity="0.14"/>
    <circle cx="48" cy="37" r="7.5" fill="#ffffff"/>
    <path d="M35 61v-4c0-6.5 5.8-11 13-11s13 4.5 13 11v4" fill="#ffffff"/>
    <polyline points="42,56 46.5,60 55,51" stroke-width="2.1"/>
  `),
  van: studioSvg(`
    <circle cx="48" cy="48" r="39" stroke-opacity="0.22" stroke-dasharray="3 4" stroke-width="1.2"/>
    <rect x="16" y="31" width="64" height="31" rx="7" fill="#F2B830" fill-opacity="0.15"/>
    <path d="M16 47h64"/>
    <path d="M54 31v31M36 31v16"/>
    <rect x="22" y="36" width="11" height="8" rx="1.5" fill="#ffffff" stroke-width="1.2"/>
    <rect x="40" y="36" width="11" height="8" rx="1.5" fill="#ffffff" stroke-width="1.2"/>
    <rect x="58" y="36" width="16" height="8" rx="1.5" fill="#ffffff" stroke-width="1.2"/>
    <circle cx="31" cy="64" r="6.5" fill="#ffffff"/><circle cx="31" cy="64" r="2.2" fill="#D98E14"/>
    <circle cx="65" cy="64" r="6.5" fill="#ffffff"/><circle cx="65" cy="64" r="2.2" fill="#D98E14"/>
  `),
  clock: studioSvg(`
    <circle cx="48" cy="48" r="34" fill="#F2B830" fill-opacity="0.12"/>
    <circle cx="48" cy="48" r="28" fill="#ffffff" stroke-width="1.4"/>
    <line x1="48" y1="24" x2="48" y2="28"/><line x1="48" y1="68" x2="48" y2="72"/>
    <line x1="24" y1="48" x2="28" y2="48"/><line x1="68" y1="48" x2="72" y2="48"/>
    <polyline points="48,32 48,48 60,55" stroke-width="2.4"/>
    <circle cx="48" cy="48" r="3" fill="#D98E14"/>
  `),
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
// 1. /admissions  (Why Choose Jiddah — Surpassing Why-BFC + Future-Ventures!)
// =========================================================================
data['admissions'] = {
  mode: 'rich-html',
  title: 'Why Choose Jiddah — Admissions Overview',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/tour-family.webp', 'Why Choose Jiddah', 'Discover how Jiddah Islamic Schools unites Ugandan NCDC primary excellence, serene daily Salah, and 30-Juz Tahfeedh mastery inside one caring family campus in Nsaggu.'),

    // Iconic Full-Width 3-Chevron Graphic Band ("Strive Forward AT JIDDAH" — Inspired by Why-BFC Screenshot #4!)
    `<div class="jbStriveBand" aria-label="Strive Forward at Jiddah">
      <svg class="jbStriveBg" viewBox="0 0 1440 310" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="35,0 385,0 535,155 385,310 35,310 185,155" fill="#F2B830"/>
        <polygon points="445,0 795,0 945,155 795,310 445,310 595,155" fill="#E57217"/>
        <polygon points="855,0 1205,0 1355,155 1205,310 855,310 1005,155" fill="#143B27"/>
      </svg>
      <div class="container jbStriveInner">
        <span class="jbStriveScript">Strive Forward</span>
        <span class="jbStriveAt">
          <span class="jbStriveAtWord">AT JIDDAH</span>
          <img src="/brand/jiddah-crest.svg" alt="" width="40" height="49" aria-hidden="true" style="width:auto;height:49px;object-fit:contain;" />
        </span>
      </div>
    </div>`,

    // Intro Bar with Downward Golden Chevron + Apply CTA
    `<div class="contentArea contentAreaSmall _bg-white content-style jbWhyIntro" style="padding-top:52px !important;">
      <div class="contentAreaWrap"><div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Jiddah is so much more than a primary school')}</h3></div>
          <div class="col-lg-9">
            <p style="font-size:16.5px;line-height:1.74;color:#2E3A34;">Jiddah Islamic Nursery &amp; Primary School offers your child an authentic Islamic upbringing on a joyful, disciplined campus that champions academic excellence while nurturing the whole child in faith, mind, body, and character. Jiddah is <a href="/faith">Unmistakably Islamic</a> and <a href="/academics">Academically Excellent</a>, while opening rich avenues to grow <a href="/cape-and-sports">outside of the classroom</a>.</p>
            <div class="jbWhyIntroBar">
              <a href="#jiddah-basics" class="jbScrollCue">
                <span>Scroll down to discover <strong>The Jiddah Difference</strong></span>
                <svg viewBox="0 0 24 28" width="20" height="24" fill="none" stroke="#E09B18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4,4 12,22 20,4"/></svg>
              </a>
              <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY TO JIDDAH</a>
            </div>
          </div>
        </div>
      </div></div>
    </div>`,

    `<div id="jiddah-basics">` + whyTrackRow('Jiddah: The Basics', '_bg-gray-light', [
      [admIcons.backpack, 'Nursery, Primary & Tahfeedh', 'One cohesive campus along Nakawuka Road serving Early Childhood Nursery, Primary 1–7 (Day &amp; Boarding), and Full-Time Residential Tahfeedh.'],
      [admIcons.campus, 'Focused Class Sizes', 'Intentional pupil-to-teacher ratios ensure our “Parent-Teachers” know every child’s strengths, learning pace, and emotional wellbeing personally.'],
      [admIcons.seedling, 'Whole-Child Growth', 'From Baby Class phonics to Primary 6 IPLE and Primary 7 UNEB PLE, learners grow into confident, God-fearing, self-reliant young citizens.'],
    ]) + `</div>`,

    whyTrackRow('Unmistakably Islamic', '_bg-white', [
      [admIcons.masjid, 'Five Daily Prayers', 'Our sunlit campus Masjid sits at the heart of daily life — learners pray Subhi, Dhuhr, Asr, Maghrib, and Isha in calm congregation with daily Adhkar.'],
      [admIcons.quran, 'Qur’an & Classical Mutuun', 'Every primary pupil receives daily Yasarnah, Qur’an, Aqeedah, and Fiqh, while Full-Time Tahfeedh scholars pursue 30-Juz memorization plus 6 classical Islamic texts.'],
      [admIcons.heart, 'Adab & Ramadhan Care', 'Prophetic manners, respectful speech, voluntary Monday/Thursday Sunnah fasts, and warm campus Ramadhan Suhoor and Iftar shape lasting moral character.'],
    ]),

    whyTrackRow('Academically Excellent', '_bg-gray-light', [
      [admIcons.grad, 'Ugandan NCDC Rigor', 'Structured literacy, numeracy, Science, and Social Studies taught by dedicated Ugandan educators with regular weekly assessments and parent feedback.'],
      [admIcons.exam, 'Dual P.6 IPLE & P.7 PLE', 'Upper Primary candidates sit both Uganda’s UMEA Islamic Primary Leaving Examination (P.6) and UNEB Primary Leaving Examination (P.7) with boarding prep coaching.'],
      [admIcons.lab, 'ICT, Library & Study Skills', 'Hands-on computer lab literacy, reading circles, debate, and teacher-supervised evening prep give scholars a decisive edge for top secondary schools.'],
    ]),

    // Pure-White Student Perspective Spotlight with Giant Translucent Golden Chevrons (Exact Why-BFC Screenshot #5!)
    `<div class="jbStudentSpotBand">
      <svg class="jbSpotChevBg" viewBox="0 0 1440 440" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,0 245,0 385,220 245,440 0,440 140,220" fill="url(#spotGrad)"/>
        <polygon points="350,0 760,0 900,220 760,440 350,440 490,220" fill="url(#spotGrad)"/>
        <polygon points="875,0 1265,0 1405,220 1265,440 875,440 1015,220" fill="url(#spotGrad)"/>
        <defs>
          <linearGradient id="spotGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F2B830" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#E5A21A" stop-opacity="0.22"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="container">
        <div class="jbStudentSpotGrid">
          <div class="jbStudentSpotPhoto">
            <img src="/images/admissions/student-spotlight.webp" alt="Smiling Primary 7 Jiddah scholar in burnt-orange and forest-green uniform" width="864" height="1152" />
          </div>
          <div class="jbStudentSpotQuote">
            <span class="jbSpotKicker">${sc('A Scholar Perspective')}</span>
            <p>“I genuinely love Jiddah Islamic Schools. <span class="jbQuoteGold">Our teachers push you to try your hardest to bring out the very best in your Mathematics, English, and Qur’an.</span> I feel confident that my years here are preparing me strongly for both PLE and secondary school.”</p>
            <p>“Boarding with my classmates feels like living with true sisters — we wake peacefully for Subhi prayer, revise cleanly in evening prep, and cheer for our houses on the green sports field.”</p>
            <p>“I am proud to be a Primary 7 candidate at Nsaggu. <span class="jbQuoteGold">Every day at Jiddah has given me calm confidence in my studies and deep love for my Deen.</span>”</p>
            <p class="jbSpotAuthor">— Amina N., Primary 7 Candidate &middot; Class of 2026</p>
          </div>
        </div>
      </div>
    </div>`,

    // Full-Width Warm Gold Accent Band with Crisp White Studio Illustrations (Exact Why-BFC Screenshot #5 Gold Band!)
    `<div class="jbGoldPathBand">
      <div class="container">
        <div class="row">
          <div class="col-lg-3"><h3 class="jbGoldBandTitle">${sc('Why Day, Boarding & Tahfeedh?')}</h3></div>
          <div class="col-lg-9">
            <div class="jbWhyTrackGrid jbWhyTrackGrid--white">
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${admIcons.whiteDay}</div>
                <div class="jbWhyTrackLine jbWhyTrackLine--white" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Flexible Family Entry (Nursery–P.5)</h6>
                <p>Wakiso and Kampala families choose either supervised Day school with branded school vans or calm residential Boarding as their child grows.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${admIcons.whiteBoarding}</div>
                <div class="jbWhyTrackLine jbWhyTrackLine--white" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Focused Candidate Boarding (P.6–P.7)</h6>
                <p>Primary 6 and Primary 7 are strictly Boarding classes so every IPLE and UNEB PLE candidate thrives with quiet evening prep, morning revision, and zero traffic fatigue.</p>
              </div>
              <div class="jbWhyTrackItem">
                <div class="jbWhyTrackIcon">${admIcons.whiteTahfeedh}</div>
                <div class="jbWhyTrackLine jbWhyTrackLine--white" aria-hidden="true"><span></span><svg viewBox="0 0 14 20" width="14" height="20" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,3 11,10 3,17"/></svg><span></span></div>
                <h6>Full-Time Residential Tahfeedh</h6>
                <p>Dedicated 30-Juz Qur’an memorization wing (Girls &lt;18, Boys &lt;15) guided by experienced Huffadh mentors alongside Arabic and six classical Mutuun.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    whyTrackRow('Outside of the Classroom', '_bg-gray-light', [
      [admIcons.trophy, 'Four Houses Athletics', 'Every child belongs to Green (Jiddah), Blue, Red, or Orange House — building teamwork and joy across football, netball, and track events.'],
      [admIcons.swim, '2027 CAPE & Fire Safety', 'Coached swimming lessons, running, and practical fire-safety workshops ensure learners develop physical vitality and real-world confidence.'],
      [admIcons.career, 'Careers Day & Mentorship', 'Annual Visitation &amp; Careers Day brings Muslim doctors, engineers, scholars, and parents onto campus to inspire learners early in life.'],
    ]),

    // Future Scholars 3-Card Action Gateway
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

        <!-- Direct Admissions Contact Card -->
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
// 2. /school-fees  (Affording Jiddah — Full Enterprise Tuition, Discounts, Payment Plans, Financial Aid & Merit Scholarships!)
// =========================================================================
data['school-fees'] = {
  mode: 'rich-html',
  title: 'Affording Jiddah — 2027 Tuition, Discounts, Financial Aid & Scholarships',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-academics.webp', 'Affording Jiddah', 'The value of a Jiddah Islamic education is clear and an enduring investment in both Dunya and Akhirah. Every year, our learners build national UNEB PLE & IPLE distinction, Qur’anic mastery, and noble character — backed by transparent fees, family discounts, need-based aid, and merit scholarships.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Investing in Your Child’s Future')}</h3></div>
          <div class="col-lg-9">
            <p>We deeply appreciate every family selecting <strong>Jiddah Islamic Nursery &amp; Primary School</strong> for their child. Guided by our core value of <strong>Transparency</strong>, our Board of Governors is committed to delivering high-performing Ugandan NCDC primary academics, Full-Time Tahfeedh, safe boarding, and balanced halal nutrition at an accessible, honest fee structure.</p>
            <p>As an independent, non-subsidized Islamic school, tuition sustains qualified teachers, Tahfeedh Sheikhs, clean facilities, and campus safety — yet <strong>we never want cost uncertainty to stop a promising child from exploring Jiddah</strong>. Families are warmly encouraged to speak confidentially with our Bursar and Admissions Committee about <strong>Multi-Child Discounts, Flexible Payment Plans, Need-Based Financial Aid, Orphans Kafalah, and Competitive Merit Scholarships</strong>.</p>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('2027 Tuition, Fees & Family Discounts')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;"><strong>Official Term 1 2027 Published Circular Schedule</strong> <em>(Final termly invoice confirmed at the Bursar Office upon placement)</em>:</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr>
                    <th>Section / Programme</th>
                    <th class="jbNumHead">Day Scholar (Termly)</th>
                    <th class="jbNumHead">Boarding Scholar (Termly)</th>
                    <th>Programme Scope</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nursery (Baby, Middle, Top)</strong></td>
                    <td class="jbNumCell">UGX 250,000</td>
                    <td class="jbNumCell">UGX 550,000</td>
                    <td>ECD literacy, numeracy &amp; gentle Du’a; campus stationery coordinated at UGX 50,000</td>
                  </tr>
                  <tr>
                    <td><strong>Lower &amp; Transition Primary (P.1–P.4)</strong></td>
                    <td class="jbNumCell">UGX 300,000</td>
                    <td class="jbNumCell">UGX 650,000</td>
                    <td>NCDC Thematic &amp; P.4 transition + daily Islamic Theology &amp; Yasarnah</td>
                  </tr>
                  <tr>
                    <td><strong>Upper Primary (P.5–P.7)</strong></td>
                    <td class="jbNumCell">UGX 350,000 <span class="jbBadgePill jbBadgePill--amber">P.5 Day Only</span></td>
                    <td class="jbNumCell">UGX 750,000</td>
                    <td><strong>P.6 (IPLE) &amp; P.7 (UNEB PLE) are strictly Boarding</strong> for supervised evening prep</td>
                  </tr>
                  <tr>
                    <td><strong>Full-Time Residential Tahfeedh</strong></td>
                    <td class="jbNumCell"><span class="jbBadgePill jbBadgePill--forest">Boarding Only</span></td>
                    <td class="jbNumCell">UGX 750,000</td>
                    <td>Girls &lt;18, Boys &lt;15; complete 22-item New Comer entry package UGX 1,476,600</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h5 class="jbAffordSubHead">Entry, Uniform, National Exam &amp; Ramadhan Items</h5>
            <ul class="jbGoldChevList">
              <li><strong>Placement Assessment / Interview Fee:</strong> UGX 20,000 <em>(one-off; interviews open Monday, 11 January 2027)</em></li>
              <li><strong>Official Admission Form &amp; Registration File:</strong> UGX 30,000 <em>(one-off upon formal offer of placement)</em></li>
              <li><strong>Complete School Uniform Set (New Entrants):</strong> UGX 190,000 (Day) &middot; UGX 240,000 (Boarding including weekend wear)</li>
              <li><strong>National Candidate Fees:</strong> Primary 6 UMEA IPLE (UGX 100,000 + UGX 25,000) &middot; Primary 7 UNEB PLE &amp; Mock (UGX 150,000)</li>
              <li><strong>Blessed Ramadhan Campus Contribution (Term 1 2027):</strong> UGX 50,000 <em>(warm Suhoor, campus Iftar &amp; Eid celebration)</em></li>
              <li><strong>Optional Requirements Cash Buy-Out:</strong> UGX 210,000 – UGX 568,000 by class &amp; residency (see <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>)</li>
            </ul>

            <h5 class="jbAffordSubHead">Strategic Family Tuition Discounts &amp; Loyalty Incentives</h5>
            <ul class="jbGoldChevList">
              <li><strong>Multi-Child / Sibling Family Discount:</strong> Households enrolling <strong>two, three, or more siblings simultaneously</strong> across Nursery, Primary, or Tahfeedh qualify for tiered sibling tuition relief on the 2nd, 3rd, and subsequent children — rewarding loyal families who educate their whole household at Nsaggu.</li>
              <li><strong>Early Single-Payment Termly / Annual Courtesy:</strong> Families clearing 100% of full-term or full-year tuition prior to the official opening-week reporting date qualify for priority Bursar single-payment tuition courtesy and instant full-term clearance.</li>
              <li><strong>Alumni &amp; Staff Household Courtesy:</strong> Children of Jiddah Islamic Schools alumni (Est. 2014) and serving school personnel receive a dedicated legacy household tuition courtesy upon verification.</li>
              <li><strong>Early-Window Assessment Priority:</strong> Applicants completing placement interviews between <strong>11 January and 25 January 2027</strong> receive first priority on Boarding dormitory wings and School Van transport seat allocation.</li>
            </ul>
            <p style="font-size:13.5px;color:#54655C;"><em>Note: Exact UGX discount tiers are applied directly on your official Bursar statement upon household verification (+256 788 057 499). Discounts apply to base tuition and do not stack beyond Board-approved caps.</em></p>
          </div>
        </div>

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
                      <option value="lower" selected>Lower &amp; Transition Primary (P.1–P.4)</option>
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
                  <p class="jbCalcFine"><em>Indicative standard schedule before Multi-Child Discounts, Merit Scholarships, or Financial Aid adjustments. Final student invoice is issued by the School Bursar (+256 788 057 499).</em></p>
                  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">
                    <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid" style="padding:10px 20px;">PROCEED TO APPLY</a>
                    <a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline" style="padding:10px 18px;">PDF SCHEDULE</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('SchoolPay & Flexible Payment Plans')}</h3></div>
          <div class="col-lg-9">
            <p>Jiddah Islamic Schools offers multiple structured payment plans designed for salaried Ugandan parents, business owners, and overseas diaspora guardians — tracked transparently through our <strong>Jiddah Family Portal (JIS-UG)</strong> and verified <strong>SchoolPay / Bank / Mobile Money</strong> channels:</p>
            <ul class="jbGoldChevList">
              <li><strong>Plan A — Single Full-Term / Annual Payment:</strong> Pay 100% before Opening Day to receive Early Single-Payment Courtesy and zero mid-term billing reminders.</li>
              <li><strong>Plan B — Standard Two-Installment Plan (50% / 50%):</strong> Clear the mandatory <strong>50% Reporting Minimum</strong> on or before Boarding/Day Opening (30–31 Jan / 1 Feb 2027), with the remaining 50% cleared prior to Mid-Term Examinations (22–25 Mar 2027).</li>
              <li><strong>Plan C — Approved 3-Month Salaried / Standing Installment Plan:</strong> Available to verified civil servants, teachers, corporate parents, and multi-child households via a signed Bursar Payment Undertaking before reporting day.</li>
            </ul>
            <p><em>Anti-Fraud Notice: Confirmed 2027 bank account numbers and student SchoolPay codes are issued exclusively on your official Admission Offer Letter, inside the Jiddah Family Portal, and at the Nsaggu Bursar Office (+256 788 057 499).</em></p>
            <div class="jbAffordBtnRow">
              <a href="/family-portal" class="jbBoardPill jbBoardPill--solid">OPEN JIDDAH FAMILY PORTAL</a>
              <a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline">MONEY MATTERS &amp; FEE GUIDE (PDF)</a>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Financial Aid, Hardship Grants & Kafalah')}</h3></div>
          <div class="col-lg-9">
            <p>Jiddah’s compassionate financial assistance framework serves <strong>both financially challenged parents and orphaned scholars</strong> — ensuring economic strain never bars a disciplined, eager Muslim child from an elite Nsaggu education. All awards require official admission to Jiddah and confidential household screening by our <strong>Headteacher, Bursar &amp; Board Finance Subcommittee</strong>:</p>
            <h5 class="jbAffordSubHead">1. Jiddah Need-Based Family Tuition Grants (Financially Challenged Parents)</h5>
            <p>Partial termly tuition grants are available to hardworking, financially constrained families — including low-income Muslim households, single-parent families, rural Wakiso families, and parents experiencing unexpected job loss or medical hardship. Families submit a confidential Financial Need Form plus community verification for termly/annual review.</p>
            <h5 class="jbAffordSubHead">2. Orphans Kafalah &amp; Bereaved Scholars Bursary</h5>
            <p>Upholding our sacred Islamic duty of <em>Kafalah</em>, Jiddah provides dedicated partial and full tuition, boarding, and uniform sponsorship for deserving learners who have lost one or both parents, verified confidentially via official NIRA documentation.</p>
            <h5 class="jbAffordSubHead">3. Mosque, Zakah &amp; Community Partner Assistance (Imam Verification)</h5>
            <p>Jiddah partners with local Friday Masajid, Wakiso/Kampala Zakah committees, Islamic welfare foundations, and Ugandan diaspora well-wishers. Eligible families receive an official <strong>Imam / Community Verification Form</strong> and itemized Bursar invoice so community Zakah and Sadaqah funds can pay directly toward a scholar’s tuition with 100% receipt accountability.</p>
            <div class="jbAffordBtnRow">
              <a href="/orphans-bursary" class="jbBoardPill jbBoardPill--solid">EXPLORE FINANCIAL AID &amp; SCHOLARSHIPS</a>
              <a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--outline">2027 AID &amp; SCHOLARSHIP PACKET (PDF)</a>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Merit, Academic & Talent Scholarships')}</h3></div>
          <div class="col-lg-9">
            <p>Jiddah Islamic Schools proudly invests in <strong>exceptional, intelligent, and gifted learners</strong> — awarding competitive, merit-based scholarships to incoming and continuing scholars who distinguish themselves through rigorous written screening, oral recitation, or live talent auditions. Every scholar must pass Jiddah’s <strong>Competitive Screening Exam &amp; Selection Panel Interview</strong> and uphold exemplary Adab and academic standing each term to retain their award:</p>
            <ul class="jbGoldChevList">
              <li><strong>Academic Distinction &amp; PLE/IPLE Candidate Scholarship (P.5 – P.7):</strong> Competitive <strong>25% to 100% tuition remission</strong> for exceptionally bright incoming or continuing learners achieving top scores in Jiddah’s written Scholarship Screening Exam (Mathematics, English, Science, SST &amp; Islamic Theology) and Panel Interview — elevating our national UNEB PLE &amp; UMEA IPLE excellence.</li>
              <li><strong>Young Hafidh &amp; Qur’an Recitation Excellence Scholarship:</strong> Awarded to gifted Qur’an memorizers and Tajweed reciters demonstrating verified Juz milestones, accuracy, and serene vocal mastery during a live <strong>Oral Recitation Audition</strong> before our Senior Tahfeedh Sheikhs.</li>
              <li><strong>CAPE Leadership, Sports &amp; Creative Arts Talent Award:</strong> Partial tuition scholarships for standout scholars demonstrating rare promise in <strong>Sports (Swimming, Football, Netball, Athletics)</strong>, <strong>Arabic &amp; English Debate / Public Speaking</strong>, or <strong>Islamic Calligraphy &amp; Visual Arts</strong>, vetted via live campus trial or 6–10 piece portfolio review.</li>
            </ul>
            <p style="font-size:13.8px;color:#44554C;"><em>While applications may be submitted ahead of placement, scholars must be formally admitted to Jiddah Islamic Schools and pass the Selection Committee’s screening interview to activate any scholarship. Annual renewal requires maintaining Division 1 / top-quartile academic performance, ≥95% attendance, and exemplary Islamic Adab.</em></p>
            <div class="jbAffordBtnRow">
              <a href="/orphans-bursary#merit-scholarships" class="jbBoardPill jbBoardPill--solid">VIEW MERIT SCHOLARSHIP CRITERIA</a>
              <a href="/admissions-portal#apply" class="jbBoardPill jbBoardPill--outline">BOOK SCREENING EXAM</a>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('External Sponsorships & Official 2027 Packets')}</h3></div>
          <div class="col-lg-9">
            <div class="accordion accordionTwo accordionGroup" style="margin-bottom:26px;">
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>EXTERNAL, MOSQUE ZAKAH &amp; COMMUNITY SPONSORSHIP OPPORTUNITIES</h6></div>
                <div class="accordionContent _bg-white">
                  <p>Beyond internal school awards, Jiddah actively assists qualified families in connecting with external education sponsors — including <strong>Local Friday Mosque Zakah Funds</strong>, <strong>Ugandan Diaspora Kafalah Circles</strong>, <strong>Islamic Humanitarian NGOs</strong>, and <strong>Corporate / Employer Education Support Schemes</strong>.</p>
                  <p style="margin-bottom:0;">Sponsors receive official Bursar pro-forma invoices, stamped SchoolPay/Bank receipts, and termly scholar progress updates (with parental consent). Contact our Main Office on <strong>+256 705 399 893</strong> or contribute directly via our <a href="/donate">Sadaqah Jariyah &amp; Scholars Fund</a>.</p>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>SCHOLARSHIP SCREENING, INTERVIEW &amp; RENEWAL STANDARDS</h6></div>
                <div class="accordionContent _bg-white">
                  <p>To protect integrity and ensure every shilling reaches truly deserving learners, every Merit Scholarship and Financial Aid applicant undergoes a <strong>three-stage verification</strong>: (1) Written Academic / Hifdh / Talent Evaluation or Household Means Verification, (2) Private Parent &amp; Scholar Panel Interview at Nsaggu Campus, and (3) Formal Board Finance &amp; Admissions Subcommittee Approval Letter. All awards are reviewed at the close of each academic year.</p>
                </div>
              </div>
            </div>

            <div class="jbDownloadRows">
              <div class="jbDownloadRow"><span>Jiddah 2027 Fee Structure, Discounts &amp; Payment Plans (PDF)</span><a href="/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>2027 Scholarships, Bursaries &amp; Financial Aid Packet (PDF)</span><a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>Official Term 1 2027 Parent &amp; Fees Circular (PDF)</span><a href="/files/Jiddah_Term1_2027_Parent_Circular.pdf" download>Download File</a></div>
              <div class="jbDownloadRow"><span>2027 Full-Time Tahfeedh 22-Item Fee Breakdown (PDF)</span><a href="/files/Jiddah_Tahfeedh_Circular_2027.pdf" download>Download File</a></div>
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
            <p>Preparing children for a new term can take an entire weekend of shopping across Kampala and Wakiso. To give busy parents genuine convenience without compromising quality, Jiddah Islamic Schools offers two completely equal options on Reporting Day (<strong>30–31 January 2027</strong> for Boarders; <strong>1 February 2027</strong> for Day scholars):</p>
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

        <div class="row jbAffordRow" data-jb-req-tabs>
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Termly Checklists by Track')}</h3></div>
          <div class="col-lg-9">
            <div class="jbDirTabs" role="tablist" aria-label="Select requirements checklist track" style="margin-bottom:22px;">
              <button type="button" class="jbDirTab active" data-req-tab="boarding">Boarding Primary (P.1–P.7)</button>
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
                    <tr><td><strong>Personal Dormitory Trunk</strong></td><td>3–4&quot; mattress, 2 bedsheets, blanket, mosquito net, lockable suitcase, basin, towel, Mushaf &amp; prayer mat</td><td>Clearly label every garment and metallic plate/cup with the pupil’s name</td></tr>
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
                    <tr><td><strong>Sugar</strong></td><td>3 kg per term (P.1–P.5 Day)</td><td>Supports daily warm school porridge &amp; tea</td></tr>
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
// 4. /orphans-bursary  (Scholarships, Bursaries & Financial Aid — Merit + Need-Based + Sibling Discounts + Orphans Kafalah!)
// =========================================================================
data['orphans-bursary'] = {
  mode: 'rich-html',
  title: 'Scholarships, Bursaries & Financial Aid | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-faith.webp', 'Scholarships, Bursaries & Aid', 'Rewarding academic brilliance and Qur’anic mastery while uplifting financially challenged families and orphaned scholars — every award vetted through transparent screening, interviews, and dignity.'),

    `<div class="jbMissionClimax" style="padding-bottom:44px;">
      <div class="jbMissionClimaxStrip">— MERIT EXCELLENCE · COMPASSIONATE ACCESS · TRANSPARENT SCREENING —</div>
      <div class="container jbMissionClimaxBody">
        <p class="jbMissionClimaxQuote" style="font-size:clamp(19px,2.1vw,25px) !important;">${sc('Every scholarship and bursary scholar wears the exact same uniform, thrives in the same classrooms, and earns their place through verified merit or confidential need review.')}</p>
      </div>
    </div>`,

    `<div class="contentArea contentAreaLarge _bg-white content-style jbAffordPage">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1120px;">

        <div class="row jbAffordRow" id="merit-scholarships">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Merit & Talent Scholarships')}</h3></div>
          <div class="col-lg-9">
            <p>True to our motto <em>Strive For Life And Here After</em>, Jiddah Islamic Schools actively attracts and rewards <strong>exceptionally bright, disciplined, and talented young learners</strong> across Uganda. Merit scholarships are strictly competitive — awarded only after a learner passes Jiddah’s written Scholarship Screening Exam, oral recitation, or live talent trial plus a Selection Panel Interview:</p>
            <div class="jbCorridorGrid" style="margin-top:20px;">
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Merit 01</span>
                <h5>${sc('Academic Excellence & PLE/IPLE Award')}</h5>
                <p><strong>25%–100% tuition remission</strong> for outstanding P.5–P.7 scholars who achieve top distinction in Jiddah’s written Mathematics, English, Science, SST &amp; Theology Screening Exam and Headteacher Panel Interview.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Merit 02</span>
                <h5>${sc('Young Hafidh & Qur’an Mastery Award')}</h5>
                <p>Dedicated merit tuition support for gifted Qur’an memorizers and Tajweed reciters passing an <strong>Oral Recitation Audition</strong> before our Senior Tahfeedh Sheikhs with verified Juz milestones.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Merit 03</span>
                <h5>${sc('CAPE Sports, Debate & Arts Talent Award')}</h5>
                <p>Partial tuition scholarships for standout talent in <strong>Swimming, Football, Netball, Athletics, Arabic/English Eloquence, or Islamic Calligraphy</strong> vetted via live campus trial or portfolio review.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Need-Based Aid, Hardship & Kafalah')}</h3></div>
          <div class="col-lg-9">
            <p>Alongside merit excellence, Jiddah’s Board of Governors and community Waqf partners extend compassionate, confidential tuition assistance to <strong>both financially challenged parents and orphaned scholars</strong>:</p>
            <div class="jbCorridorGrid" style="margin-top:20px;">
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Aid 01</span>
                <h5>${sc('Financially Challenged Families Grant')}</h5>
                <p>Confidential partial tuition relief for hardworking low-income parents, single-parent households, or families navigating sudden economic/medical hardship — vetted via household screening and Imam/LC1 confirmation.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Aid 02</span>
                <h5>${sc('Orphans Kafalah Sponsorship')}</h5>
                <p>Partial or comprehensive tuition, boarding, and uniform sponsorship for single and total orphans verified through official NIRA death certificates and paired with school Waqf or diaspora sponsors.</p>
              </div>
              <div class="jbCorridorCard">
                <span class="jbCorridorBadge">Aid 03</span>
                <h5>${sc('Multi-Child & Flexible Family Plans')}</h5>
                <p>Tiered sibling tuition discounts for households enrolling <strong>2nd, 3rd, and 4th+ children</strong> simultaneously, plus Bursar-approved 3-month standing payment schedules.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Screening, Verification & Interview Process')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:22px;">Every Merit Scholarship, Need-Based Grant, and Orphans Kafalah application undergoes a structured, fair, and confidential <strong>three-step vetting process</strong> opening <strong>11 January 2027</strong>:</p>
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>1. SUBMIT SCREENING DOSSIER &amp; OFFICIAL VERIFICATION DOCUMENTS</h6></div>
                <div class="accordionContent _bg-white" style="display:block;">
                  <div class="jbAccSplit">
                    <ul class="jbGoldChevList" style="margin:0 !important;">
                      <li><strong>All Applicants:</strong> Learner NIRA Birth Certificate, two recent passport photos, latest 2 termly school report cards, and formal Admission Application.</li>
                      <li><strong>Merit Academic / Hifdh / CAPE Applicants:</strong> Teacher recommendation letter, previous examination results or Hifdh Juz logbook, and creative/sports portfolio (if applicable).</li>
                      <li><strong>Financially Challenged Parents (Need-Based Aid):</strong> Confidential Household Means Statement plus a signed <strong>Mosque Imam or LC1 Chairperson Verification Letter</strong>.</li>
                      <li><strong>Orphans Kafalah Applicants:</strong> Official NIRA Death Certificate(s) of deceased parent(s) alongside guardian ID and LC1/Imam verification.</li>
                    </ul>
                    <div><a href="/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbBoardPill jbBoardPill--solid">DOWNLOAD 2027 PACKET (PDF)</a></div>
                  </div>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>2. COMPETITIVE EXAM / AUDITION &amp; CONFIDENTIAL PANEL INTERVIEW</h6></div>
                <div class="accordionContent _bg-white"><p>Merit candidates sit Jiddah’s timed <strong>Scholarship Screening Exam</strong> (or Qur’an Oral Audition / CAPE Trial) at Nsaggu Campus, while Need-Based and Kafalah guardians meet privately with the Headteacher and Bursar (Monday – Friday, 8:00 AM – 5:00 PM; call <strong>+256 745 527 821</strong> for a discreet appointment). This ensures every shilling goes strictly to genuinely deserving and committed scholars.</p></div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>3. 5-DAY COMMITTEE DECISION, AWARD LETTER &amp; ANNUAL RENEWAL</h6></div>
                <div class="accordionContent _bg-white"><p>The Headteacher, Bursar, Director of Studies, and Governance Finance Subcommittee review every verified file within 5 working days and issue a signed, confidential <strong>Scholarship or Financial Aid Award Letter</strong>. Renewal each year requires sustained academic diligence (Division 1 / top-quartile progress for Merit awards), ≥95% attendance, and exemplary Islamic Adab.</p></div>
              </div>
            </div>
          </div>
        </div>

      </div></div>
    </div>`,

    `<div class="jbBoardAlignBand">
      <div class="container" style="max-width: 860px; text-align: center;">
        <h3 style="font-family:'ITC Leawood W03 Bold',serif;color:#F2B830;font-size:26px;margin-bottom:12px;">${sc('Sponsor a Deserving Scholar — Sadaqah Jariyah')}</h3>
        <p>Parents, alumni, mosques, and Ugandan diaspora well-wishers can transparently fund an <strong>Orphan Scholar, Financially Challenged Family, or Gifted Young Hafidh / Merit Scholar</strong> with official Bursar receipts and anonymized termly progress reports.</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">
          <a href="/donate" class="jbBoardPill jbBoardPill--solid">DONATE TO SCHOLARS &amp; AID FUND</a>
          <a href="/school-fees" class="jbBoardPill jbBoardPill--outline" style="background:transparent;color:#fff !important;border-color:#F2B830;">VIEW AFFORDING JIDDAH &amp; FEES</a>
        </div>
      </div>
    </div>`,

    quickMenu(admQuickLinks),
  ],
};

// =========================================================================
// 5. /diaspora-and-transfers  (International-students + Transfer-Students!)
// =========================================================================
data['diaspora-and-transfers'] = {
  mode: 'rich-html',
  title: 'Diaspora Families & Transfer Pupils | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/about/card-boarding.webp', 'Diaspora & Transfers', 'Welcoming Ugandan diaspora families living abroad and transferring pupils from across Uganda and East Africa into our serene, high-performing boarding and academic community.'),

    `<div class="contentArea contentAreaSmall _bg-gray-light content-style jbBoardIntro">
      <div class="contentAreaWrap"><div class="container" style="max-width: 960px;">
        <p style="font-size:16px;color:#2A3730;margin-bottom:14px;">Jiddah Islamic Schools welcomes new boarding scholars from Ugandan diaspora families (UK, UAE, USA, Europe, Kenya, and South Sudan) as well as mid-year and start-of-year transfer pupils into Nursery, Primary 1–6, and Full-Time Tahfeedh. To begin admission, families provide:</p>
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
            <p style="margin-bottom:20px;">Pupils transferring from another Ugandan or international school into Primary 1–Primary 6 (or Full-Time Tahfeedh) complete three clear steps:</p>
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>1. COMPLETE ONLINE APPLICATION &amp; REPORT UPLOAD</h6></div>
                <div class="accordionContent _bg-white" style="display:block;">
                  <div class="jbAccSplit">
                    <ul class="jbGoldChevList" style="margin:0 !important;">
                      <li><strong>Academic Records:</strong> Submit your child’s two most recent end-of-term report cards and current class level.</li>
                      <li><strong>Qur’an &amp; Islamic Background:</strong> Note whether your child is new to Arabic/Yasarnah or already reading/memorizing — our teachers provide gentle bridging support for every transfer learner.</li>
                    </ul>
                    <div><a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">APPLY TO JIDDAH</a></div>
                  </div>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>2. IN-PERSON ASSESSMENT &amp; CAMPUS TOUR AT NSAGGU</h6></div>
                <div class="accordionContent _bg-white"><p>Meet our Director of Studies and Headteacher at Nsaggu Campus (Monday – Friday, 8:00 AM – 5:00 PM) for a supportive placement evaluation in English, Mathematics, and Qur’an readiness (assessment fee: UGX 20,000).</p></div>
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
// 6. /transport-zones  (Studio Safety Icons + Executive Table + Vector Road Map!)
// =========================================================================
data['transport-zones'] = {
  mode: 'rich-html',
  title: 'School Transport Zones & Directions | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/school-van.webp', 'Transport & Directions', 'Supervised Day-scholar school van routes across four published Wakiso & Nakawuka Road fare zones — plus our official corridor road map and live campus pin.'),

    `<div class="contentArea contentAreaLarge _bg-white content-style jbFindUsPage">
      <div class="contentAreaWrap"><div class="container">
        <div class="jbAspectBlock" style="margin-bottom:58px;">
          <div class="jbAspectImg"><img src="/images/admissions/school-van.webp" alt="Jiddah Islamic Schools matron welcoming uniformed pupils aboard supervised school minibus" width="1280" height="720" /></div>
          <div class="jbAspectCard">
            <h5>${sc('Safe, Punctual School Vans to Nsaggu')}</h5>
            <p>Jiddah Islamic Schools operates dedicated school vans across four published Nakawuka Road and Wakiso District fare zones so Day scholars in Nursery through Primary 5 arrive rested for morning assembly and return safely to their authorized home stage every afternoon.</p>
            <p style="margin-top:12px !important;"><strong>Boarding Note:</strong> Primary 6, Primary 7, and Full-Time Tahfeedh are strictly Boarding programmes and do not require daily van transport.</p>
          </div>
        </div>

        <div class="jbWhyTrackGrid" style="margin-bottom:58px;">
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

        <div class="row jbAffordRow" style="border-bottom:0;padding-bottom:0;">
          <div class="col-lg-3"><h3 class="jbSideTitle">${sc('Day-Scholar Transport Zones')}</h3></div>
          <div class="col-lg-9">
            <p style="margin-bottom:14px;">Published termly Day-scholar school van fares serving Nsaggu Campus (confirm exact pickup stage timing with our Transport Coordinator on <strong>+256 788 057 499</strong>):</p>
            <div class="jbTableWrap">
              <table class="jbFeeTable">
                <thead>
                  <tr>
                    <th>Transport Zone &amp; Stages</th>
                    <th class="jbNumHead">Termly Van Fare (UGX)</th>
                    <th>Corridor Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Zone 1 &middot; Butega / Nankonge / Nkungulutale</strong></td>
                    <td class="jbNumCell">UGX 150,000</td>
                    <td>Immediate Nsaggu – Nakawuka neighbourhood stages</td>
                  </tr>
                  <tr>
                    <td><strong>Zone 2 &middot; Nalubudde / Kisozi</strong></td>
                    <td class="jbNumCell">UGX 200,000</td>
                    <td>Mid-corridor Nakawuka Road residential stages</td>
                  </tr>
                  <tr>
                    <td><strong>Zone 3 &middot; Nakigalala / Kasenge</strong></td>
                    <td class="jbNumCell">UGX 300,000</td>
                    <td>Kasenge – Buddo junction &amp; Nakigalala feeders</td>
                  </tr>
                  <tr>
                    <td><strong>Zone 4 &middot; Nakawuka / Kinaawa</strong></td>
                    <td class="jbNumCell">UGX 350,000</td>
                    <td>Extended Nakawuka Trading Centre &amp; Kinaawa approach</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style="font-size:14px;color:#55625C;margin-top:12px;"><em>Tip: Families comparing Day + Zone 3 or 4 Transport versus Boarding can model both options side-by-side on our <a href="/school-fees">2027 Budget Estimator</a>.</em></p>
          </div>
        </div>
      </div></div>
    </div>`,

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
// 7. /admissions-faq  (HSPT + Events & Documents 9-Card Grid + FAQ Accordions!)
// =========================================================================
data['admissions-faq'] = {
  mode: 'rich-html',
  title: 'Placement Assessment, FAQ & 2027 Documents | Jiddah Islamic Schools',
  banner: null,
  hasSubfooter: false,
  sections: [
    banner('/images/admissions/assessment-desk.webp', 'Assessment, FAQ & Documents', 'Everything families need for Term 1 2027 — our warm placement assessment guide, all official downloadable circulars and checklists, and clear answers to parent questions.'),

    `<div class="contentArea contentAreaSmall _bg-white content-style jbBrandIntro">
      <div class="contentAreaWrap"><div class="container" style="max-width: 860px; text-align: center;">
        <p style="font-size:16.5px;line-height:1.72;color:#2E3A34;margin-bottom:24px;">Jiddah Islamic Schools holds friendly, one-on-one placement assessments throughout our admissions window so every Nursery, Primary, and Tahfeedh learner is placed in the exact class where they will feel confident and supported. Submit your online inquiry ahead of arrival to expedite campus check-in.</p>
        <a href="/admissions-portal" class="jbBoardPill jbBoardPill--solid">REGISTER FOR 2027 ASSESSMENT</a>
      </div></div>
    </div>`,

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
              <li>Two sharpened pencils or a pen, and your child’s calm, rested morning smile</li>
              <li>Photocopy of the learner’s <strong>NIRA Birth Certificate</strong> &amp; two recent passport photographs</li>
              <li>Latest academic report card (for learners entering Primary 1–Primary 6)</li>
              <li><strong>UGX 20,000</strong> placement assessment fee payable at the Bursar Office (receipt issued immediately)</li>
            </ul>

            <h5 class="jbAffordSubHead">Supportive, Holistic Evaluation</h5>
            <p>We never use a single written paper to judge a child. For Nursery applicants, assessment is a playful readiness chat with our Early Childhood educators; for Primary entrants, teachers look kindly at English reading, foundational numeracy, prior reports, and basic Qur’an familiarity so we can tailor coaching from Week 1.</p>
          </div>
        </div>
      </div></div>
    </div>`,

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

    `<div class="contentArea contentAreaMedium _bg-gray-light content-style">
      <div class="contentAreaWrap"><div class="container" style="max-width: 1020px;">
        <h3 class="jbBoardSecTitle" style="margin-bottom:24px !important;">${sc('Frequently Asked Admissions Questions')}</h3>
        <div class="accordion accordionTwo accordionGroup">
          <div class="accordionWrap active">
            <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>WHAT AGES &amp; CLASSES DOES JIDDAH ADMIT?</h6></div>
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
console.log('Upgraded ALL 7 Admissions pages with studio illustrations, Strive Forward chevron band, white spotlight & tabular tables!');
