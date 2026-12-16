export interface TransactionItem {
  date: string;
  ref: string;
  rail: string;
  category: 'Tuition' | 'Uniform & Store' | 'Exam Fee' | 'Van Transport';
  amount: number;
  receipt: string;
}

export interface MutuunItem {
  ar: string;
  en: string;
  status: string;
  mastered: boolean;
}

export interface ScholarProfile {
  id: 'bilal' | 'amina' | 'yusuf';
  name: string;
  shortName: string;
  avatar: string;
  classLabel: string;
  shortClass: string;
  wing: string;
  residency: string;
  studentNo: string;
  schoolPay: string;
  house: string;
  houseColor: string;
  attendance: number;
  standing: string;
  aggregateTrend: number[]; // lower is better for PLE agg, or score %
  trendLabels: string[];
  juzDone: number;
  juzActive: number;
  juzTarget: number;
  hifdhNote: string;
  sabakLog: Array<{ day: string; sabak: string; manzil: string; rating: string }>;
  mutuun: MutuunItem[];
  secular: Array<[string, number, string]>;
  theology: Array<[string, number, string]>;
  homework: Array<{ due: string; subject: string; task: string; status: 'Submitted' | 'Due Soon' | 'Graded' }>;
  teacherRemark: string;
  headRemark: string;
  invoiceBase: Array<[string, number]>;
  siblingDiscount: number;
  buyoutAmount: number;
  buyoutOpted: boolean;
  transactions: TransactionItem[];
  health: {
    bloodGroup: string;
    allergies: string;
    immunization: string;
    sickbayStatus: string;
    lastCheckup: string;
    nurseNote: string;
    visits: Array<{ date: string; reason: string; action: string }>;
  };
  welfare: Array<{ time: string; tag: string; detail: string }>;
  todayPulse: Array<{ time: string; label: string; meta: string; tone: 'green' | 'gold' | 'orange' }>;
}

export interface ChildApplication {
  id: string;
  learnerName: string;
  year: string;
  programme: string;
  residency: string;
  status: 'Open (In Progress)' | 'Submitted · Screening' | 'Offer Issued ✔';
  stepsDone: number;
  stepsTotal: number;
  screeningDate: string;
  aidTrack: string;
}

export interface NewsItem {
  id: string;
  category: 'Circular' | 'Event' | 'Academic' | 'Ramadhan';
  date: string;
  title: string;
  summary: string;
  author: string;
  isNew?: boolean;
}

export interface EventItem {
  id: string;
  date: string;
  time: string;
  title: string;
  location: string;
  category: string;
  rsvped: boolean;
}

export interface ThreadMessage {
  id: string;
  sender: string;
  role: string;
  time: string;
  text: string;
  fromParent?: boolean;
}

