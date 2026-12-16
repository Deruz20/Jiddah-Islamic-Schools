export interface NavLink {
  label: string;
  href: string;
  target?: '_self' | '_blank';
  iconClass?: string;
}

export interface MegaMenuPanel {
  id: 'mma' | 'mmb' | 'mmc' | 'mmd' | 'mme' | 'mmf' | 'mmh';
  triggerClass: 'mmaa' | 'mmbb' | 'mmcc' | 'mmdd' | 'mmee' | 'mmff' | 'mmhh';
  navLabel: string;
  mobileTitle: string;
  title: string;
  description: string;
  learnMoreHref: string;
  image: string;
  imageAlt: string;
  links: NavLink[];
}

export const SITE_INFO = {
  schoolName: 'Jiddah Islamic Schools',
  formalName: 'Jiddah Islamic Nursery and Primary School',
  shortName: 'Jiddah',
  tagline: 'Strive For Life And Here After',
  arabicName: 'مدرسة جدة الإسلامية للروضة والإبتدائية',
  addressLine1: 'Nsaggu, Nakawuka Road',
  addressLine2: 'Wakiso District · P.O. Box 34008, Kampala (U)',
  phone: '+256 705 399 893 / +256 745 527 821',
  altPhone: '+256 788 057 499 / +256 774 893 168',
  email: 'info@jiddahislamicschools.ac.ug',
  admissionsEmail: 'admissions@jiddahislamicschools.ac.ug',
  logo: '/images/logo.svg',
  logoStuck: '/images/logo-stuck.svg',
  footerLogo: '/brand/jiddah-crest-light.svg',
  accreditationLogo: '/images/accreditation-badge.svg',
  missionShort:
    'Jiddah Islamic Nursery and Primary School is a God-fearing, co-educational Islamic and academic community in Nsaggu that accompanies every child on their spiritual, intellectual, and personal journey — combining NCDC excellence, Holy Qur’an mastery, and noble character for success in this life and the Hereafter.',
  copyright: '© Copyright 2026 Jiddah Islamic Schools. All Rights Reserved.',
};

export const CURRENT_FAMILIES_LINKS: NavLink[] = [
  { label: 'Daily Announcements & Circulars', href: '/circulars' },
  { label: 'School Meals & Halal Menu', href: '/safety-and-nutrition' },
  { label: 'SIS Parent Portal', href: '/parent-portal' },
  { label: 'Daily Boarding Programme', href: '/daily-programme' },
  { label: 'Attendance & Reporting', href: '/boarding-life' },
  { label: 'Student & Parent Handbook', href: '/student-parent-handbook' },
  { label: '2027 Term Calendar', href: '/calendar' },
  { label: 'Safety & Campus Welfare', href: '/safety-and-nutrition' },
  { label: 'Guidance & Tarbiyah', href: '/adab-and-mentoring' },
  { label: 'Library & ICT Lab', href: '/ict-and-library' },
  { label: 'Parent–Teacher Association', href: '/parent-teacher-partnership' },
  { label: 'Visitation & Careers Day', href: '/visitation-day' },
  { label: 'PLE & IPLE Requirements', href: '/ple-and-iple' },
  { label: 'Uniform & Scholastic Shop', href: '/spirit-shop' },
  { label: 'Transport Routes & Zones', href: '/transport-zones' },
];

export const UTILITY_LEFT_LINKS: NavLink[] = [
  { label: 'Home', href: '/', iconClass: 'fa fa-home' },
  { label: 'SIS Login', href: '/parent-portal', iconClass: 'fas fa-globe' },
  { label: 'Calendar', href: '/calendar', iconClass: 'fas fa-calendar' },
];

