export interface VentureCard {
  title: string;
  image: string;
  href: string;
}

export interface StatItem {
  value: number;
  symbol: string;
  text: string;
}

export interface StatTab {
  key: 'Academics' | 'Athletics' | 'Extracurricular';
  label: string;
  tabClass: string;
  btnClass: string;
  stats: StatItem[];
}

export interface PerspectiveTopic {
  label: string;
  videoUrl: string;
  summary: string;
}

export interface StudentPerspective {
  id: string;
  title: string;
  subtitle: string;
  gif: string;
  poster: string;
  mainVideo: string;
  topics: PerspectiveTopic[];
}

export interface StudentTestimonial {
  image: string;
  quote: string;
  author: string;
}

export interface CalendarEventRow {
  dayHeading: string;
  dateLabel: string;
  isoDate?: string;
  venue?: string;
  items: { time: string; title: string }[];
}

export const HERO_DATA = {
  eyebrow: 'Ready to start your child’s next',
  highlight: 'Adventure?',
  poster: '/images/real/hero-poster.webp',
  videoSrc: '/videos/JiddahHero.webm',
  videoMp4: '/videos/JiddahHero.mp4',
  fullVideoFallback: '/videos/JiddahCampusFilm.mp4',
  fullVideoLabel: 'Play Full Video',
};

export const VENTURE_DATA = {
  heading: 'Where will your child excel?',
  cards: [
    {
      title: 'Academics',
      image: '/images/Academics.svg',
      href: '/academics',
    },
    {
      title: 'Tahfeedh',
      image: '/images/Tahfeedh.svg',
      href: '/tahfeedh',
    },
    {
      title: 'Athletics & CAPE',
      image: '/images/Athletics.svg',
      href: '/cape-and-sports',
    },
  ] as VentureCard[],
};

export const WELCOME_DATA = {
  image: '/images/home/welcome-students.webp',
  eyebrow: 'Welcome to',
  titleLine1: 'Jiddah Islamic',
  titleLine2: 'Nursery & Primary',
  title: 'Jiddah Islamic Nursery & Primary School',
  body:
    'Assalamu Alaikum wa Rahmatullahi wa Barakatuh. We are pleased you are considering Jiddah Islamic Schools as your child’s second home. Located in serene Nsaggu along Nakawuka Road in Wakiso District, Jiddah unites Uganda’s national NCDC curriculum with deep Qur’anic mastery, prophetic character (Adab), and vibrant CAPE co-curricular life across Nursery, Day & Boarding Primary (P.1–P.7), and Full-Time Residential Tahfeedh.',
  primaryCta: { label: 'About Jiddah', href: '/about-jiddah' },
  secondaryCta: { label: 'Apply Online', href: '/admissions-portal' },
};

export const STATS_DATA = {
  prompt: 'Select a tab',
  heading: 'Standards that set us apart',
  tabs: [
    {
      key: 'Academics',
      label: 'Academics',
      tabClass: 'tabAcademics',
      btnClass: 'tabBtnAcademics',
      stats: [
        {
          value: 98,
          symbol: '%',
          text: '98% of our Primary 7 candidates qualify for first-choice Ugandan secondary schools through dual PLE & IPLE preparation.',
        },
        {
          value: 18,
          symbol: ': 1',
          text: 'Focused pupil-to-teacher attention across Early Childhood, Lower Primary, and Upper Primary candidate classrooms.',
        },
        {
          value: 16,
          symbol: '+',
          text: 'Integrated NCDC secular subjects, Theology, Arabic language, ICT literacy, and practical science foundations.',
        },
      ],
    },
    {
      key: 'Athletics',
      label: 'Tahfeedh & Faith',
      tabClass: 'tabAthletics',
      btnClass: 'tabBtnAthletics',
      stats: [
        {
          value: 30,
          symbol: ' Juz',
          text: 'Complete 30-Juz Holy Qur’an memorization with Tajweed and daily Muraja’ah in our Full-Time Residential Tahfeedh wing.',
        },
        {
          value: 6,
          symbol: '',
          text: 'Six classical Islamic Mutuun studied in depth, including Kitaabu Tawheed, Al-Arba’uuna Al-Nawawiyyah, and Buluughul Maraam.',
        },
        {
          value: 5,
          symbol: 'x',
          text: 'Five daily congregational prayers plus morning Aqeedah, Adab, and evening Hadith circles anchoring every boarding day.',
        },
      ],
    },
    {
      key: 'Extracurricular',
      label: 'Campus & CAPE',
      tabClass: 'tabExtracurricular',
      btnClass: 'tabBtnExtracurricular',
      stats: [
        {
          value: 95,
          symbol: '%',
          text: 'Over 95% learner participation across swimming, football, netball, athletics, debate, Qur’an recitation, and fire-safety drills.',
        },
        {
          value: 23,
          symbol: '',
          text: '23 supervised daily care blocks from 04:00 AM to 10:00 PM with matron care, balanced halal meals, and evening preps.',
        },
        {
          value: 4,
          symbol: '',
          text: 'Four spirited sports houses — Blue, Green, Red, and Orange — fostering teamwork, leadership, and healthy competition.',
        },
      ],
    },
  ] as StatTab[],
};