export const INITIAL_SCHOLARS: Record<'bilal' | 'amina' | 'yusuf', ScholarProfile> = {
  bilal: {
    id: 'bilal',
    name: 'Bilal Ssemakula',
    shortName: 'Bilal S.',
    avatar: '/images/home/perspective-bilal.webp',
    classLabel: 'Primary 7 · Candidate Wing (UNEB PLE)',
    shortClass: 'P.7 · Boarding',
    wing: 'Upper Primary',
    residency: 'Boarding Scholar (Mandatory Candidate Wing)',
    studentNo: 'JIS-2021-0118',
    schoolPay: '1004829104',
    house: 'Jiddah House (Green)',
    houseColor: '#0B6E3B',
    attendance: 99,
    standing: 'Division 1 (Agg 6)',
    aggregateTrend: [88, 90, 92, 94],
    trendLabels: ['T2 ’26', 'T3 ’26', 'BOT ’27', 'Mid ’27'],
    juzDone: 7,
    juzActive: 8,
    juzTarget: 30,
    hifdhNote: 'Consistent morning Qur’an halqa after Subhi; Surah Al-Mulk through Juz Amma & Tabarak verified with strong Tajweed.',
    sabakLog: [
      { day: 'Today · Subhi', sabak: 'Surah Al-Anfal (vv. 41–54)', manzil: 'Juz 6 (Full)', rating: 'Mumtaz · 96%' },
      { day: 'Yesterday', sabak: 'Surah Al-Anfal (vv. 26–40)', manzil: 'Juz 5 (Half)', rating: 'Jayyid Jiddan · 92%' },
      { day: 'Mon 16 Feb', sabak: 'Surah Al-Anfal (vv. 1–25)', manzil: 'Juz 4 (Full)', rating: 'Mumtaz · 95%' },
    ],
    mutuun: [
      { ar: 'تُحْفَةُ الْأَطْفَالِ', en: 'Tuhfat al-Atfal (Tajweed)', status: 'Mastered', mastered: true },
      { ar: 'الْأُصُولُ الثَّلَاثَةُ', en: 'Usool ath-Thalaathah', status: 'Mastered', mastered: true },
      { ar: 'الْقَوَاعِدُ الْأَرْبَعُ', en: 'Al-Qawaid al-Arba‘', status: 'In Progress', mastered: false },
      { ar: 'الْأَرْبَعُونَ النَّوَوِيَّةُ', en: '40 Hadith an-Nawawi', status: '24 / 42 Verified', mastered: false },
    ],
    secular: [
      ['Mathematics (UNEB Core)', 94, 'D1'],
      ['English Language & Composition', 91, 'D1'],
      ['Integrated Science & Practicals', 93, 'D1'],
      ['Social Studies (SST) & IRE', 95, 'D1'],
    ],
    theology: [
      ['Qur’an Recitation & Tajweed', 96, 'D1'],
      ['Fiqh (Islamic Jurisprudence)', 92, 'D1'],
      ['Aqeedah & Prophetic Seerah', 95, 'D1'],
      ['Arabic Language (Lughah)', 89, 'D2'],
    ],
    homework: [
      { due: 'Tomorrow · 07:30', subject: 'UNEB Mathematics', task: 'Past Paper Set 4 — Fractions, Ratios & Speed Graphs', status: 'Due Soon' },
      { due: 'Fri 20 Feb', subject: 'Integrated Science', task: 'Human Circulatory System Lab Diagram & Questions', status: 'Submitted' },
      { due: 'Mon 16 Feb', subject: 'Islamic Theology', task: 'Fiqh of Ramadhan Fasting & Zakah al-Fitr Essay', status: 'Graded' },
    ],
    teacherRemark: 'Bilal leads evening P.7 Mathematics revision circles with calm focus and guides younger boarders respectfully during Maghrib.',
    headRemark: 'Strong Division 1 UNEB PLE contender (Aggregate 4–6 target). Maintain balanced evening prep and peaceful sleep hygiene.',
    invoiceBase: [
      ['P.7 Boarding Tuition (Term 1 2027)', 750000],
      ['UNEB PLE Registration & Mock Series', 150000],
      ['Termly Campus Medical Care', 30000],
      ['Blessed Ramadhan Campus Care (2027)', 50000],
    ],
    siblingDiscount: 0,
    buyoutAmount: 518000,
    buyoutOpted: true,
    transactions: [
      { date: '28 Jan 2027', ref: 'SP-8841209', rail: 'SchoolPay (MTN *165*80#)', category: 'Tuition', amount: 850000, receipt: 'JIS-RCT-2027-0418' },
      { date: '09 Feb 2027', ref: 'AM-3910442', rail: 'Airtel Money Push', category: 'Tuition', amount: 250000, receipt: 'JIS-RCT-2027-0721' },
    ],
    health: {
      bloodGroup: 'O+',
      allergies: 'None Known',
      immunization: 'Verified (Full Childhood Schedule)',
      sickbayStatus: 'Healthy · Zero Active Alerts',
      lastCheckup: '30 Jan 2027 · Reporting Screening',
      nurseNote: 'Routine opening check normal (Temp 36.6°C). Encouraged to maintain hydration during afternoon CAPE football.',
      visits: [
        { date: '30 Jan 2027', reason: 'Term 1 Opening Medical Screening', action: 'Cleared for Boarding & Sports' },
        { date: '18 Oct 2026', reason: 'Mild Seasonal Flu', action: 'Rest, fluids & parent notified — resolved in 24h' },
      ],
    },
    welfare: [
      { time: 'Today · 05:10 AM', tag: 'Subhi & Adhkar', detail: 'Attended Subhi congregation & morning Adhkar at Campus Masjid.' },
      { time: 'Yesterday · 08:45 PM', tag: 'Candidate Prep', detail: 'Completed supervised P.7 Mock Mathematics revision (2h 15m).' },
      { time: '30 Jan 2027', tag: 'Boarding Intake', detail: 'Matron trunk & mattress inspection passed; 50% reporting rule cleared.' },
    ],
    todayPulse: [
      { time: '05:10 AM', label: 'Subhi & Dawn Qur’an Halqa', meta: 'Present · Campus Masjid', tone: 'green' },
      { time: '08:00 AM', label: 'UNEB Mathematics Mock Drill', meta: 'Scored 94% (D1)', tone: 'gold' },
      { time: '01:15 PM', label: 'Dhuhr Salah & Balanced Halal Lunch', meta: 'Posho, Beef Stew & Greens', tone: 'green' },
      { time: '04:30 PM', label: 'CAPE Jiddah House Football', meta: 'Main Pitch · Coach Ssemwogerere', tone: 'orange' },
    ],
  },
  amina: {
    id: 'amina',
    name: 'Amina Nakato',
    shortName: 'Amina N.',
    avatar: '/images/home/perspective-amina.webp',
    classLabel: 'Primary 3 · Lower Primary Foundation',
    shortClass: 'P.3 · Day + Van',
    wing: 'Lower Primary',
    residency: 'Day Scholar · School Van (Zone 2 · Kisozi Route)',
    studentNo: 'JIS-2024-0392',
    schoolPay: '1004829105',
    house: 'Blue House',
    houseColor: '#1D4ED8',
    attendance: 97,
    standing: 'Top Quartile (89%)',
    aggregateTrend: [82, 85, 87, 89],
    trendLabels: ['T2 ’26', 'T3 ’26', 'BOT ’27', 'Mid ’27'],
    juzDone: 3,
    juzActive: 4,
    juzTarget: 30,
    hifdhNote: 'Joyful, melodic memorization in Juz Amma & Juz Tabarak with clear Makharij and confident morning assembly Du’as.',
    sabakLog: [
      { day: 'Today · 08:30', sabak: 'Surah Al-Qalam (vv. 1–18)', manzil: 'Juz 30 (Full)', rating: 'Mumtaz · 94%' },
      { day: 'Yesterday', sabak: 'Surah Al-Mulk (Complete Review)', manzil: 'Surah An-Naba', rating: 'Mumtaz · 95%' },
    ],
    mutuun: [
      { ar: 'يَسَّرْنَا الْقُرْآنَ', en: 'Yasarnah Al-Qur’an Reader', status: 'Completed', mastered: true },
      { ar: 'حِصْنُ الْمُسْلِمِ', en: 'Daily Adhkar & Du’as Booklet', status: 'Mastered', mastered: true },
      { ar: 'تُحْفَةُ الْأَطْفَالِ', en: 'Tuhfat al-Atfal (Intro)', status: 'Active Study', mastered: false },
    ],
    secular: [
      ['Literacy & English Reading', 91, 'D1'],
      ['Primary 3 Numeracy', 88, 'D2'],
      ['Environmental & Science Discovery', 90, 'D1'],
      ['Luganda & Cultural Values', 87, 'D2'],
    ],
    theology: [
      ['Qur’an & Yasarnah Fluency', 94, 'D1'],
      ['Daily Adhkar & Du’as', 96, 'D1'],
      ['Islamic Manners (Adab)', 95, 'D1'],
      ['Foundational Arabic Writing', 85, 'D2'],
    ],
    homework: [
      { due: 'Tomorrow · 07:30', subject: 'English Literacy', task: 'Read Story Chapter 3 aloud with parent & answer 5 questions', status: 'Due Soon' },
      { due: 'Thu 19 Feb', subject: 'P.3 Numeracy', task: 'Multiplication Tables 6–9 Practice Sheet', status: 'Submitted' },
    ],
    teacherRemark: 'Amina participates brightly in reading circles, writes neatly, and greets teachers and elders with exemplary Islamic etiquette.',
    headRemark: 'Wonderful lower-primary progression. Keep reading 15 minutes aloud together every evening at home.',
    invoiceBase: [
      ['P.1–P.4 Day Scholar Tuition (Term 1 2027)', 300000],
      ['School Van Transport (Zone 2 · Kisozi)', 200000],
    ],
    siblingDiscount: 35000,
    buyoutAmount: 214500,
    buyoutOpted: true,
    transactions: [
      { date: '01 Feb 2027', ref: 'MM-7740119', rail: 'MTN MoMo Instant Push', category: 'Tuition', amount: 260000, receipt: 'JIS-RCT-2027-0602' },
    ],
    health: {
      bloodGroup: 'A+',
      allergies: 'Mild Peanut Sensitivity (Kitchen Alerted)',
      immunization: 'Verified (Full Childhood Schedule)',
      sickbayStatus: 'Healthy · Allergy Protocol Active',
      lastCheckup: '01 Feb 2027 · Opening Check',
      nurseNote: 'Kitchen matron has peanut-free meal marker logged for Amina’s P.3 lunch table.',
      visits: [
        { date: '01 Feb 2027', reason: 'Term 1 Allergy Card Verification', action: 'Logged on Kitchen & Class Teacher register' },
      ],
    },
    welfare: [
      { time: 'Today · 07:12 AM', tag: 'School Van', detail: 'Boarded Jiddah Van #02 (Kisozi Route); checked in at Nsaggu Gate safely.' },
      { time: '10 Feb 2027', tag: 'CAPE Sports', detail: 'Participated in Girls’ Netball & Supervised Swimming orientation.' },
      { time: '01 Feb 2027', tag: 'Opening Day', detail: 'Day Term 1 Opening checked in; burnt-orange & green uniform spotless.' },
    ],
    todayPulse: [
      { time: '07:12 AM', label: 'School Van #02 Arrival', meta: 'Safely checked in · Nsaggu Gate', tone: 'green' },
      { time: '09:15 AM', label: 'Morning Qur’an & Yasarnah', meta: 'Surah Al-Qalam · 94%', tone: 'gold' },
      { time: '12:50 PM', label: 'Halal Lunch (Allergy-Safe Tray)', meta: 'Rice, Chicken & Fresh Fruit', tone: 'green' },
      { time: '04:05 PM', label: 'Evening Van Dispatch', meta: 'ETA Kisozi Drop-Off 04:40 PM', tone: 'orange' },
    ],
  },
  yusuf: {
    id: 'yusuf',
    name: 'Yusuf Kigozi',
    shortName: 'Yusuf K.',
    avatar: '/images/home/perspective-scholar.webp',
    classLabel: 'Full-Time Residential Tahfeedh Wing',
    shortClass: 'Tahfeedh · 18 Juz',
    wing: 'Tahfeedh Centre',
    residency: 'Residential Boarding · Hifdh Sanctuary',
    studentNo: 'JIS-2025-0511',
    schoolPay: '1004829106',
    house: 'Orange House',
    houseColor: '#E57217',
    attendance: 100,
    standing: '18 / 30 Juz Verified',
    aggregateTrend: [11, 14, 16, 18],
    trendLabels: ['T2 ’26', 'T3 ’26', 'Jan ’27', 'Now'],
    juzDone: 18,
    juzActive: 19,
    juzTarget: 30,
    hifdhNote: 'Memorizing 1.5 pages of new Sabak daily after Subhi with a 96% weekly Manzil retention audit before Senior Ustadh.',
    sabakLog: [
      { day: 'Today · 04:20 AM', sabak: 'Juz 19 · Surah Al-Furqan (pp. 360–361)', manzil: 'Juz 14 (Full)', rating: 'Mumtaz · 98%' },
      { day: 'Yesterday', sabak: 'Juz 19 · Surah Al-Furqan (pp. 358–359)', manzil: 'Juz 13 (Full)', rating: 'Mumtaz · 97%' },
      { day: 'Mon 16 Feb', sabak: 'Juz 18 Complete Khatm Audit', manzil: 'Juz 18 (Verified)', rating: 'Distinction · 96%' },
    ],
    mutuun: [
      { ar: 'تُحْفَةُ الْأَطْفَالِ', en: 'Tuhfat al-Atfal', status: 'Mastered', mastered: true },
      { ar: 'الْمُقَدِّمَةُ الْجَزَرِيَّةُ', en: 'Al-Muqaddimah al-Jazariyyah', status: 'Mastered', mastered: true },
      { ar: 'الْأُصُولُ الثَّلَاثَةُ', en: 'Usool ath-Thalaathah', status: 'Mastered', mastered: true },
      { ar: 'الْقَوَاعِدُ الْأَرْبَعُ', en: 'Al-Qawaid al-Arba‘', status: 'Mastered', mastered: true },
      { ar: 'كِتَابُ التَّوْحِيدِ', en: 'Kitab at-Tawheed', status: 'Active Study', mastered: false },
      { ar: 'الْأَرْبَعُونَ النَّوَوِيَّةُ', en: '40 Hadith an-Nawawi', status: '36 / 42 Verified', mastered: false },
    ],
    secular: [
      ['English Communication', 84, 'D2'],
      ['Core Mathematics', 82, 'D2'],
      ['General Science & Health', 86, 'D2'],
      ['ICT & Typing Skills', 88, 'D2'],
    ],
    theology: [
      ['30-Juz Hifdh (Sabak & Manzil)', 98, 'D1'],
      ['Tajweed Application', 96, 'D1'],
      ['Six Classical Mutuun', 95, 'D1'],
      ['Arabic Morphology & Fiqh', 92, 'D1'],
    ],
    homework: [
      { due: 'Tonight · 07:30', subject: 'Manzil Revision', task: 'Revise Juz 15 smoothly ahead of Friday Ustadh Audit', status: 'Due Soon' },
      { due: 'Wed 18 Feb', subject: 'Kitab at-Tawheed', task: 'Memorize Chapter 8 Dalil verses with Arabic vocalization', status: 'Submitted' },
    ],
    teacherRemark: 'Yusuf led Ramadhan Taraweeh practice with serene accuracy and mentors junior Tahfeedh brothers during evening Muraja‘ah.',
    headRemark: 'A shining example inside our Full-Time Tahfeedh sanctuary. Projected for full 30-Juz Khatm ahead of schedule, Insha’Allah.',
    invoiceBase: [
      ['Full-Time Tahfeedh 22-Item New Comer Package (Tuition, Uniforms, Books & Care)', 1476600],
    ],
    siblingDiscount: 75000,
    buyoutAmount: 0,
    buyoutOpted: false,
    transactions: [
      { date: '15 Jan 2027', ref: 'PS-9012844', rail: 'Diaspora Visa / Mastercard (Pesapal)', category: 'Tuition', amount: 1401600, receipt: 'JIS-RCT-2027-0110' },
    ],
    health: {
      bloodGroup: 'B+',
      allergies: 'None Known',
      immunization: 'Verified (Full Childhood Schedule)',
      sickbayStatus: 'Healthy · Zero Active Alerts',
      lastCheckup: '30 Jan 2027 · Tahfeedh Intake Medical',
      nurseNote: 'Excellent hydration & voice care routine; warm ginger-honey tea provided after dawn recitation during chilly mornings.',
      visits: [
        { date: '30 Jan 2027', reason: 'Tahfeedh Residential Medical Clearance', action: 'All 7 mandatory Tahfeedh records verified & filed' },
      ],
    },
    welfare: [
      { time: 'Today · 04:15 AM', tag: 'Dawn Sabak', detail: 'Awake for dawn Sabak halqa; Subhi prayer led in congregation.' },
      { time: '12 Feb 2027', tag: 'Hifdh Milestone', detail: 'Juz 18 full revision audit passed with Senior Ustadh (96%).' },
      { time: '30 Jan 2027', tag: 'Boarding Vetting', detail: 'All 7 mandatory Tahfeedh vetting records verified & filed.' },
    ],
    todayPulse: [
      { time: '04:15 AM', label: 'Dawn Sabak Halqa', meta: '1.5 Pages Memorized · 98%', tone: 'green' },
      { time: '10:30 AM', label: 'Kitab at-Tawheed Circle', meta: 'Sheikh Abdallah · Masjid Wing', tone: 'gold' },
      { time: '02:00 PM', label: 'Secular ICT & English Bridge', meta: 'Computer Lab · 88%', tone: 'green' },
      { time: '07:45 PM', label: 'Evening Manzil Muraja‘ah', meta: 'Juz 14 Full Revision', tone: 'orange' },
    ],
  },
};

