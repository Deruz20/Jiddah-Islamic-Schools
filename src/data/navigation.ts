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

export const WHATSAPP = {
  display: '+256 745 527 821',
  e164: '256745527821',
  href: 'https://wa.me/256745527821',
};

export const SITE_INFO = {
  schoolName: 'Jiddah Islamic Schools',
  formalName: 'Jiddah Islamic Nursery and Primary School',
  shortName: 'Jiddah',
  tagline: 'Strive for Life and the Hereafter',
  arabicName: 'مدرسة جدة الإسلامية',
  addressLine1: 'Nsaggu, Nakawuka Road',
  addressLine2: 'Wakiso District · P.O. Box 34008, Kampala (U)',
  phone: WHATSAPP.display + ' (Principal’s WhatsApp)',
  fax: 'Office line: to be confirmed',
  logo: '/brand/jiddah-crest.svg',
  footerLogo: '/brand/jiddah-crest-light.svg',
  accreditationLogo: '/images/accreditation-slot.svg',
  missionShort:
    'Jiddah Islamic Schools is a God-fearing nursery and primary community in Nsaggu that keeps every child’s interest, safety and happiness at the centre of everything it does — nurturing Qur’an, character and academic excellence for this life and the Hereafter.',
  copyright: '© Copyright 2026 Jiddah Islamic Schools. All Rights Reserved.',
};

export const CURRENT_FAMILIES_LINKS: NavLink[] = [
  { label: 'Daily Programme', href: '/daily-programme' },
  { label: 'Term Calendar', href: '/calendar' },
  { label: 'Circulars & Notices', href: '/circulars' },
  { label: 'School Fees', href: '/school-fees' },
  { label: 'Requirements & Buy-Out', href: '/requirements-and-buy-out' },
  { label: 'Uniform Guide', href: '/uniforms' },
  { label: 'Transport Zones', href: '/transport-zones' },
  { label: 'Visitation Day', href: '/visitation-day' },
  { label: 'Boarding Life', href: '/boarding-life' },
  { label: 'Safety & Nutrition', href: '/safety-and-nutrition' },
  { label: 'Orphans Bursary', href: '/orphans-bursary' },
  { label: 'Ramadhan & Eid', href: '/ramadhan-and-eid' },
  { label: 'Parent Portal', href: '/parent-portal' },
  { label: 'WhatsApp the Principal', href: WHATSAPP.href, target: '_blank' },
  { label: 'Contact the School', href: '/contact-us' },
];

export const UTILITY_LEFT_LINKS: NavLink[] = [
  { label: 'Home', href: '/', iconClass: 'fa fa-home' },
  { label: 'Parent Portal', href: '/parent-portal', iconClass: 'fas fa-globe' },
  { label: 'Calendar', href: '/calendar', iconClass: 'fas fa-calendar' },
];

