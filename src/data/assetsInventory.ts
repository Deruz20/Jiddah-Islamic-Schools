export type AssetSourceType =
  | 'Real 2026 Wide Campus Photo'
  | 'Licensed Stock (Unsplash)'
  | 'Designed Placeholder'
  | 'Click-to-Play Video Poster'
  | 'Official Vector Crest';

export interface AssetSlot {
  slotId: string;
  name: string;
  pages: { label: string; href: string }[];
  purpose: string;
  spec: string;
  sourceType: AssetSourceType;
  currentPath: string;
  licenseNote: string;
  schoolMustSupply: string;
}

export const ASSET_SLOTS: AssetSlot[] = [
  {
    slotId: 'BRAND-01',
    name: 'Official School Crest (Vector SVG)',
    pages: [{ label: 'All Pages (Header, Footer, Favicon)', href: '/' }],
    purpose: 'Primary institutional identity mark across light and dark forest surfaces',
    spec: 'Vector SVG (4:5 aspect, <= 35 KB raw / ~10 KB gzip)',
    sourceType: 'Official Vector Crest',
    currentPath: '/brand/jiddah-crest.svg & /brand/jiddah-crest-light.svg',
    licenseNote: 'Losslessly extracted from official JIDDA ISLAMIC.pdf (Adobe Illustrator vector)',
    schoolMustSupply: 'Confirmed final — no replacement needed unless crest wording changes.',
  },
  {
    slotId: 'HERO-01',
    name: 'Homepage Hero Campus Facade',
    pages: [{ label: 'Homepage', href: '/' }, { label: 'About MegaMenu', href: '/about' }],
    purpose: 'Full-width above-the-fold architectural anchor establishing Nsaggu campus authenticity',
    spec: '16:9 landscape · 1200×675 desktop / 680×383 mobile WebP (<= 90 KB desktop, <= 35 KB mobile)',
    sourceType: 'Real 2026 Wide Campus Photo',
    currentPath: '/images/preview/campus-facade-wide-desktop.webp',
    licenseNote: 'Real 2026 Jiddah school photo (wide rear view, zero child close-ups)',
    schoolMustSupply: 'Approve keeping this wide 2026 facade photo or send an updated sunlit wide campus exterior shot.',
  },
  {
    slotId: 'CAMPUS-01',
    name: 'Nsaggu Assembly Courtyard & Classroom Block',
    pages: [
      { label: 'Homepage (Visit Band)', href: '/' },
      { label: 'Campus & Facilities', href: '/about/facilities' },
      { label: 'Admissions Overview', href: '/admissions' },
    ],
    purpose: 'Shows neat orange & forest-green uniforms facing the Primary classroom block',
    spec: '16:9 landscape · 1200×675 desktop / 680×383 mobile WebP (<= 85 KB)',
    sourceType: 'Real 2026 Wide Campus Photo',
    currentPath: '/images/preview/campus-courtyard-wide-desktop.webp',
    licenseNote: 'Real 2026 Jiddah school photo (wide rear angle, zero close-up faces)',
    schoolMustSupply: 'Approve for launch or supply additional wide shots of classrooms, compound, and assembly.',
  },
  {
    slotId: 'VIDEO-01',
    name: 'Campus Tour & Admissions Film (Click-to-Play)',
    pages: [{ label: 'Homepage Hero / Visit', href: '/' }, { label: 'Book a Visit', href: '/admissions/visit' }],
    purpose: 'Click-to-play 45–90 second campus walk-through; never auto-loads on mobile data',
    spec: '16:9 poster WebP (<= 45 KB) + optional compressed MP4/WebM (720p, <= 6 MB, loaded only on click)',
    sourceType: 'Click-to-Play Video Poster',
    currentPath: '/images/preview/campus-facade-wide-desktop.webp (poster only; video pending)',
    licenseNote: 'Zero video bytes loaded on page view; opens lightweight modal on click',
    schoolMustSupply: 'Optional: approve editing a clean 60-second consent-cleared campus walk-through clip (excluding raw 1.69 GB duplicates).',
  },
  {
    slotId: 'STOCK-01',
    name: 'Sunlit Classroom Learning Atmosphere',
    pages: [
      { label: 'Academics Hub', href: '/academics' },
      { label: 'Lower & Upper Primary', href: '/academics/upper-primary' },
    ],
    purpose: 'Editorial visual accompanying NCDC Nursery–P.7 curriculum & classroom excellence',
    spec: '3:2 landscape · 800×533 WebP (<= 40 KB)',
    sourceType: 'Licensed Stock (Unsplash)',
    currentPath: '/images/stock/stock-academics-classroom.webp',
    licenseNote: 'Unsplash License — Photo by Andrew Bright (YlEqSFHPP-o); visibly tagged Stock',
    schoolMustSupply: 'Replace with a wide, sunlit photograph of an actual Jiddah classroom or library (consent-safe).',
  },
  {
    slotId: 'STOCK-02',
    name: 'Holy Qur’an & Tahfeedh Study Visual',
    pages: [
      { label: 'Tahfeedh Programme', href: '/tahfeedh' },
      { label: 'Tahfeedh Curriculum', href: '/tahfeedh/curriculum' },
      { label: 'Theology & P.6 IPLE', href: '/academics/theology-and-iple' },
    ],
    purpose: 'Respectful editorial visual for Qur’an memorization and the six classical texts',
    spec: '3:2 landscape · 720×480 WebP (<= 40 KB)',
    sourceType: 'Licensed Stock (Unsplash)',
    currentPath: '/images/stock/stock-tahfeedh-quran.webp',
    licenseNote: 'Unsplash License — Photo by Malik Shibly (lKbz2ejxYbA); visibly tagged Stock',
    schoolMustSupply: 'Replace with a real wide photo of Jiddah’s Tahfeedh hall / Qur’an circles (no close-ups without consent).',
  },
  {
    slotId: 'STOCK-03',
    name: 'CAPE Outdoor Sports Pitch',
    pages: [
      { label: 'CAPE & Sports', href: '/campus-life/cape-and-sports' },
      { label: 'Campus Life Hub', href: '/campus-life' },
    ],
    purpose: 'Clean outdoor athletics ground visual paired with Jiddah’s four CAPE sports houses',
    spec: '3:2 landscape · 720×480 WebP (<= 40 KB)',
    sourceType: 'Licensed Stock (Unsplash)',
    currentPath: '/images/stock/stock-cape-pitch.webp',
    licenseNote: 'Unsplash License — Photo by Sandro Schuh (HgwY_YQ1m0w); visibly tagged Stock',
    schoolMustSupply: 'Replace with wide field/sports-day photos from Nsaggu campus (no swimming photos unless consent cleared).',
  },
  {
    slotId: 'STOCK-04',
    name: 'Faith, Ramadhan & Mosque Life Visual',
    pages: [
      { label: 'Faith & Tarbiyah', href: '/faith' },
      { label: 'Ramadhan, Sunnah & Eid', href: '/faith/ramadhan-and-eid' },
    ],
    purpose: 'Dignified green-and-gold Qur’an & dates still life supporting Ramadhan & Adhkar pages',
    spec: '3:2 landscape · 800×533 WebP (<= 45 KB)',
    sourceType: 'Licensed Stock (Unsplash)',
    currentPath: '/images/stock/stock-faith-ramadhan.webp',
    licenseNote: 'Unsplash License — Photo by Abdullah Arif (Dxi6KbpvUgA); visibly tagged Stock',
    schoolMustSupply: 'Replace with a clean architectural photograph of the campus Masjid interior/exterior.',
  },
  {
    slotId: 'SLOT-MOSQUE',
    name: 'Nsaggu Campus Mosque Architectural Photo',
    pages: [{ label: 'Campus & Facilities', href: '/about/facilities' }, { label: 'Faith & Tarbiyah', href: '/faith' }],
    purpose: 'Authentic visual of daily congregational prayer & evening Adhkar venue',
    spec: '16:10 landscape · 960×600 WebP (<= 65 KB)',
    sourceType: 'Designed Placeholder',
    currentPath: 'Designed slot placeholder (960×600)',
    licenseNote: 'Zero stock mosque clichés used — real campus mosque required',
    schoolMustSupply: 'Provide 1–2 wide daylight photographs of the actual Jiddah campus mosque (empty or wide rear prayer view).',
  },
  {
    slotId: 'SLOT-STAFF',
    name: 'Leadership & Administration Portraits (5 Roles)',
    pages: [{ label: 'Leadership & Administration', href: '/about/leadership' }],
    purpose: 'Builds parent trust with verified faces of Headteacher, Deputy, Theology Lead, Bursar & Matron',
    spec: '1:1 square · 400×400 WebP per staff portrait (<= 30 KB each)',
    sourceType: 'Designed Placeholder',
    currentPath: 'Neutral forest-green SVG silhouettes (400×400)',
    licenseNote: 'Zero AI-generated faces — neutral geometric silhouettes only',
    schoolMustSupply: 'Supply clean, well-lit headshots (plain background) for Headteacher Luqman Swaleh Ngobi & confirmed department heads.',
  },
  {
    slotId: 'SLOT-MAP',
    name: 'Nsaggu School Gate GPS Map Embed / Static Pin',
    pages: [{ label: 'Location & Directions', href: '/about/location' }, { label: 'Contact Us', href: '/contact' }],
    purpose: 'One-tap Google Maps directions for visiting families along Nakawuka Road',
    spec: 'Verified Google Maps coordinates (lat/lng) + optional lightweight static map card (800×450)',
    sourceType: 'Designed Placeholder',
    currentPath: 'Static corridor route card (Natete → Munkabira)',
    licenseNote: 'Derived from official brochure road map (DSC_0291.JPG)',
    schoolMustSupply: 'Stand at the main Nsaggu school gate and send the Google Maps "Share Location" pin link.',
  },
];