export const INITIAL_APPLICATIONS: ChildApplication[] = [
  {
    id: 'APP-2027-0841',
    learnerName: 'Mariam Namukasa',
    year: '2027 (Term 1)',
    programme: 'Nursery — Baby Class (ECD)',
    residency: 'Day Scholar + School Van',
    status: 'Open (In Progress)',
    stepsDone: 3,
    stepsTotal: 4,
    screeningDate: 'Pending Submission',
    aidTrack: 'Multi-Child Sibling Discount (4th Child)',
  },
];

export const WEEKLY_HALAL_MENU = [
  { day: 'Monday', breakfast: 'Millet Porridge & Warm Milk', lunch: 'Posho, Tender Beef Stew & Greens', supper: 'Rice, Red Beans & Watermelon' },
  { day: 'Tuesday', breakfast: 'Spiced Tea & Wholemeal Bread', lunch: 'Matooke, G-Nut Sauce & Steamed Greens', supper: 'Posho, Fish Fillet & Cabbage' },
  { day: 'Wednesday', breakfast: 'Oat & Maize Porridge', lunch: 'Pilau Rice, Halal Chicken & Kachumbari', supper: 'Irish Potatoes & Beef Stew' },
  { day: 'Thursday', breakfast: 'Warm Milk Tea & Boiled Eggs', lunch: 'Posho, Beans & Pumpkin', supper: 'Rice, G-Nut Sauce & Fresh Oranges' },
  { day: 'Friday (Jumu‘ah)', breakfast: 'Special Cinnamon Tea & Mandazi', lunch: 'Jumu‘ah Special Pilau, Halal Beef & Fruit', supper: 'Matooke, Beans & Greens' },
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    category: 'Ramadhan',
    date: '14 Feb 2027',
    title: 'Blessed Ramadhan 2027 Suhoor, Iftar & Tarawih Campus Schedule',
    summary: 'Warm Suhoor meals are served at 04:30 AM for fasting Upper Primary & Tahfeedh boarders, followed by communal campus Iftar dates, soup, and balanced platters. Non-fasting Nursery & Lower Primary learners receive their normal full meal schedule.',
    author: 'Principal Ustadh Luqman Swaleh Ngobi',
    isNew: true,
  },
  {
    id: 'news-2',
    category: 'Circular',
    date: '06 Feb 2027',
    title: 'Term 1 Beginning-of-Term Assessment Dates Confirmed',
    summary: 'Islamic Theology BOT exams take place 14–15 February and NCDC Secular BOT exams run 17–18 February. Digital scorecards publish live inside the Jiddah Family Portal within 72 hours of marking.',
    author: 'Director of Studies · Academic Office',
  },
  {
    id: 'news-3',
    category: 'Event',
    date: '02 Feb 2027',
    title: 'Visitation & Careers Mentorship Day — Pre-Register QR Gate Passes',
    summary: 'Saturday, 27 March 2027 is our official Term 1 Visitation & Careers Day. Guardians can generate instant QR Gate Passes under Welfare & QR Pass to skip Main Gate queues. Reminder: strictly zero outside snacks.',
    author: 'Nsaggu Campus Welfare & Security Desk',
  },
  {
    id: 'news-4',
    category: 'Academic',
    date: '25 Jan 2027',
    title: '2027 Merit Scholarships & Multi-Child Sibling Discounts Active',
    summary: 'Families with 2, 3, or 4+ children enrolled simultaneously now see their sibling tuition credit directly on their Bursar statement. P.5–P.7 Academic & Young Hafidh merit screening interviews remain open.',
    author: 'School Bursar & Board Finance Subcommittee',
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  { id: 'evt-1', date: '10 Mar 2027', time: '08:00 AM – 04:00 PM', title: 'Eid al-Fitr (Iddi Day) Campus Thanksgiving Feast', location: 'Nsaggu Main Courtyard & Masjid', category: 'Faith & Community', rsvped: true },
  { id: 'evt-2', date: '27 Mar 2027', time: '09:00 AM – 04:30 PM', title: 'Official Visitation Day & Careers Mentorship Showcase', location: 'Nsaggu Campus Classrooms & Lawn', category: 'Current Families', rsvped: false },
  { id: 'evt-3', date: '30 Apr 2027', time: '08:30 AM – 01:00 PM', title: 'Term 1 Closing Assembly & Report Card Pickup', location: 'Nsaggu Assembly Hall', category: 'Academic', rsvped: false },
  { id: 'evt-4', date: 'Q3 2027 (TBC)', time: '09:00 AM – 05:00 PM', title: 'Est. 2014 Founders’ Anniversary & Grand Qur’an Khatm', location: 'Nsaggu Main Campus', category: 'Heritage Milestone', rsvped: false },
];

