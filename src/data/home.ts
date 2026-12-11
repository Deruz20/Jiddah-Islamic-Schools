import { WHATSAPP } from './navigation';

export interface VentureCard { title: string; image: string; href: string; }
export interface StatItem { value: number; symbol: string; text: string; }
export interface StatTab {
  key: 'Academics' | 'Athletics' | 'Extracurricular';
  label: string; tabClass: string; btnClass: string; stats: StatItem[];
}
export interface PerspectiveTopic { label: string; videoUrl: string; summary: string; }
export interface StudentPerspective {
  id: string; title: string; subtitle: string; gif: string; poster: string; mainVideo: string; topics: PerspectiveTopic[];
}
export interface StudentTestimonial { image: string; quote: string; author: string; }
export interface CalendarEventRow { dayHeading: string; dateLabel: string; items: { time: string; title: string }[]; }

export const HERO_DATA = {
  eyebrow: 'Ready to start your child’s next',
  highlight: 'Journey?',
  arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  poster: '/images/site/school-facade-wide.webp',
  fullVideoLabel: 'Play Full Video',
};

export const VENTURE_DATA = {
  heading: 'Where will your child begin?',
  cards: [
    { title: 'Academics', image: '/images/icons/icon-academics.svg', href: '/academics' },
    { title: 'Tahfeedh', image: '/images/icons/icon-tahfeedh.svg', href: '/tahfeedh' },
    { title: 'Campus Life', image: '/images/icons/icon-campus.svg', href: '/campus-life' },
  ] as VentureCard[],
};

export const WELCOME_DATA = {
  image: '/brand/jiddah-crest.svg',
  eyebrow: 'Welcome to',
  title: 'Jiddah Islamic Schools',
  body:
    'We are pleased that you are considering Jiddah as your child’s school home. Jiddah Islamic Nursery and Primary School is a God-fearing community on Nakawuka Road in Nsaggu, Wakiso — welcoming day scholars and boarders from Nursery to Primary 7, and a full-time residential Tahfeedh section for dedicated memorisers. Here every child’s interest, safety and happiness stay at the centre of everything we do, so that learners can strive for success in this life and the Hereafter.',
  primaryCta: { label: 'About Us', href: '/about-jiddah' },
  secondaryCta: { label: 'Apply to Jiddah', href: '/apply' },
};

// Every figure below is taken from the school's own circulars/brochure — no derived statistics.
export const STATS_DATA = {
  prompt: 'Select a tab',
  heading: 'Facts that set us apart',
  tabs: [
    {
      key: 'Academics', label: 'Academics', tabClass: 'tabAcademics', btnClass: 'tabBtnAcademics',
      stats: [
        { value: 2, symbol: '', text: 'National examinations we prepare every candidate for: the P.6 IPLE and the P.7 UNEB PLE.' },
        { value: 3, symbol: '', text: 'Learning sections — Nursery, Lower Primary (P.1–P.4) and Upper Primary (P.5–P.7) — each following the national NCDC curriculum.' },
        { value: 5, symbol: '', text: 'Core values guide every decision: God Fearing, Quality Education, Academic Excellence, Transparency and Self-Reliance.' },
      ],
    },
    {
      key: 'Athletics', label: 'Faith & Tahfeedh', tabClass: 'tabAthletics', btnClass: 'tabBtnAthletics',
      stats: [
        { value: 5, symbol: '', text: 'Daily prayers keep the rhythm of the boarding day — from Subhi before sunrise to Isha at night.' },
        { value: 6, symbol: '', text: 'Classical Islamic texts are studied alongside Qur’an memorisation in our Tahfeedh section.' },
        { value: 1, symbol: '', text: 'Full-time residential Tahfeedh programme for girls under 18 and boys under 15.' },
      ],
    },
    {
      key: 'Extracurricular', label: 'Campus Life', tabClass: 'tabExtracurricular', btnClass: 'tabBtnExtracurricular',
      stats: [
        { value: 23, symbol: '', text: 'Structured slots fill the boarding day from 4:00 AM to 10:00 PM — prayer, Qur’an, classes, meals, rest and supervised preps.' },
        { value: 5, symbol: '', text: 'CAPE activities: swimming, football, netball, fire safety and running.' },
        { value: 4, symbol: '', text: 'Sports houses — blue, green, red and orange — bring every learner into friendly team spirit.' },
      ],
    },
  ] as StatTab[],
};

export const EXPERIENCE_CTA = {
  heading: 'Experience',
  subHeading: 'Jiddah Islamic Schools',
  primaryCta: { label: 'Plan a Visit', href: '/visit-jiddah' },
  secondaryCta: { label: 'See a Day at Jiddah', href: '/daily-programme', target: '_self' as const },
};

