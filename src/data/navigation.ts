export interface NavLink {
  label: string;
  href: string;
  badge?: string;
  external?: boolean;
}

export interface MegaMenuPillar {
  id: string;
  label: string;
  title: string;
  eyebrow: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  visualStat: string;
  visualCaption: string;
  visualImage: string;
  visualIsStock?: boolean;
  links: NavLink[];
}

export const CURRENT_FAMILIES_LINKS: NavLink[] = [
  { label: 'Current Families Hub', href: '/families' },
  { label: 'Parent Circulars & Notices', href: '/families/circulars' },
  { label: '2027 Fee Structure & Payments', href: '/admissions/fees' },
  { label: 'Term Requirements & Buy-Out', href: '/admissions/requirements' },
  { label: 'Uniform Guide', href: '/families/uniforms' },
  { label: '2027 Term Calendar', href: '/calendar' },
  { label: 'Daily Boarding Schedule', href: '/campus-life/daily-programme' },
  { label: 'Safety, Meals & Nutrition', href: '/campus-life/safety-and-nutrition' },
  { label: 'Visitation & Careers Day', href: '/families/visitation' },
  { label: 'Parent Portal', href: '/families/portal', badge: 'Planned' },
];

export const UTILITY_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Fees Guide', href: '/admissions/fees' },
  { label: 'Contact Us', href: '/contact' },
];