export const UTILITY_RIGHT_LINKS: NavLink[] = [
  { label: 'Uniform Guide', href: '/uniforms' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const HEADER_CTAS = {
  apply: { label: 'Apply Now', href: '/apply' },
  support: { label: 'Book a Visit', href: '/visit-jiddah' },
};

export const MEGA_MENUS: MegaMenuPanel[] = [
  {
    id: 'mma',
    triggerClass: 'mmaa',
    navLabel: 'About Jiddah',
    mobileTitle: 'About Jiddah',
    title: 'About Jiddah',
    description:
      'Jiddah Islamic Schools is a warm, God-fearing nursery and primary community on Nakawuka Road in Nsaggu. We keep every child’s interest, safety and happiness at the centre of everything we do, and we prepare learners to strive for success in this life and the Hereafter.',
    learnMoreHref: '/about-jiddah',
    image: '/images/megamenu/mm-about.jpg',
    imageAlt: 'The Jiddah Islamic Schools campus at Nsaggu',
    links: [
      { label: 'About Jiddah', href: '/about-jiddah' },
      { label: 'Mission, Vision & Values', href: '/mission-vision-values' },
      { label: 'Headteacher’s Welcome', href: '/headteachers-welcome' },
      { label: 'Leadership & Staff', href: '/staff-directory' },
      { label: 'Campus & Facilities', href: '/campus-and-facilities' },
      { label: 'Find Us', href: '/find-us' },
      { label: 'News', href: '/news' },
      { label: 'Term Calendar', href: '/calendar' },
    ],
  },
  {
    id: 'mmb',
    triggerClass: 'mmbb',
    navLabel: 'Admissions',
    mobileTitle: 'Admissions',
    title: 'Admissions',
    description:
      'Applying to Jiddah is simple and transparent. Share your child’s details, book an interview, and our office will walk you through fees, requirements and the Term 1 2027 timetable — with the Principal’s office on WhatsApp for every question.',
    learnMoreHref: '/admissions',
    image: '/images/megamenu/mm-admissions.jpg',
    imageAlt: 'Admissions at Jiddah',
    links: [
      { label: 'How to Apply', href: '/admissions' },
      { label: 'Apply Online', href: '/apply' },
      { label: 'School Fees', href: '/school-fees' },
      { label: 'Requirements & Buy-Out', href: '/requirements-and-buy-out' },
      { label: 'Orphans Bursary', href: '/orphans-bursary' },
      { label: 'Book a Visit', href: '/visit-jiddah' },
      { label: 'Transport Zones', href: '/transport-zones' },
      { label: 'Admissions FAQ', href: '/admissions-faq' },
    ],
  },
  {
    id: 'mmc',
    triggerClass: 'mmcc',
    navLabel: 'Academics',
    mobileTitle: 'Academics',
    title: 'Academics',
    description:
      'From Nursery to Primary 7, Jiddah blends the national NCDC curriculum with a dedicated Islamic Studies and Theology programme — preparing learners for the P.6 IPLE and the P.7 UNEB PLE with discipline, care and a love of learning.',
    learnMoreHref: '/academics',
    image: '/images/megamenu/mm-academics.jpg',
    imageAlt: 'Academics at Jiddah',
    links: [
      { label: 'Academics Overview', href: '/academics' },
      { label: 'Nursery (ECD)', href: '/nursery-ecd' },
      { label: 'Lower Primary (P.1–P.4)', href: '/lower-primary' },
      { label: 'Upper Primary (P.5–P.7)', href: '/upper-primary' },
      { label: 'Islamic Studies & Theology', href: '/islamic-studies' },
      { label: 'IPLE & PLE Preparation', href: '/ple-and-iple' },
      { label: 'Academic Results', href: '/academic-results' },
    ],
  },
  {
    id: 'mmd',
    triggerClass: 'mmdd',
    navLabel: 'Tahfeedh',
    mobileTitle: 'Tahfeedh',
    title: 'Tahfeedh',
    description:
      'Our full-time residential Tahfeedh programme gives dedicated memorisers the focus to hold the Qur’an in their hearts, alongside six classical Islamic texts — under close care in a disciplined boarding environment.',
    learnMoreHref: '/tahfeedh',
    image: '/images/megamenu/mm-tahfeedh.jpg',
    imageAlt: 'The Tahfeedh programme',
    links: [
      { label: 'Tahfeedh Programme', href: '/tahfeedh' },
      { label: 'Classical Texts & Curriculum', href: '/tahfeedh-curriculum' },
      { label: 'Tahfeedh Admissions & Fees', href: '/tahfeedh-admissions-and-fees' },
      { label: 'Boarding Life', href: '/boarding-life' },
    ],
  },
  {
    id: 'mme',
    triggerClass: 'mmee',
    navLabel: 'Campus Life',
    mobileTitle: 'Campus Life',
    title: 'Campus Life',
    description:
      'A Jiddah day runs from 4:00 AM to 10:00 PM for boarders — five daily prayers, Qur’an, classes, balanced meals, rest and supervised preps — with CAPE sports, safety and nutrition looked after every step of the way.',
    learnMoreHref: '/campus-life',
    image: '/images/megamenu/mm-campus.jpg',
    imageAlt: 'Campus life at Jiddah',
    links: [
      { label: 'Campus Life Overview', href: '/campus-life' },
      { label: 'Daily Programme', href: '/daily-programme' },
      { label: 'Boarding Life', href: '/boarding-life' },
      { label: 'CAPE, Sports & Houses', href: '/cape-and-sports' },
      { label: 'Safety & Nutrition', href: '/safety-and-nutrition' },
      { label: 'Careers Day & Holiday Support', href: '/holidays-and-careers-day' },
    ],
  },
  {
    id: 'mmf',
    triggerClass: 'mmff',
    navLabel: 'Faith',
    mobileTitle: 'Faith & Tarbiyah',
    title: 'Faith & Tarbiyah',
    description:
      'Faith is the heartbeat of Jiddah: Salah in congregation, Qur’an every morning, Adab and Aqeedah lessons, and the shared joy of Ramadhan and Eid — nurturing children who are God-fearing, kind and self-reliant.',
    learnMoreHref: '/faith',
    image: '/images/megamenu/mm-faith.jpg',
    imageAlt: 'Faith and tarbiyah at Jiddah',
    links: [
      { label: 'Faith & Tarbiyah', href: '/faith' },
      { label: 'Salah & Qur’an', href: '/salah-and-quran' },
      { label: 'Adab & Mentoring', href: '/adab-and-mentoring' },
      { label: 'Ramadhan & Eid', href: '/ramadhan-and-eid' },
    ],
  },
  {
    id: 'mmh',
    triggerClass: 'mmhh',
    navLabel: 'Parents',
    mobileTitle: 'Parents & Community',
    title: 'Parents & Community',
    description:
      'Education is a partnership. Find circulars, the uniform guide, visitation days and the parent portal in one place, and stay close to your child’s journey through every term at Jiddah.',
    learnMoreHref: '/parents',
    image: '/images/megamenu/mm-parents.jpg',
    imageAlt: 'Parents and community',
    links: [
      { label: 'Parents Hub', href: '/parents' },
      { label: 'Circulars & Notices', href: '/circulars' },
      { label: 'Uniform Guide', href: '/uniforms' },
      { label: 'Visitation Day', href: '/visitation-day' },
      { label: 'Parent Portal', href: '/parent-portal' },
      { label: 'Parent–Teacher Partnership', href: '/parent-teacher-partnership' },
    ],
  },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: 'About Jiddah', href: '/about-jiddah' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Academics', href: '/academics' },
  { label: 'Tahfeedh', href: '/tahfeedh' },
  { label: 'Campus Life', href: '/campus-life' },
  { label: 'Faith & Tarbiyah', href: '/faith' },
  { label: 'Parents', href: '/parents' },
];

export const FOOTER_SOCIAL_LINKS = [
  { title: 'whatsapp', href: WHATSAPP.href, icon: 'fab fa-whatsapp' },
];