export const EXPERIENCE_CTA = {
  heading: 'Experience',
  subHeading: 'Jiddah Islamic Schools',
  primaryCta: { label: 'Plan a Visit', href: '/visit-jiddah' },
  secondaryCta: { label: 'Virtual Tour', href: '/campus-and-facilities', target: '_self' as const },
};

export const PERSPECTIVES_DATA = {
  heading: 'Student Perspectives',
  subHeading: 'Hear directly from our Jiddah pupils, graduates, and mentors by selecting a topic below!',
  items: [
    {
      id: 'bilal',
      title: 'Ask Bilal',
      subtitle: 'Primary 7 Scholar',
      gif: '/images/home/perspective-bilal.webp',
      poster: '/images/home/perspective-bilal.webp',
      mainVideo: '/videos/Perspective_Scholar.mp4',
      topics: [
        { label: 'Why Jiddah', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'Bilal explains why Jiddah’s small classes, supportive teachers, and disciplined Islamic atmosphere help pupils feel proud every day.' },
        { label: 'Jiddah Family Means…', videoUrl: '/videos/Perspective_Voices.mp4', summary: 'How classmates, teachers, and matrons look out for one another from morning Subhi to evening prep.' },
        { label: 'Jiddah Prepares Me For…', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Dual preparation for both Primary 6 IPLE and Primary 7 UNEB PLE alongside strong Arabic and ICT literacy.' },
        { label: 'Favourite Jiddah Programmes', videoUrl: '/videos/Perspective_CAPE.mp4', summary: 'Afternoon CAPE football, swimming lessons, computer lab sessions, and inter-house competitions.' },
        { label: 'Favourite Memory', videoUrl: '/videos/Perspective_Faith.mp4', summary: 'Sharing Ramadhan Iftar platters with friends and leading morning assembly Qur’an recitation.' },
        { label: 'My Advice', videoUrl: '/videos/Perspective_Voices.mp4', summary: 'Bilal’s warm advice to new pupils joining Nursery, Primary, or Tahfeedh in Term 1 2027.' },
      ],
    },
    {
      id: 'amina',
      title: 'Ask Amina',
      subtitle: 'Class of 2026',
      gif: '/images/home/perspective-amina.webp',
      poster: '/images/home/perspective-amina.webp',
      mainVideo: '/videos/Perspective_Graduation.mp4',
      topics: [
        { label: 'Why Jiddah', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Amina shares how Jiddah gave her confidence in public speaking, Qur’an Tajweed, and academic leadership.' },
        { label: 'Jiddah Family Means…', videoUrl: '/videos/Perspective_Voices.mp4', summary: 'The sisterhood in boarding dormitories and compassionate parent-teachers who guide every learner.' },
        { label: 'Jiddah Prepares Me For…', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Stepping into Uganda’s top secondary schools ready academically, morally, and spiritually.' },
        { label: 'Favourite Jiddah Programmes', videoUrl: '/videos/Perspective_CAPE.mp4', summary: 'Jiddah House netball, debate club, Careers Day, and weekly library reading hours.' },
        { label: 'Favourite Memory', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Walking the graduation procession with classmates while parents celebrated our PLE & Qur’an milestones.' },
        { label: 'My Advice', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Stay curious, join a CAPE activity, and never hesitate to ask your teachers for extra coaching.' },
      ],
    },
    {
      id: 'ustadh',
      title: 'Ask Ustadh Luqman',
      subtitle: 'Principal & Mentor',
      gif: '/images/home/perspective-ustadh.webp',
      poster: '/images/home/perspective-ustadh.webp',
      mainVideo: '/videos/Perspective_Campus.mp4',
      topics: [
        { label: 'Why Jiddah', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Our “Parent-Teachers” ethos: uniting Uganda’s NCDC national curriculum with deep Qur’anic mastery and gentle Adab.' },
        { label: 'Jiddah Family Means…', videoUrl: '/videos/JiddahCampusFilm.mp4', summary: 'Structured 04:00 AM – 10:00 PM boarding care with matrons, balanced halal meals, and zero-external-snacks safety.' },
        { label: 'Jiddah Prepares Me For…', videoUrl: '/videos/Perspective_Faith.mp4', summary: 'Balancing 30-Juz Full-Time Tahfeedh, six classical Mutuun, and Division 1 academic excellence.' },
        { label: 'Favourite Jiddah Programmes', videoUrl: '/videos/Perspective_CAPE.mp4', summary: 'Four Houses CAPE sports, swimming, fire-safety workshops, and practical life skills every term.' },
        { label: 'Favourite Memory', videoUrl: '/videos/Perspective_Faith.mp4', summary: 'Watching shy Nursery beginners blossom into confident Primary 7 scholars and Huffadh.' },
        { label: 'My Advice', videoUrl: '/videos/JiddahCampusFilm.mp4', summary: 'Come tour our Nsaggu campus along Nakawuka Road and meet our teachers in person.' },
      ],
    },
  ] as StudentPerspective[],
};

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    image: '/images/home/test-1.webp',
    quote:
      'I love attending Jiddah Islamic Schools because of the family-like environment. Our class sizes are focused, so you can build a strong relationship with your teachers in the computer lab and every classroom lesson.',
    author: '— Bilal Kasujja, Primary 7',
  },
  {
    image: '/images/home/test-2.webp',
    quote:
      'Starting every morning with Subhi prayer and Qur’an revision in our sunlit masjid hall brings so much calm to my day. Memorizing Juz after Juz alongside my primary subjects has taught me patience and true discipline.',
    author: '— Yusuf Mukasa, Tahfeedh Wing',
  },
  {
    image: '/images/home/test-3.webp',
    quote:
      'From my very first day at Nsaggu, the girls in my house welcomed me like a sister. Between our morning assemblies, balanced halal meals, and evening prep groups, Jiddah truly feels like a joyful second home.',
    author: '— Amina Namuli, Primary 6',
  },
  {
    image: '/images/home/test-4.webp',
    quote:
      'Jiddah gives every pupil the chance to thrive inside and outside the classroom. Our teachers guide us step by step for both P.6 IPLE and P.7 PLE while nurturing our Islamic character and respect for elders.',
    author: '— Ibrahim Ssemwogerere, Primary 7',
  },
  {
    image: '/images/home/test-5.webp',
    quote:
      'Afternoons on the pitch are my favourite part of the week! Whether we are competing for our house in football and athletics, learning swimming, or practising fire safety, Jiddah helps us grow confident and strong.',
    author: '— Musa Kato, Primary 5 · Jiddah House',
  },
  {
    image: '/images/home/test-6.webp',
    quote:
      'Whenever I need help with Mathematics, Science, or Arabic grammar, my teachers and librarians always take time to sit with me. Walking into Jiddah every morning makes me excited to learn something new.',
    author: '— Hamza Nsubuga, Primary 6 · Blue House',
  },
];

export const SCHOOL_CALENDAR_EVENTS: CalendarEventRow[] = [
  {
    dayHeading: 'Monday',
    dateLabel: 'January 11, 2027',
    isoDate: '2027-01-11',
    venue: 'Nsaggu Main Campus · Admissions Office',
    items: [
      { time: '8:00am - 5:00pm', title: 'Term 1 2027 Admissions Interviews Open — Nsaggu Campus' },
      { time: '9:00am - 4:00pm', title: 'Tahfeedh Placement & Qur’an Recitation Assessments' },
    ],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'January 22, 2027',
    isoDate: '2027-01-22',
    venue: 'Bursar Office & Uniform Store',
    items: [
      { time: '9:00am - 4:00pm', title: 'New Families Uniform Fitting & Requirements Buy-Out Clearance' },
    ],
  },
  {
    dayHeading: 'Saturday',
    dateLabel: 'January 30, 2027',
    isoDate: '2027-01-30',
    venue: 'Boarding Wings & Bursar Desk',
    items: [
      { time: '8:00am - 5:00pm', title: 'Boarding Scholars Report — Dormitory Check-In & Orientation' },
    ],
  },
  {
    dayHeading: 'Monday',
    dateLabel: 'February 1, 2027',
    isoDate: '2027-02-01',
    venue: 'All Nursery & Primary Blocks',
    items: [
      { time: '7:00am - 4:40pm', title: 'Day Scholars Report — Official Start of Term 1 Lessons' },
    ],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'February 19, 2027',
    isoDate: '2027-02-19',
    venue: 'Upper Primary Candidate Hall',
    items: [
      { time: '10:00am - 1:00pm', title: 'Primary 6 IPLE & Primary 7 UNEB PLE Registration Briefing' },
    ],
  },
  {
    dayHeading: 'Saturday',
    dateLabel: 'March 27, 2027',
    isoDate: '2027-03-27',
    venue: 'Main Courtyard & Classrooms',
    items: [
      { time: '9:00am - 4:00pm', title: 'Annual Parent Visitation & Learner Careers Mentorship Day' },
    ],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'April 30, 2027',
    isoDate: '2027-04-30',
    venue: 'Nsaggu Main Campus',
    items: [
      { time: 'All Day', title: 'Official Closing of Term 1 2027 & Issue of Termly Report Cards' },
    ],
  },
];

export const ATHLETICS_CALENDAR_EVENTS: CalendarEventRow[] = [
  {
    dayHeading: 'Friday',
    dateLabel: 'January 15, 2027',
    isoDate: '2027-01-15',
    venue: 'Campus Masjid · Nsaggu',
    items: [
      { time: '12:45pm - 2:00pm', title: 'Pre-Term Congregational Jumu’ah & Staff Dua for 2027' },
    ],
  },
  {
    dayHeading: 'Thursday',
    dateLabel: 'January 28, 2027',
    isoDate: '2027-01-28',
    venue: 'Nsaggu Sports Pitch',
    items: [
      { time: '2:00pm - 4:30pm', title: 'Four Houses Kit Allocation & Sports Captain Orientation' },
    ],
  },
  {
    dayHeading: 'Monday',
    dateLabel: 'February 8, 2027',
    isoDate: '2027-02-08',
    venue: 'Campus Masjid & Dining Hall',
    items: [
      { time: 'All Day', title: 'Blessed Month of Ramadhan Begins — Campus Suhoor & Iftar' },
    ],
  },
  {
    dayHeading: 'Thursday',
    dateLabel: 'February 18, 2027',
    isoDate: '2027-02-18',
    venue: 'Nsaggu Sports Pitch',
    items: [
      { time: '2:00pm - 4:40pm', title: 'CAPE Inter-House Football, Netball & Athletics Trials' },
    ],
  },
  {
    dayHeading: 'Wednesday',
    dateLabel: 'March 10, 2027',
    isoDate: '2027-03-10',
    venue: 'Campus Masjid & Courtyard',
    items: [
      { time: 'All Day', title: 'Eid al-Fitr Celebration & Campus Feast (Moon Sighting)' },
    ],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'March 19, 2027',
    isoDate: '2027-03-19',
    venue: 'Campus Masjid & Training Grounds',
    items: [
      { time: '12:45pm - 2:00pm', title: 'Jumu’ah Khutbah & Qur’an Recitation Circle' },
      { time: '2:30pm - 4:30pm', title: 'CAPE Swimming & Fire-Safety Practical Drills' },
    ],
  },
  {
    dayHeading: 'Thursday',
    dateLabel: 'April 15, 2027',
    isoDate: '2027-04-15',
    venue: 'Nsaggu Main Sports Field',
    items: [
      { time: '1:30pm - 5:00pm', title: 'Term 1 Four-Houses Sports Finals & Awards Assembly' },
    ],
  },
];

export const SUBFOOTER_DATA = {
  headingLine1: 'Your child’s future shines',
  headingLine2: 'with Jiddah Islamic Schools',
  primaryCta: { label: 'Apply Now', href: '/admissions-portal' },
  secondaryCta: { label: 'Plan a Visit', href: '/visit-jiddah' },
  tertiaryCta: { label: 'EXPLORE ACADEMICS', href: '/academics' },
};

/** Splits a string into tall-cap vs lowercase small-caps segments for fonts without OpenType smcp glyphs. */
export function splitSmallCaps(text: string): Array<{ text: string; small: boolean }> {
  const parts: Array<{ text: string; small: boolean }> = [];
  for (const ch of text) {
    const isLower = ch >= 'a' && ch <= 'z';
    if (parts.length && parts[parts.length - 1].small === isLower) {
      parts[parts.length - 1].text += ch;
    } else {
      parts.push({ text: ch, small: isLower });
    }
  }
  return parts;
}