export const INITIAL_MESSAGES: ThreadMessage[] = [
  {
    id: 'm1',
    sender: 'Tr. Sulaiman Mukasa',
    role: 'P.7 Candidate Class Teacher',
    time: 'Yesterday · 04:15 PM',
    text: 'Assalamu Alaikum Hajji Ibrahim. Bilal scored 94% in our UNEB Mathematics Speed & Ratios Mock today and patiently helped two peers revise after Asr. Proud of his focus!',
  },
  {
    id: 'm2',
    sender: 'Hajji Ibrahim Ssemakula',
    role: 'Parent / Guardian',
    time: 'Yesterday · 05:02 PM',
    text: 'Wa Alaikum Assalam Teacher Sulaiman. Alhamdulillah, thank you for the update! We will be at Nsaggu early on Visitation Day (27 Mar) to review his full mock workbook together.',
    fromParent: true,
  },
  {
    id: 'm3',
    sender: 'School Bursar Office',
    role: 'Finance & SchoolPay Desk',
    time: '12 Feb 2027 · 10:20 AM',
    text: 'Friendly reminder: Amina Nakato’s Term 1 balance currently sits at 44% paid. Clearing UGX 40,000+ via SchoolPay (*165*80#) unlocks her automatic 50% Green Clearance badge.',
  },
];

export const INITIAL_ADMIN_QUEUE = [
  { id: 'APP-2027-0835', learner: 'Hamza Lubega', parent: 'Dr. Rashid Lubega', classTarget: 'P.6 (IPLE · Boarding)', track: 'Academic Distinction Merit Exam', score: '96% Screening', status: 'Pending Review' },
  { id: 'APP-2027-0838', learner: 'Zainab Nansubuga', parent: 'Mrs. Fatuma Nansubuga', classTarget: 'Full-Time Tahfeedh', track: 'Young Hafidh Oral Audition (12 Juz)', score: '95% Tajweed', status: 'Pending Review' },
  { id: 'APP-2027-0840', learner: 'Musa Kasozi', parent: 'Hajjat Safina Kasozi', classTarget: 'P.4 Boarding', track: 'Need-Based Family Grant (Imam Verified)', score: 'Dossier Complete', status: 'Pending Review' },
];