export const UTILITY_RIGHT_LINKS: NavLink[] = [
  { label: 'Uniform Store', href: '/spirit-shop' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const HEADER_CTAS = {
  apply: { label: 'Apply Now', href: '/admissions-portal' },
  support: { label: 'Events & Support Us', href: '/support' },
};

export const MEGA_MENUS: MegaMenuPanel[] = [
  {
    id: 'mma',
    triggerClass: 'mmaa',
    navLabel: 'About Jiddah',
    mobileTitle: 'About Jiddah',
    title: 'About Jiddah',
    description:
      'Jiddah Islamic Schools’ mission and calling is to nurture young minds grounded in Taqwa, Qur’an, and moral excellence while delivering an outstanding national primary education. Our Nsaggu campus is a warm, disciplined family community where every child’s safety, happiness, and growth come first.',
    learnMoreHref: '/about-jiddah',
    image: '/images/megamenu/mm-about.jpg',
    imageAlt: 'Jiddah Islamic Schools Nsaggu Campus',
    links: [
      { label: 'About Jiddah', href: '/about-jiddah' },
      { label: 'Mission, Vision & Core Values', href: '/mission-vision-values' },
      { label: 'Headteacher’s Welcome', href: '/headteachers-welcome' },
      { label: 'Board & School Governance', href: '/board-of-governors' },
      { label: 'Leadership & Staff Directory', href: '/staff-directory' },
      { label: 'Campus & Facilities', href: '/campus-and-facilities' },
      { label: 'Community Events', href: '/community-events' },
      { label: 'School News', href: '/news' },
      { label: 'Location & Directions', href: '/find-us' },
    ],
  },
  {
    id: 'mmb',
    triggerClass: 'mmbb',
    navLabel: 'Admissions',
    mobileTitle: 'Admissions',
    title: 'Admissions',
    description:
      'Joining the Jiddah family is clear, welcoming, and transparent. Explore our Nursery, Primary (Day & Boarding), and Full-Time Residential Tahfeedh pathways, review complete 2027 tuition and scholastic schedules, book a campus tour, or begin your application online today.',
    learnMoreHref: '/admissions',
    image: '/images/megamenu/mm-admissions.jpg',
    imageAlt: 'Admissions at Jiddah Islamic Schools',
    links: [
      { label: 'Why Choose Jiddah', href: '/admissions' },
      { label: 'Online Admissions Portal', href: '/admissions-portal' },
      { label: 'Visit Nsaggu Campus', href: '/visit-jiddah' },
      { label: 'Affording Jiddah & 2027 Fees', href: '/school-fees' },
      { label: 'Requirements & Cash Buy-Out', href: '/requirements-and-buy-out' },
      { label: 'Scholarships, Bursaries & Aid', href: '/orphans-bursary' },
      { label: 'Diaspora & Transfer Pupils', href: '/diaspora-and-transfers' },
      { label: 'Transport Zones', href: '/transport-zones' },
      { label: 'Admissions FAQ & Downloads', href: '/admissions-faq' },
    ],
  },
  {
    id: 'mmc',
    triggerClass: 'mmcc',
    navLabel: 'Academics',
    mobileTitle: 'Academics',
    title: 'Academics',
    description:
      'From Early Childhood Development through Primary 7, Jiddah pairs Uganda’s NCDC secular curriculum with structured Theology and Arabic mastery — equipping every learner for distinction in both the P.6 IPLE and P.7 UNEB Primary Leaving Examinations.',
    learnMoreHref: '/academics',
    image: '/images/megamenu/mm-academics.jpg',
    imageAlt: 'Jiddah Academic Programmes',
    links: [
      { label: 'Academic Programmes', href: '/academics' },
      { label: 'Nursery & ECD Wing', href: '/nursery-ecd' },
      { label: 'Lower Primary (P.1 – P.4)', href: '/lower-primary' },
      { label: 'Upper Primary (P.5 – P.7)', href: '/upper-primary' },
      { label: 'Theology & Arabic Studies', href: '/islamic-studies' },
      { label: 'ICT, Library & Science Lab', href: '/ict-and-library' },
      { label: 'P.6 IPLE & P.7 UNEB PLE', href: '/ple-and-iple' },
      { label: 'Academic Honors & Results', href: '/academic-results' },
      { label: 'Holiday & Summer Camp', href: '/holidays-and-careers-day' },
    ],
  },
  {
    id: 'mmd',
    triggerClass: 'mmdd',
    navLabel: 'Tahfeedh',
    mobileTitle: 'Tahfeedh & Hifdh',
    title: 'Tahfeedh Centre',
    description:
      'Our dedicated Full-Time Residential Tahfeedh wing provides an inspiring boarding sanctuary where young Huffadh commit the entire Holy Qur’an to memory with Tajweed alongside six foundational classical Islamic texts (Mutuun).',
    learnMoreHref: '/tahfeedh',
    image: '/images/megamenu/mm-tahfeedh.jpg',
    imageAlt: 'Full-Time Residential Tahfeedh',
    links: [
      { label: 'Tahfeedh Programme Overview', href: '/tahfeedh' },
      { label: 'Hifdh & Six Classical Mutuun', href: '/tahfeedh-curriculum' },
      { label: 'Tahfeedh Admissions & Fees', href: '/tahfeedh-admissions-and-fees' },
      { label: 'Holiday Qur’an Intensive', href: '/holidays-and-careers-day' },
    ],
  },
  {
    id: 'mme',
    triggerClass: 'mmee',
    navLabel: 'Student Life',
    mobileTitle: 'Student Life & CAPE',
    title: 'Student Life',
    description:
      'Life at Jiddah balances spiritual serenity, academic focus, and joyful co-curricular discovery — from our structured 04:00 AM–10:00 PM boarding care and nutritious campus dining to swimming, football, netball, fire-safety drills, and inter-house championships.',
    learnMoreHref: '/campus-life',
    image: '/images/megamenu/mm-campus.jpg',
    imageAlt: 'Student Life and CAPE Sports at Jiddah',
    links: [
      { label: 'Campus Life Overview', href: '/campus-life' },
      { label: 'Daily Boarding Programme', href: '/daily-programme' },
      { label: 'Residential Boarding Care', href: '/boarding-life' },
      { label: 'CAPE, Sports & Four Houses', href: '/cape-and-sports' },
      { label: 'Halal Dining & Campus Safety', href: '/safety-and-nutrition' },
      { label: 'Student & Parent Handbook', href: '/student-parent-handbook' },
      { label: 'Uniform & Scholastic Store', href: '/spirit-shop' },
      { label: 'Campus Photo Albums', href: '/photo-albums' },
    ],
  },
  {
    id: 'mmf',
    triggerClass: 'mmff',
    navLabel: 'Faith',
    mobileTitle: 'Faith & Tarbiyah',
    title: 'Faith & Tarbiyah',
    description:
      'Islamic identity at Jiddah is lived every hour rather than taught in isolation — anchored in five daily congregational prayers at our campus Masjid, morning Adhkar and Yasarnah, prophetic Adab mentoring, Ramadhan Sunnah care, and Sadaqah service.',
    learnMoreHref: '/faith',
    image: '/images/megamenu/mm-faith.jpg',
    imageAlt: 'Faith and Tarbiyah at Jiddah Islamic Schools',
    links: [
      { label: 'Islamic Identity & Tarbiyah', href: '/faith' },
      { label: 'Daily Salah, Qur’an & Adhkar', href: '/salah-and-quran' },
      { label: 'Prophetic Adab & Mentoring', href: '/adab-and-mentoring' },
      { label: 'Ramadhan, Iftar & Eid Life', href: '/ramadhan-and-eid' },
      { label: 'Masjid & Waqf Endowment', href: '/masjid-endowment' },
    ],
  },
  {
    id: 'mmh',
    triggerClass: 'mmhh',
    navLabel: 'Alumni',
    mobileTitle: 'Alumni & Families',
    title: 'Alumni & Families',
    description:
      'Once a Jiddah scholar, always part of the Jiddah family. We partner closely with parents across every term and celebrate our graduates as they advance into Uganda’s top secondary schools as confident Muslims and high-achieving leaders.',
    learnMoreHref: '/parents',
    image: '/images/megamenu/mm-parents.jpg',
    imageAlt: 'Jiddah Families and Graduates',
    links: [
      { label: 'Parents & Family Hub', href: '/parents' },
      { label: 'Graduates & Alumni Network', href: '/alumni' },
      { label: 'Circulars & Downloads', href: '/circulars' },
      { label: 'Uniform Guidelines', href: '/uniforms' },
      { label: 'Visitation & Careers Day', href: '/visitation-day' },
      { label: 'Parent–Teacher Partnership', href: '/parent-teacher-partnership' },
      { label: 'SIS Parent Portal', href: '/parent-portal' },
    ],
  },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: 'About Jiddah', href: '/about-jiddah' },
  { label: 'Admissions Portal', href: '/admissions-portal' },
  { label: 'Academics & PLE', href: '/academics' },
  { label: 'Tahfeedh Centre', href: '/tahfeedh' },
  { label: 'Student Life & CAPE', href: '/campus-life' },
  { label: 'Faith & Tarbiyah', href: '/faith' },
  { label: 'Alumni & Families', href: '/alumni' },
];

export const FOOTER_SOCIAL_LINKS = [
  { title: 'facebook', href: 'https://www.facebook.com/', icon: 'fab fa-facebook' },
  { title: 'instagram', href: 'https://www.instagram.com/', icon: 'fab fa-instagram' },
  { title: 'twitter', href: 'https://x.com/', icon: 'fab fa-twitter' },
  { title: 'youtube', href: 'https://www.youtube.com/', icon: 'fab fa-youtube' },
];