export const MEGA_MENU_PILLARS: MegaMenuPillar[] = [
  {
    id: 'about',
    label: 'About Us',
    eyebrow: 'Nsaggu, Wakiso District',
    title: 'About Jiddah Islamic',
    description:
      'Rooted in our motto "Strive For Life And Here After", Jiddah Islamic Nursery and Primary School unites strong NCDC secular education with structured Islamic character and "Parent Teachers" mentorship.',
    ctaLabel: 'Explore Our School',
    ctaHref: '/about',
    visualStat: 'Nursery – P.7',
    visualCaption: 'Day & Boarding plus Dedicated Residential Tahfeedh on Nakawuka Road',
    visualImage: '/images/preview/campus-facade-wide-mobile.webp',
    links: [
      { label: 'Welcome & School Overview', href: '/about' },
      { label: 'Mission, Ethos & Parent Teachers', href: '/about/mission-and-ethos' },
      { label: 'Leadership & Administration', href: '/about/leadership' },
      { label: 'Campus & Facilities', href: '/about/facilities' },
      { label: 'Nsaggu Road Map & Directions', href: '/about/location' },
      { label: 'News & Announcements', href: '/news' },
      { label: '2027 Term Calendar', href: '/calendar' },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    eyebrow: '2027 Intake & Interviews',
    title: 'Join Our Community',
    description:
      'Admissions interviews for Term 1 2027 open Monday, 11 January 2027 (8:00 AM – 5:00 PM). Review transparent tuition, requirements buy-out options, and our Orphans Bursary pathway.',
    ctaLabel: 'Start Application',
    ctaHref: '/admissions/apply',
    visualStat: '11 Jan 2027',
    visualCaption: 'Term 1 Admissions Interviews open daily, 8:00 AM – 5:00 PM',
    visualImage: '/images/preview/campus-courtyard-wide-mobile.webp',
    links: [
      { label: 'How to Apply & 2027 Intake', href: '/admissions' },
      { label: 'Online Pre-Registration Form', href: '/admissions/apply' },
      { label: '2027 Fee Structure', href: '/admissions/fees' },
      { label: 'Requirements & Buy-Out Guide', href: '/admissions/requirements' },
      { label: 'Orphans Bursary Program', href: '/admissions/bursaries' },
      { label: 'Book a Campus Visit', href: '/admissions/visit' },
      { label: 'Admissions & Boarding FAQs', href: '/admissions/faq' },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    eyebrow: 'NCDC, UNEB PLE & IPLE',
    title: 'Integrated Excellence',
    description:
      'Structured academic progression from Early Childhood Nursery through P.1–P.3 Thematic, P.4 Transition, and strictly Boarding P.6–P.7 preparation for both P.6 IPLE and P.7 UNEB PLE.',
    ctaLabel: 'Explore Academics',
    ctaHref: '/academics',
    visualStat: 'P.6 IPLE + P.7 PLE',
    visualCaption: 'Dual Islamic and national primary examination readiness',
    visualImage: '/images/stock/stock-academics-classroom.webp',
    visualIsStock: true,
    links: [
      { label: 'Integrated Academic Model', href: '/academics' },
      { label: 'Nursery (Baby, Middle, Top)', href: '/academics/nursery' },
      { label: 'Lower Primary (P.1 – P.3)', href: '/academics/lower-primary' },
      { label: 'Upper Primary (P.4 – P.7)', href: '/academics/upper-primary' },
      { label: 'Theology & P.6 IPLE Track', href: '/academics/theology-and-iple' },
      { label: 'Academic Results & Standards', href: '/academics/results' },
    ],
  },
  {
    id: 'tahfeedh',
    label: 'Tahfeedh',
    eyebrow: 'Full-Time Residential Hifdh',
    title: 'Tahfeedh Programme',
    description:
      'Dedicated boarding Qur’an memorization paired with six classical Islamic sciences including Kitaabu Tawheed, Al-Arba’uuna Al-Nawawiyyah, Umdatul Ahkaam, and Buluughul Maraam.',
    ctaLabel: 'Explore Tahfeedh',
    ctaHref: '/tahfeedh',
    visualStat: '6 Classical Texts',
    visualCaption: 'Full-time Hifdh boarding for girls under 18 and boys under 15',
    visualImage: '/images/stock/stock-tahfeedh-quran.webp',
    visualIsStock: true,
    links: [
      { label: 'Programme Overview', href: '/tahfeedh' },
      { label: 'Hifdh & Classical Texts Syllabus', href: '/tahfeedh/curriculum' },
      { label: 'Admissions, Fees & Uniforms', href: '/tahfeedh/admissions-and-fees' },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    eyebrow: 'Boarding, CAPE & Care',
    title: 'Whole-Child Campus Life',
    description:
      'Structured 4:00 AM – 10:00 PM boarding discipline, balanced meals with strict campus food-safety controls, and 2027 CAPE enrichment across swimming, football, netball, fire safety, and running.',
    ctaLabel: 'Explore Campus Life',
    ctaHref: '/campus-life',
    visualStat: '5 CAPE Disciplines',
    visualCaption: 'Swimming, Football, Netball, Fire Safety & Running',
    visualImage: '/images/stock/stock-cape-pitch.webp',
    visualIsStock: true,
    links: [
      { label: 'Day & Boarding Life Overview', href: '/campus-life' },
      { label: 'Daily Boarding Schedule', href: '/campus-life/daily-programme' },
      { label: 'CAPE, Sports & House Teams', href: '/campus-life/cape-and-sports' },
      { label: 'Safety, Nutrition & Health', href: '/campus-life/safety-and-nutrition' },
      { label: 'Careers Day & Holiday Support', href: '/campus-life/holidays-and-careers' },
    ],
  },
  {
    id: 'faith',
    label: 'Faith & Tarbiyah',
    eyebrow: 'Salah, Adab & Sunnah',
    title: 'Faith in Daily Action',
    description:
      'All five daily congregational prayers, morning and evening Adhkar, Aqeedah and Adab instruction, Ramadhan devotion, and optional Monday/Thursday Sunnah fasts for P.4–P.7 learners.',
    ctaLabel: 'Explore Faith Life',
    ctaHref: '/faith',
    visualStat: '5 Daily Prayers',
    visualCaption: 'Congregational Salah, Adhkar, and respectful Islamic Adab',
    visualImage: '/images/stock/stock-faith-ramadhan.webp',
    visualIsStock: true,
    links: [
      { label: 'Islamic Upbringing & Salah', href: '/faith' },
      { label: 'Ramadhan, Sunnah Fasts & Eid', href: '/faith/ramadhan-and-eid' },
      { label: 'Adab & Parent-Teacher Mentoring', href: '/faith/adab-and-mentoring' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Academics & Faith',
    links: [
      { label: 'Nursery (ECD)', href: '/academics/nursery' },
      { label: 'Primary (P.1 – P.7)', href: '/academics/upper-primary' },
      { label: 'Theology & P.6 IPLE', href: '/academics/theology-and-iple' },
      { label: 'Full-Time Tahfeedh', href: '/tahfeedh' },
      { label: 'Faith & Tarbiyah', href: '/faith' },
    ],
  },
  {
    title: 'Admissions & Families',
    links: [
      { label: 'Apply for 2027', href: '/admissions/apply' },
      { label: '2027 Fee Structure', href: '/admissions/fees' },
      { label: 'Requirements & Buy-Out', href: '/admissions/requirements' },
      { label: 'Orphans Bursary', href: '/admissions/bursaries' },
      { label: 'Current Families Hub', href: '/families' },
    ],
  },
  {
    title: 'Campus & Notices',
    links: [
      { label: 'Daily Boarding Schedule', href: '/campus-life/daily-programme' },
      { label: 'CAPE & Sports', href: '/campus-life/cape-and-sports' },
      { label: 'Safety & Nutrition', href: '/campus-life/safety-and-nutrition' },
      { label: '2027 Term Calendar', href: '/calendar' },
      { label: 'Contact & Directions', href: '/contact' },
    ],
  },
];