// Sample parent perspectives — wording is illustrative and flagged in /preview-notes (OQ-16).
const topic = (label: string, summary: string): PerspectiveTopic => ({ label, videoUrl: 'slot', summary });
export const PERSPECTIVES_DATA = {
  heading: 'Parent Perspectives',
  subHeading: 'Learn more about our Jiddah community by selecting a question below.',
  items: [
    {
      id: 'boarding',
      title: 'Ask a Boarding Parent',
      subtitle: 'Sample · P.5–P.7 family',
      gif: '/images/site/stock-prayer-mat.webp',
      poster: '/images/site/stock-prayer-mat.webp',
      mainVideo: 'slot',
      topics: [
        topic('Why Jiddah', 'A boarding parent explains why a structured, God-fearing routine from 4:00 AM to 10:00 PM gave their family peace of mind.'),
        topic('A Day in the Dorm', 'How wake-up, Subhi, Qur’an, classes and evening preps flow — and how matrons supervise every transition.'),
        topic('Staying Connected', 'Using WhatsApp, circulars and Visitation Day to stay close to a child in boarding.'),
        topic('Food & Welfare', 'What parents can expect around balanced meals, the termly 5 kg rice requirement and the no-outside-snacks rule.'),
        topic('Settling In', 'Tips for a first term in boarding: labelling items, packing the requirement list and building routines.'),
        topic('My Advice', 'Encouragement for new boarding families: visit, ask questions and trust the daily programme.'),
      ],
    },
    {
      id: 'day',
      title: 'Ask a Day Parent',
      subtitle: 'Sample · Nursery & Lower Primary family',
      gif: '/images/site/stock-notebooks.webp',
      poster: '/images/site/stock-notebooks.webp',
      mainVideo: 'slot',
      topics: [
        topic('Why Jiddah', 'A day-school parent describes choosing Islamic character alongside the national curriculum.'),
        topic('Pick-up & Transport', 'How the transport zones and school-run options fit a working family’s week.'),
        topic('Learning at Home', 'Simple ways parents support reading, Qur’an revision and homework in the evening.'),
        topic('Communication', 'How circulars, the Principal’s WhatsApp and parent–teacher meetings keep everyone informed.'),
        topic('Little Ones', 'What a first year in Nursery feels like for a child — and for parents.'),
        topic('My Advice', 'Come for an interview day, meet the teachers and bring your questions.'),
      ],
    },
    {
      id: 'tahfeedh',
      title: 'Ask a Tahfeedh Parent',
      subtitle: 'Sample · Full-time Tahfeedh family',
      gif: '/images/site/stock-quran.webp',
      poster: '/images/site/stock-quran.webp',
      mainVideo: 'slot',
      topics: [
        topic('Why Tahfeedh', 'Why a family chose a full-time residential programme for memorisation.'),
        topic('The Daily Rhythm', 'How revision (Muraja’ah), new memorisation and the classical texts fit into one day.'),
        topic('Support & Care', 'How teachers and matrons look after younger memorisers away from home.'),
        topic('Progress & Reports', 'How progress is shared with parents each term.'),
        topic('What to Pack', 'The Tahfeedh entry requirements and orange uniform in plain language.'),
        topic('My Advice', 'Patience, du’a and steady partnership with the teachers.'),
      ],
    },
  ] as StudentPerspective[],
};

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  { image: '/images/site/stock-notebooks.webp', quote: 'The routine is clear and the teachers keep us informed. Our daughter prays, studies and rests on a timetable we understand — and she comes home happy.', author: '— Sample parent voice · Primary 4 family' },
  { image: '/images/site/stock-quran.webp', quote: 'What I value most is that Qur’an and character sit beside the national syllabus. The two are never in competition.', author: '— Sample parent voice · Tahfeedh family' },
  { image: '/images/site/stock-classroom.webp', quote: 'Fees were explained line by line and we always knew what was required. That openness gave us confidence from the first interview.', author: '— Sample parent voice · Nursery family' },
  { image: '/images/site/stock-pitch.webp', quote: 'My son loves football afternoons and still finishes his evening preps. The balance is exactly what we hoped for.', author: '— Sample parent voice · Primary 6 boarding family' },
  { image: '/images/site/stock-meal.webp', quote: 'The no-outside-snacks rule and the shared meals taught our children good habits at home too.', author: '— Sample parent voice · Primary 5 family' },
  { image: '/images/site/stock-garden.webp', quote: 'On Visitation Day we met the teachers, saw the dormitory routine and left reassured.', author: '— Sample parent voice · Primary 7 family' },
];

// Verified Term 1 2027 dates (school circular). Terms 2–3 follow when issued (OQ-07).
export const SCHOOL_CALENDAR_EVENTS: CalendarEventRow[] = [
  { dayHeading: 'Monday', dateLabel: 'January 11, 2027', items: [{ time: '8:00am - 5:00pm', title: 'Admissions interviews begin at Nsaggu Campus' }] },
  { dayHeading: 'Saturday – Sunday', dateLabel: 'January 30 – 31, 2027', items: [{ time: 'All Day', title: 'Boarding scholars report (requirements or buy-out)' }] },
  { dayHeading: 'Monday', dateLabel: 'February 1, 2027', items: [{ time: 'All Day', title: 'Day scholars report — first class day of Term 1' }] },
  { dayHeading: 'Saturday', dateLabel: 'March 27, 2027', items: [{ time: 'All Day', title: 'Visitation & Careers Day' }] },
  { dayHeading: 'Friday', dateLabel: 'April 30, 2027', items: [{ time: 'All Day', title: 'End of Term 1 — holiday circular issued' }] },
];

export const ATHLETICS_CALENDAR_EVENTS: CalendarEventRow[] = [
  { dayHeading: 'Monday', dateLabel: 'February 8, 2027', items: [{ time: 'All Day', title: 'Ramadhan expected — Sunnah care programme begins' }] },
  { dayHeading: 'Wednesday', dateLabel: 'March 10, 2027', items: [{ time: 'All Day', title: 'Eid celebration expected (subject to moon sighting)' }] },
  { dayHeading: 'Every term', dateLabel: 'CAPE afternoons', items: [{ time: '2:00pm - 4:40pm', title: 'Co-curricular periods: swimming, football, netball, running' }] },
];

export const SUBFOOTER_DATA = {
  headingLine1: 'Your child’s future is bright',
  headingLine2: 'with Jiddah Islamic Schools',
  primaryCta: { label: 'Apply Now', href: '/apply' },
  secondaryCta: { label: 'Plan a Visit', href: '/visit-jiddah' },
  tertiaryCta: { label: 'EXPLORE ACADEMICS', href: '/academics' },
};

export const WHATSAPP_LINK = WHATSAPP.href;
