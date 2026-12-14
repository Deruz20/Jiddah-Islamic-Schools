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
  items: { time: string; title: string }[];
}

export const HERO_DATA = {
  eyebrow: 'Ready to start your child’s next',
  highlight: 'Adventure?',
  poster: '/images/real/hero-poster.webp',
  videoSrc: '/videos/JiddahHero.webm',
  videoMp4: '/videos/JiddahHero.mp4',
  fullVideoFallback: '/videos/JiddahHero.mp4',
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
  secondaryCta: { label: 'Explore Boarding Life', href: '/boarding-life', target: '_self' as const },
};

export const PERSPECTIVES_DATA = {
  heading: 'Scholar & Community Perspectives',
  subHeading: 'Hear directly from our Jiddah scholars, graduates, and educators by selecting a topic below!',
  items: [
    {
      id: 'scholar',
      title: 'Ask Amina',
      subtitle: 'Upper Primary Scholar',
      gif: '/images/home/perspective-scholar.webp',
      poster: '/images/home/perspective-scholar.webp',
      mainVideo: '/videos/Perspective_Scholar.mp4',
      topics: [
        { label: 'Why I Love Jiddah', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'Amina shares how Jiddah builds public-speaking confidence, academic discipline, and warm Islamic sisterhood.' },
        { label: 'Jiddah Family Means…', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'How teachers and matrons care for every boarding and day pupil like their own child.' },
        { label: 'Preparing for PLE & IPLE', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'Balancing NCDC Mathematics, English, Science, and Social Studies with Theology and Qur’an.' },
        { label: 'Favourite CAPE Activities', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'Afternoon swimming lessons, netball house matches, debate club, and Careers Day.' },
        { label: 'Ramadhan on Campus', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'Shared Iftar platters, Tarawih prayers, and unforgettable Eid celebrations at Nsaggu.' },
        { label: 'Advice to New Pupils', videoUrl: '/videos/Perspective_Scholar.mp4', summary: 'Welcome message and encouragement for new learners joining Term 1 2027.' },
      ],
    },
    {
      id: 'graduates',
      title: 'Ask Our Graduates',
      subtitle: 'Class of 2026',
      gif: '/images/home/perspective-graduates.webp',
      poster: '/images/home/perspective-graduates.webp',
      mainVideo: '/videos/Perspective_Graduation.mp4',
      topics: [
        { label: 'Transition Milestones', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Celebrating Top Class ECD and Primary 7 milestones with families and teachers at Nsaggu.' },
        { label: 'Dual Curriculum Edge', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'How mastering Arabic, Qur’an, and national subjects gives Jiddah graduates a lifelong edge.' },
        { label: 'Friendships & Houses', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Memories from Blue, Green, Red, and Orange House sports days and study groups.' },
        { label: 'Teachers Who Mentor', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Dedicated evening prep coaching and individual academic follow-up.' },
        { label: 'Favourite Campus Memory', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Graduation day processions, Qur’an recitation awards, and family celebrations.' },
        { label: 'Message to Parents', videoUrl: '/videos/Perspective_Graduation.mp4', summary: 'Why investing in an integrated Islamic primary foundation pays off in secondary school and beyond.' },
      ],
    },
    {
      id: 'educator',
      title: 'Ask Ustadh Luqman',
      subtitle: 'Principal & Parent-Teachers',
      gif: '/images/home/perspective-educator.webp',
      poster: '/images/home/perspective-educator.webp',
      mainVideo: '/videos/Perspective_Campus.mp4',
      topics: [
        { label: 'Our “Parent-Teachers” Ethos', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Why every educator at Jiddah serves as both an academic teacher and a compassionate moral mentor.' },
        { label: '04:00 AM – 10:00 PM Care', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Inside our supervised boarding timetable: Fajr, Yasarnah, NCDC classes, rest, and night security.' },
        { label: 'Full-Time Tahfeedh Track', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'How dedicated Huffadh memorize the Holy Qur’an alongside six classical Mutuun.' },
        { label: 'Food Safety & Welfare', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Nutritious campus-cooked meals, clean water, and our strict zero-external-snacks safety policy.' },
        { label: 'Transparent 2027 Fees', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'Accessible Day, Boarding, Buy-Out, and Orphans Bursary options for Wakiso and Kampala families.' },
        { label: 'Visiting Nsaggu Campus', videoUrl: '/videos/Perspective_Campus.mp4', summary: 'What families experience when touring our classrooms along Nakawuka Road.' },
      ],
    },
  ] as StudentPerspective[],
};

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    image: '/images/home/test-1.webp',
    quote:
      'From the very first week at Nsaggu, we saw a remarkable change in our daughter. She wakes up for Subhi on her own, recites her Juz with confidence, and excels in Mathematics and English. Jiddah truly nurtures both Deen and Dunya.',
    author: '— Hajjat Amina Namukasa, P.6 Boarding Parent (Wakiso)',
  },
  {
    image: '/images/home/test-2.webp',
    quote:
      'What convinced our family was the discipline and warmth of the teachers. Class sizes allow real personal attention, and preparing for both P.6 IPLE and P.7 UNEB PLE gave our son an extraordinary academic foundation.',
    author: '— Hajji Sulaiman Kiggundu, Class of 2026 Graduate Parent',
  },
  {
    image: '/images/home/test-3.webp',
    quote:
      'Our children love the CAPE swimming, football, and fire-safety sessions just as much as their classroom lessons. Seeing an Islamic primary school invest so seriously in practical life skills and physical fitness is refreshing.',
    author: '— Eng. Yusuf Ssemakula, P.4 & Nursery Parent (Kampala)',
  },
  {
    image: '/images/home/test-4.webp',
    quote:
      'As boarding parents, food safety and night supervision were our biggest concerns. Jiddah’s zero-outside-snacks policy, fresh campus meals, and Ramadhan Iftar care gave our entire household complete peace of mind.',
    author: '— Mariam Nabatanzi, Tahfeedh & P.5 Boarding Parent',
  },
  {
    image: '/images/home/test-5.webp',
    quote:
      'Our little one started in Baby Class shy and quiet; within one term she was reading phonics, greeting elders with beautiful Islamic Adab, and excited to board the school van every morning.',
    author: '— Abubakar & Sarah Nsubuga, ECD Nursery Family (Nateete)',
  },
  {
    image: '/images/home/test-6.webp',
    quote:
      'Every circular is transparent down to the last shilling, and the optional requirements buy-out saved us days of back-to-school shopping. Jiddah treats parents as genuine partners.',
    author: '— Sheikh Ibrahim Lule, P.7 Candidate Parent (Nsangi)',
  },
];

export const SCHOOL_CALENDAR_EVENTS: CalendarEventRow[] = [
  {
    dayHeading: 'Monday',
    dateLabel: 'January 11, 2027',
    items: [
      { time: '8:00am - 5:00pm', title: 'Term 1 2027 Admissions Interviews Open — Nsaggu Campus' },
      { time: '9:00am - 4:00pm', title: 'Tahfeedh Placement & Qur’an Recitation Assessments' },
    ],
  },
  {
    dayHeading: 'Saturday – Sunday',
    dateLabel: 'January 30 – 31, 2027',
    items: [
      { time: '8:00am - 5:00pm', title: 'Boarding Scholars Report — Dormitory Check-In & Bursar Clearance' },
    ],
  },
  {
    dayHeading: 'Monday',
    dateLabel: 'February 1, 2027',
    items: [
      { time: '7:00am - 4:40pm', title: 'Day Scholars Report — Official Commencement of Term 1 Lessons' },
    ],
  },
  {
    dayHeading: 'Saturday',
    dateLabel: 'March 27, 2027',
    items: [
      { time: '9:00am - 4:00pm', title: 'Annual Parent Visitation & Learner Careers Mentorship Day' },
    ],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'April 30, 2027',
    items: [
      { time: 'All Day', title: 'Official Closing of Term 1 2027 & Issue of Termly Report Cards' },
    ],
  },
];

export const ATHLETICS_CALENDAR_EVENTS: CalendarEventRow[] = [
  {
    dayHeading: 'Monday',
    dateLabel: 'February 8, 2027',
    items: [
      { time: 'All Day', title: 'Blessed Month of Ramadhan Begins (Expected) — Campus Suhoor & Iftar Programme' },
    ],
  },
  {
    dayHeading: 'Wednesday',
    dateLabel: 'March 10, 2027',
    items: [
      { time: 'All Day', title: 'Eid al-Fitr Celebration & Campus Feast (Subject to Official Moon Sighting)' },
    ],
  },
  {
    dayHeading: 'Weekly · Tue & Thu',
    dateLabel: '2:00pm – 4:40pm',
    items: [
      { time: '2:00pm - 4:40pm', title: 'CAPE Inter-House Football, Netball & Athletics Training (Blue · Green · Red · Orange)' },
    ],
  },
  {
    dayHeading: 'Fridays',
    dateLabel: 'Every Week',
    items: [
      { time: '12:45pm - 2:00pm', title: 'Congregational Jumu’ah Khutbah & CAPE Swimming / Fire-Safety Rotations' },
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
