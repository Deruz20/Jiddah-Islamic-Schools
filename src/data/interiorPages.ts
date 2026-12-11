import type { OpenQuestionId } from '../lib/tbc';

export interface InteriorBlock {
  heading: string;
  body: string[];
  bullets?: string[];
  sampleTag?: {
    id: OpenQuestionId;
    variant: 'sample' | 'bursar' | 'tbc';
    text?: string;
  };
}

export interface InteriorPhotoConfig {
  slotId: string;
  mode: 'real' | 'stock' | 'placeholder';
  src?: string;
  desktopSrc?: string;
  alt: string;
  caption: string;
  specLabel?: string;
  credit?: string;
}

export interface InteriorPageConfig {
  eyebrow: string;
  lead: string;
  photo?: InteriorPhotoConfig;
  secondaryPhoto?: InteriorPhotoConfig;
  widget?:
    | 'fees'
    | 'apply'
    | 'visit'
    | 'contact'
    | 'location'
    | 'daily-programme'
    | 'leadership'
    | 'cape-houses'
    | 'faq'
    | 'calendar'
    | 'results'
    | 'tahfeedh-docs'
    | 'transport-requirements'
    | 'mission-values'
    | 'search';
  blocks: InteriorBlock[];
  cta?: { label: string; href: string; secondaryLabel?: string; secondaryHref?: string };
}

export const INTERIOR_PAGES: Record<string, InteriorPageConfig> = {
  about: {
    eyebrow: 'About Jiddah Islamic · Est. [year]',
    lead: 'An integrated Nursery, Primary (Day & Boarding), and Full-Time Tahfeedh community along Nsaggu, Nakawuka Road in Wakiso District.',
    photo: {
      slotId: 'HERO-01',
      mode: 'real',
      src: '/images/preview/campus-facade-wide-mobile.webp',
      desktopSrc: '/images/preview/campus-facade-wide-desktop.webp',
      alt: 'Wide rear view of Jiddah Islamic Nursery and Primary School main building facade and assembly courtyard',
      caption: 'Real 2026 wide campus exterior at Nsaggu, Nakawuka Road (zero child close-ups).',
    },
    blocks: [
      {
        heading: 'Our Story & Foundation (Est. [year])',
        body: [
          'Sample school history structure: Jiddah Islamic Nursery and Primary School was established in [year] to serve families in Wakiso and Greater Kampala seeking strong Ugandan national primary education without compromising daily Islamic upbringing, Qur’an fluency, and modest discipline.',
          'Today, learners progress smoothly from Early Childhood Nursery through Primary 7—or enroll in our dedicated residential Tahfeedh programme—guided by teachers who embrace our “Parent Teachers” mentoring ethos.',
        ],
        sampleTag: { id: 'OQ-08', variant: 'sample' },
      },
      {
        heading: 'Why Families Choose Nsaggu Campus',
        body: [
          'Located off Kampala–Masaka Road along the Nakawuka corridor, our campus brings together secular academics, daily congregational prayer, structured boarding care, and practical 2027 CAPE enrichment.',
        ],
        bullets: [
          'Integrated NCDC Nursery & Primary (P.1–P.7) with dedicated P.6 IPLE and P.7 UNEB PLE candidate preparation.',
          'Full-time residential Tahfeedh memorizing the Holy Qur’an and six classical Islamic texts.',
          'Balanced campus meals with a strict zero-external-snacks safety policy protecting every boarding child.',
          'Orphans Bursary pathway supporting eligible families with valid NIRA documentation.',
        ],
      },
    ],
    cta: { label: 'Apply for 2027 Intake', href: '/admissions/apply', secondaryLabel: 'Meet Leadership', secondaryHref: '/about/leadership' },
  },

  'about/mission-and-ethos': {
    eyebrow: 'Motto, Vision, Mission & Core Values',
    lead: '“Strive For Life And Here After” — published verbatim from Jiddah Islamic Schools’ official brochure and circulars.',
    widget: 'mission-values',
    blocks: [
      {
        heading: 'Our “Parent Teachers” Ethos',
        body: [
          'In our circulars, Jiddah emphasizes “Parent Teachers”—educators who combine classroom rigour with genuine parental care, daily prayer leadership, hygiene guidance, and respectful Adab.',
        ],
        bullets: [
          'Morning Aqeedah and Adab lessons before regular classes begin.',
          'Five daily congregational prayers with full morning and evening mosque Adhkar.',
          'Safe, dignified boarding supervision with overnight security lighting and strict warden oversight.',
        ],
      },
    ],
    cta: { label: 'Explore Faith & Tarbiyah', href: '/faith' },
  },

  'about/leadership': {
    eyebrow: 'School Administration',
    lead: 'Led by Headteacher Luqman Swaleh Ngobi alongside dedicated academic, theology, bursary, and boarding care leads.',
    widget: 'leadership',
    blocks: [],
    cta: { label: 'Contact Principal on WhatsApp', href: '/contact' },
  },

  'about/facilities': {
    eyebrow: 'Nsaggu Campus Environment',
    lead: 'Purpose-built classrooms, mosque worship space, secure boarding quarters, dining kitchen, and 2027 CAPE outdoor play spaces.',
    photo: {
      slotId: 'CAMPUS-01',
      mode: 'real',
      src: '/images/preview/campus-courtyard-wide-mobile.webp',
      desktopSrc: '/images/preview/campus-courtyard-wide-desktop.webp',
      alt: 'Wide rear view of Jiddah Islamic Primary classroom block and paved assembly courtyard',
      caption: 'Real 2026 wide campus photograph (classroom block & paved courtyard).',
    },
    secondaryPhoto: {
      slotId: 'SLOT-MOSQUE',
      mode: 'placeholder',
      alt: 'Nsaggu Campus Mosque Architectural Photo',
      caption: 'Dedicated placeholder for the actual campus Masjid (no stock mosque clichés used).',
      specLabel: '960 × 600 px (16:10 landscape, <= 65 KB WebP)',
    },
    blocks: [
      {
        heading: 'Learning & Worship Spaces',
        body: [
          'Wide architectural views show our painted primary classroom blocks, paved assembly courtyard, and dedicated mosque worship schedule supporting all five daily prayers.',
        ],
        bullets: [
          'Dedicated Nursery (ECD), Lower Primary, and Upper Primary classrooms.',
          'On-campus Mosque hosting morning/evening Adhkar, daily Salah, and Qur’an circles.',
          'Secure residential dormitories locked during daytime classes with overnight security lighting.',
          'Clean campus kitchen enforcing zero outside snacks or beverages for learner health.',
        ],
        sampleTag: { id: 'OQ-14', variant: 'sample', text: 'Additional Masjid & classroom photos — school to supply' },
      },
    ],
    cta: { label: 'Book a Campus Tour', href: '/admissions/visit' },
  },

  'about/location': {
    eyebrow: 'Nsaggu, Nakawuka Road',
    lead: 'Easily reached off Kampala–Masaka Road via Natete, Kinawa, Kasenge, and Nkungutale toward Munkabira.',
    widget: 'location',
    blocks: [],
  },

  news: {
    eyebrow: 'Campus Updates & Circular Highlights',
    lead: 'Key announcements from our Term 1 2027 circular alongside sample editorial notice slots for ongoing term news.',
    blocks: [
      {
        heading: 'Term 1 2027 Admissions Interviews Open 11 January 2027',
        body: [
          'Admissions interviews for Nursery, Primary (P.1–P.7), and Full-Time Boarding Tahfeedh open Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Boarding scholars report 30–31 January 2027 and Day scholars report Monday, 1 February 2027.',
        ],
      },
      {
        heading: '2027 CAPE Enrichment & Visitation / Careers Day (27 March 2027)',
        body: [
          'Building on our holistic curriculum, 2027 introduces structured Creative Art and Physical Education (CAPE) including swimming, football, netball, fire safety training, and running, alongside Visitation & Careers Day on Saturday, 27 March 2027.',
        ],
      },
      {
        heading: 'Sample Notice Slot: Termly Academic & Mosque Achievements',
        body: [
          'School administration will publish verified PLE/IPLE celebration notices, holiday study circulars, and parent meeting minutes here before public launch.',
        ],
        sampleTag: { id: 'OQ-08', variant: 'sample' },
      },
    ],
    cta: { label: 'View Full 2027 Calendar', href: '/calendar' },
  },

  calendar: {
    eyebrow: 'Ugandan Three-Term Academic Year',
    lead: 'Verified Term 1 2027 reporting, Ramadhan, Eid, Visitation & Careers Day, and closing dates, plus Terms 2–3 confirmation slots.',
    widget: 'calendar',
    blocks: [],
    cta: { label: 'Book an Admissions Interview', href: '/admissions/apply' },
  },

  admissions: {
    eyebrow: '2027 Admissions Overview',
    lead: 'Clear, transparent entry steps for Nursery, Primary (Day & Boarding), and Full-Time Residential Tahfeedh.',
    photo: {
      slotId: 'CAMPUS-01',
      mode: 'real',
      src: '/images/preview/campus-courtyard-wide-mobile.webp',
      desktopSrc: '/images/preview/campus-courtyard-wide-desktop.webp',
      alt: 'Wide rear view of Jiddah Islamic learners facing Primary classroom block at Nsaggu campus',
      caption: 'Real 2026 wide campus courtyard photograph along Nakawuka Road.',
    },
    blocks: [
      {
        heading: 'Four Simple Steps to Enroll for Term 1 2027',
        body: [
          'Our admissions office welcomes prospective families Monday to Friday (8:00 AM – 5:00 PM) beginning 11 January 2027.',
        ],
        bullets: [
          '1. Submit a pre-registration inquiry online (routed directly to Principal WhatsApp +256 745 527 821) or visit Nsaggu Campus.',
          '2. Attend an admissions interview with your child (previous report card, birth certificate copy, passport photos; Interview UGX 20,000).',
          '3. Complete the Admission Form (UGX 30,000) and receive your child’s class placement and fee slip.',
          '4. Report on 30–31 January 2027 (Boarding) or Monday, 1 February 2027 (Day) with requirements or cash buy-out.',
        ],
      },
      {
        heading: 'Important Entry Policies',
        body: [
          'To uphold strong academic focus and boarding discipline, please note these key school policies from our 2027 circulars:',
        ],
        bullets: [
          'Primary 6 and Primary 7 are strictly Boarding to support P.6 IPLE and P.7 UNEB PLE evening preps.',
          'Full-Time Tahfeedh is residential-only and admits girls under 18 and boys under 15 with religious & LC1 recommendations.',
          'Orphans Bursary applications are welcome with valid NIRA documentation and passport photos.',
        ],
      },
    ],
    cta: { label: 'Apply Online Now', href: '/admissions/apply', secondaryLabel: '2027 Fee Estimator', secondaryHref: '/admissions/fees' },
  },

  'admissions/apply': {
    eyebrow: 'Online Pre-Registration',
    lead: 'Submit your child’s 2027 pre-registration directly to the Principal’s monitored WhatsApp (+256 745 527 821).',
    widget: 'apply',
    blocks: [],
  },

  'admissions/fees': {
    eyebrow: '2027 Tuition, Uniforms & Exams',
    lead: 'Interactive circular-based fee estimator plus full Day, Boarding, and Full-Time Tahfeedh breakdowns (pending Bursar final sign-off).',
    widget: 'fees',
    blocks: [],
  },

  'admissions/requirements': {
    eyebrow: 'Requirements & Optional Buy-Out',
    lead: 'Bring physical termly items or select the school’s convenient cash buy-out package (UGX 210,000 – 568,000) plus brochure transport zones.',
    widget: 'transport-requirements',
    blocks: [],
    cta: { label: 'Open 2027 Fee Estimator', href: '/admissions/fees' },
  },

  'admissions/bursaries': {
    eyebrow: 'Compassion & Access',
    lead: 'Jiddah Islamic Schools maintains an Orphans Bursary pathway supporting deserving families in our community.',
    blocks: [
      {
        heading: 'Orphans Bursary Documentation Checklist',
        body: [
          'In line with our Term 1 2027 circular, guardians seeking bursary consideration should submit verified documents to the Headteacher’s office during the admissions window:',
        ],
        bullets: [
          'Official NIRA death certificate(s) of deceased parent(s).',
          'Valid NIRA birth certificate of the learner.',
          'Recent passport-size photographs of both learner and guardian.',
          'Previous school report card (for transferring primary learners).',
        ],
      },
      {
        heading: 'Review Process & Confidentiality',
        body: [
          'Every bursary application is reviewed directly and confidentially by school administration. Exact bursary percentage bands and annual intake slots are confirmed individually.',
        ],
        sampleTag: { id: 'OQ-04', variant: 'tbc', text: 'Bursary terms — confirm with Headteacher / Bursar' },
      },
    ],
    cta: { label: 'Inquire Privately via WhatsApp', href: '/contact' },
  },

  'admissions/visit': {
    eyebrow: 'Tour Nsaggu Campus',
    lead: 'Schedule a campus walk-through and admissions interview Monday to Friday, 8:00 AM – 5:00 PM.',
    widget: 'visit',
    blocks: [],
  },

  'admissions/faq': {
    eyebrow: 'Parent Answers',
    lead: 'Clear answers on 2027 interviews, Day vs. Boarding rules, food safety, requirements buy-out, and Ramadhan care.',
    widget: 'faq',
    blocks: [],
    cta: { label: 'Ask Another Question', href: '/contact' },
  },

  academics: {
    eyebrow: 'NCDC Secular + Islamic Theology',
    lead: 'Structured Ugandan early childhood and primary progression integrated seamlessly with Qur’an, Yasarnah, Aqeedah, Adab, and P.6 IPLE.',
    photo: {
      slotId: 'STOCK-01',
      mode: 'stock',
      src: '/images/stock/stock-academics-classroom.webp',
      alt: 'Sunlit empty classroom wooden desks with geometric window light',
      caption: 'Editorial classroom atmosphere — replace with wide Jiddah classroom photograph.',
      credit: 'Unsplash License · Photo by Andrew Bright',
    },
    blocks: [
      {
        heading: 'Four Clear Academic Stages',
        body: [
          'Aligned with Uganda’s National Curriculum Development Centre (NCDC) and UNEB Primary Leaving Examination standards alongside national Islamic examinations:',
        ],
        bullets: [
          'Nursery (ECD — Baby, Middle & Top): Play-based numeracy, phonics readiness, hygiene, Du’a, and Islamic manners.',
          'Lower Primary (P.1 – P.3): NCDC Thematic Curriculum paired with daily Yasarnah, Qur’an recitation, and Wudhu/Salah practice.',
          'Transition & Middle Primary (P.4 – P.5): Full transition to English-medium subject instruction plus Sunnah Mon/Thu optional fast discipline.',
          'Candidate Classes (P.6 – P.7, Boarding Only): Dedicated preparation for P.6 IPLE and P.7 UNEB PLE with supervised evening preps until 10:00 PM.',
        ],
      },
    ],
    cta: { label: 'Explore Theology & P.6 IPLE', href: '/academics/theology-and-iple', secondaryLabel: 'View Academic Results', secondaryHref: '/academics/results' },
  },

  'academics/nursery': {
    eyebrow: 'Early Childhood Development',
    lead: 'Baby, Middle, and Top Class building joyful curiosity, speech confidence, early numeracy, and gentle Islamic Adab.',
    blocks: [
      {
        heading: 'Nurturing First Steps in Learning',
        body: [
          'Our Nursery section follows Uganda’s NCDC Early Childhood Development framework so children enter Primary 1 reading, counting, sharing, and greeting elders with confidence.',
        ],
        bullets: [
          'Day and Boarding care options tailored for young learners (brochure fee tier: UGX 250,000 Day / UGX 550,000 Boarding — pending Bursar confirmation).',
          'Core classroom stationery items conveniently managed directly at school.',
          'Age-appropriate short Surahs, daily Du’a, cleanliness habits, and playful CAPE movement.',
        ],
      },
      {
        heading: 'Sample Nursery Day Rhythm & Readiness Goals',
        body: [
          'Sample structure adapted for Ugandan ECD families: mornings open with warm welcome Du’a, phonics and picture-story circles, counting games, guided outdoor play, nutritious mid-morning snack, and calm afternoon rest.',
        ],
        sampleTag: { id: 'OQ-08', variant: 'sample' },
      },
    ],
    cta: { label: 'Check Nursery Fees', href: '/admissions/fees', secondaryLabel: 'Apply for Nursery', secondaryHref: '/admissions/apply' },
  },

  'academics/lower-primary': {
    eyebrow: 'Primary 1 – Primary 3',
    lead: 'Strong literacy, numeracy, and foundational Islamic theology built on Uganda’s NCDC Thematic Curriculum.',
    blocks: [
      {
        heading: 'Building Unshakeable Core Skills',
        body: [
          'Lower Primary focuses on fluent reading comprehension, mental arithmetic, neat handwriting, environmental awareness, and daily Yasarnah & Qur’an recitation.',
        ],
        bullets: [
          'Structured morning Yasarnah & Qur’an session (06:10 AM – 07:00 AM) before normal lessons.',
          'Continuous classroom assessment ensuring no child falls behind before the P.4 English transition.',
          'Available for both Day and Boarding scholars (brochure P.1–P.4 tier: UGX 300,000 Day / UGX 650,000 Boarding — pending Bursar confirmation).',
        ],
      },
      {
        heading: 'Reading Culture & Homework Partnership',
        body: [
          'Sample academic partnership note: Teachers communicate weekly reading milestones and neatness expectations with parents so Day and Boarding learners build strong independent study habits early.',
        ],
        sampleTag: { id: 'OQ-08', variant: 'sample' },
      },
    ],
    cta: { label: 'View Daily Timetable', href: '/campus-life/daily-programme', secondaryLabel: 'Apply Online', secondaryHref: '/admissions/apply' },
  },

  'academics/upper-primary': {
    eyebrow: 'Primary 4 – Primary 7',
    lead: 'Subject-specialized UNEB mastery across English, Mathematics, Integrated Science, and Social Studies—with strictly Boarding P.6–P.7.',
    photo: {
      slotId: 'STOCK-01',
      mode: 'stock',
      src: '/images/stock/stock-academics-classroom.webp',
      alt: 'Sunlit classroom wooden desks prepared for upper primary lessons',
      caption: 'Editorial study environment — replace with wide Jiddah Upper Primary classroom photo.',
      credit: 'Unsplash License · Photo by Andrew Bright',
    },
    blocks: [
      {
        heading: 'Transition (P.4–P.5) to Candidate Excellence (P.6–P.7)',
        body: [
          'Starting in Primary 4, learners transition cleanly into full English subject instruction across the four UNEB examinable subjects plus Islamic Religious Education and Theology.',
          'Primary 6 and Primary 7 are strictly Boarding so candidates complete P.6 IPLE a full year early and dedicate Primary 7 to calm, high-focus UNEB PLE preparation.',
        ],
        bullets: [
          'P.6 Candidates: National Islamic Primary Leaving Examination (IPLE) sitting & question banks.',
          'P.7 Candidates: Full UNEB PLE registration, regular mock exams, and supervised evening preps (07:10 PM – 10:00 PM).',
          'Optional Monday & Thursday Sunnah fasting care introduced from P.4–P.7.',
        ],
      },
    ],
    cta: { label: 'View Academic Results', href: '/academics/results' },
  },

  'academics/theology-and-iple': {
    eyebrow: 'Islamic Studies & P.6 IPLE',
    lead: 'Daily Aqeedah, Adab, Yasarnah, Qur’an, and Hadith woven seamlessly into every learner’s timetable.',
    photo: {
      slotId: 'STOCK-02',
      mode: 'stock',
      src: '/images/stock/stock-tahfeedh-quran.webp',
      alt: 'Hardbound Holy Quran resting in warm sunlight',
      caption: 'Editorial theology visual — replace with wide Jiddah Qur’an study hall photograph.',
      credit: 'Unsplash License · Photo by Malik Shibly',
    },
    blocks: [
      {
        heading: 'Structured Theology Across Primary',
        body: [
          'Rather than treating Islam as an afterthought, theology anchors the start and close of every school day—from 04:50 AM Aqeedah & Adab through Yasarnah/Qur’an and evening Hadith lessons.',
        ],
        bullets: [
          'Core theology pillars: Holy Qur’an recitation & memorization, Yasarnah, Aqeedah & Adab, and Hadith.',
          'P.6 IPLE preparation allows learners to earn their Islamic Primary Leaving certificate before entering P.7 UNEB PLE year.',
        ],
        sampleTag: { id: 'OQ-11', variant: 'tbc', text: 'Examining board name (UMSC / UQSA / Link) — to be confirmed' },
      },
    ],
    cta: { label: 'Explore Full-Time Tahfeedh', href: '/tahfeedh' },
  },

  'academics/results': {
    eyebrow: 'UNEB PLE & P.6 IPLE Track Record',
    lead: 'Transparent preview slots for Jiddah Islamic Schools’ auditable national examination records—zero invented percentages.',
    widget: 'results',
    blocks: [],
    cta: { label: 'Apply for 2027 Intake', href: '/admissions/apply' },
  },

  tahfeedh: {
    eyebrow: 'Full-Time Residential Hifdh',
    lead: 'A dedicated boarding Qur’an and Hadith memorization centre on our Nsaggu campus—admitting girls under 18 and boys under 15.',
    photo: {
      slotId: 'STOCK-02',
      mode: 'stock',
      src: '/images/stock/stock-tahfeedh-quran.webp',
      alt: 'Hardbound Holy Quran resting in warm sunlight on a prayer rug',
      caption: 'Editorial Tahfeedh visual — replace with wide Jiddah Tahfeedh hall photograph.',
      credit: 'Unsplash License · Photo by Malik Shibly',
    },
    blocks: [
      {
        heading: 'Focused Residential Memorization',
        body: [
          'Run on Uganda’s termly calendar strictly as a boarding programme, Full-Time Tahfeedh allows dedicated memorizers to concentrate completely on the Holy Qur’an and six classical Islamic texts without splitting focus across secular classes.',
        ],
        bullets: [
          'Strictly residential (Boarding Only) for consistent Tajweed, daily revision (Muraja’ah), and spiritual focus.',
          'Admits girls below age 18 and boys below age 15.',
          'Distinctive orange Tahfeedh kanzus, dresses, and jilbabs.',
        ],
        sampleTag: { id: 'OQ-04', variant: 'bursar', text: 'Confirm 2027 intake year wording & fee lock' },
      },
    ],
    cta: { label: 'View Classical Texts Syllabus', href: '/tahfeedh/curriculum', secondaryLabel: 'Tahfeedh Entry & Fees', secondaryHref: '/tahfeedh/admissions-and-fees' },
  },

  'tahfeedh/curriculum': {
    eyebrow: 'Qur’an & Classical Sciences',
    lead: 'Holy Qur’an memorization paired with three fundamental and three subsidiary classical Islamic books.',
    blocks: [
      {
        heading: 'Fundamental Books Memorized Alongside the Holy Qur’an',
        body: [
          'Taken verbatim from Jiddah Islamic Schools’ official Tahfeedh circular:',
        ],
        bullets: [
          '1. Kitaabu Tawheed',
          '2. Al-Arba’uuna Al-Nawawiyyah (Forty Hadith of Imam Al-Nawawi)',
          '3. Umdatul Ahkaam',
        ],
      },
      {
        heading: 'Subsidiary Classical Books (Mutoon)',
        body: [
          'Supporting deeper jurisprudential and credal grounding as learners progress through Hifdh:',
        ],
        bullets: [
          '1. Buluughul Maraam',
          '2. Mutuuni Al-Ilmiyyah',
          '3. Usuul Thalaatha',
        ],
        sampleTag: { id: 'OQ-11', variant: 'tbc', text: 'Certifying board / Hifdh graduation structure — to be confirmed' },
      },
    ],
    cta: { label: 'Check Entry Documents & Fees', href: '/tahfeedh/admissions-and-fees' },
  },

  'tahfeedh/admissions-and-fees': {
    eyebrow: 'Tahfeedh Entry Requirements',
    lead: 'Age limits, required religious & LC1 recommendations, and itemized New Comer fee schedule.',
    widget: 'tahfeedh-docs',
    blocks: [],
    cta: { label: 'Apply for Tahfeedh 2027', href: '/admissions/apply' },
  },

  'campus-life': {
    eyebrow: 'Day & Boarding Experience',
    lead: 'A disciplined, warm residential community balancing prayer, academic focus, healthy meals, and 2027 CAPE enrichment.',
    photo: {
      slotId: 'STOCK-03',
      mode: 'stock',
      src: '/images/stock/stock-cape-pitch.webp',
      alt: 'Green outdoor sports pitch with crisp boundary line',
      caption: 'Editorial athletics ground — replace with wide Nsaggu campus sports field photograph.',
      credit: 'Unsplash License · Photo by Sandro Schuh',
    },
    blocks: [
      {
        heading: 'Life Beyond the Classroom',
        body: [
          'Whether returning home each afternoon as a Day scholar or thriving in our supervised boarding quarters, learners experience clear routines, peer brotherhood and sisterhood, and structured recreation.',
        ],
        bullets: [
          'Complete 04:00 AM – 10:00 PM boarding timetable with warden and teacher-on-duty oversight.',
          '2027 CAPE enrichment: Swimming, Football, Netball, Fire Safety, and Running.',
          'Strict zero-external-snacks policy protecting learner nutrition and health.',
          'Annual Visitation & Careers Day (Saturday, 27 March 2027) inspiring lifelong ambition.',
        ],
      },
    ],
    cta: { label: 'View 23-Slot Daily Programme', href: '/campus-life/daily-programme', secondaryLabel: 'Explore CAPE & Houses', secondaryHref: '/campus-life/cape-and-sports' },
  },

  'campus-life/daily-programme': {
    eyebrow: 'Boarding Timetable',
    lead: 'Interactive, filterable view of our official 04:00 AM – 10:00 PM school schedule and dormitory safety standards.',
    widget: 'daily-programme',
    blocks: [],
  },

  'campus-life/cape-and-sports': {
    eyebrow: '2027 Creative Art & Physical Education',
    lead: 'Structured sports, life safety skills, and four spirited school sports houses—strictly scoped to CAPE and athletics.',
    photo: {
      slotId: 'STOCK-03',
      mode: 'stock',
      src: '/images/stock/stock-cape-pitch.webp',
      alt: 'Green grass sports field with crisp white boundary line',
      caption: 'Editorial athletics visual — replace with wide Nsaggu sports field photo (no swimming photos in preview).',
      credit: 'Unsplash License · Photo by Sandro Schuh',
    },
    widget: 'cape-houses',
    blocks: [],
    cta: { label: 'Book a Campus Visit', href: '/admissions/visit' },
  },

  'campus-life/safety-and-nutrition': {
    eyebrow: 'Boarding Care & Child Protection',
    lead: 'Balanced school catering, overnight security lighting, and our strict zero-external-snacks anti-poisoning safeguard.',
    blocks: [
      {
        heading: 'Nutrition & Campus Food Safety',
        body: [
          'Every boarding family contributes 5 kg of rice per term alongside balanced daily meals prepared hygienically inside our school kitchen. To protect learners against food contamination or poisoning, snacks and drinks brought from outside campus are strictly prohibited.',
        ],
      },
      {
        heading: 'Dormitory Supervision & Health Standards',
        body: [
          'Guided directly by our Headteacher’s written security directives:',
        ],
        bullets: [
          'Dormitory security lights remain on overnight and are switched off only during daytime.',
          'Dormitories lock promptly at 04:30 AM once learners depart in full uniform; daytime entry requires Teacher-on-Duty approval.',
          'Optional Monday & Thursday Sunnah fasting for P.4–P.7 is gently supported with supervised Suhoor/Iftar care.',
        ],
      },
    ],
    cta: { label: 'View Daily Boarding Schedule', href: '/campus-life/daily-programme' },
  },

  'campus-life/holidays-and-careers': {
    eyebrow: 'Careers Day & Learner Growth',
    lead: 'Connecting classroom excellence with real professions on Visitation & Careers Day (27 March 2027).',
    blocks: [
      {
        heading: 'Visitation & Careers Day — Saturday, 27 March 2027',
        body: [
          'Term 1 2027 pairs Parent Visitation Day with Careers Day so learners explore meaningful careers while parents review academic progress directly with teachers.',
        ],
      },
      {
        heading: 'Holiday Guidance & Study Programmes',
        body: [
          'Sample preview note: Holiday revision packages, Qur’an holiday coaching dates, and reporting circulars are issued at each term’s close (Term 1 closes Friday, 30 April 2027).',
        ],
        sampleTag: { id: 'OQ-07', variant: 'sample', text: 'Holiday programme schedule — school to confirm' },
      },
    ],
    cta: { label: 'Check 2027 Calendar', href: '/calendar' },
  },

  faith: {
    eyebrow: 'Living Islamic Character',
    lead: 'Five daily congregational prayers, mosque Adhkar, Qur’anic love, and gentle Adab woven into every hour of school life.',
    photo: {
      slotId: 'STOCK-04',
      mode: 'stock',
      src: '/images/stock/stock-faith-ramadhan.webp',
      alt: 'Forest-green and gold Holy Quran on a carved wooden rehal beside dates',
      caption: 'Editorial Faith & Ramadhan visual — replace with real Nsaggu Masjid interior photo.',
      credit: 'Unsplash License · Photo by Abdullah Arif',
    },
    secondaryPhoto: {
      slotId: 'SLOT-MOSQUE',
      mode: 'placeholder',
      alt: 'Nsaggu Campus Mosque Architectural Photo',
      caption: 'Awaiting wide daylight photograph of the actual school mosque.',
      specLabel: '960 × 600 px (16:10 landscape, <= 65 KB WebP)',
    },
    blocks: [
      {
        heading: 'Worship as Daily Rhythm',
        body: [
          'At Jiddah Islamic Schools, faith is practiced joyfully—not rushed. Every day opens with Aqeedah & Adab lessons, Subhi prayer, full morning Adhkar, and Yasarnah/Qur’an before secular periods begin, continuing through Dhuhr, Asr, mosque Evening Adhkar, Maghrib, and Isha.',
        ],
      },
    ],
    cta: { label: 'Ramadhan & Sunnah Care', href: '/faith/ramadhan-and-eid', secondaryLabel: 'Daily Prayer Schedule', secondaryHref: '/campus-life/daily-programme' },
  },

  'faith/ramadhan-and-eid': {
    eyebrow: 'Ramadhan 2027 & Sunnah Discipline',
    lead: 'Thoughtful boarding Suhoor, Iftar, Taraweeh worship, and Eid joy during Term 1 2027 (Ramadhan expected 8 February 2027).',
    blocks: [
      {
        heading: 'Ramadhan on Campus (Expected 8 Feb – 10 Mar 2027)',
        body: [
          'Term 1 2027 welcomes the blessed month of Ramadhan on campus. Families contribute UGX 50,000 (pending final Bursar confirmation) toward special Ramadhan catering and care, culminating in Eid expected on 10 March 2027.',
        ],
        sampleTag: { id: 'OQ-04', variant: 'bursar' },
      },
      {
        heading: 'Monday & Thursday Sunnah Fasts (P.4 – P.7)',
        body: [
          'Upper Primary learners (P.4–P.7) are gently encouraged in the Sunnah practice of optional Monday and Thursday fasting, supported with proper hydration and supervised Iftar meals.',
        ],
      },
    ],
    cta: { label: 'See Full 2027 Dates', href: '/calendar' },
  },

  'faith/adab-and-mentoring': {
    eyebrow: 'Character & Mentorship',
    lead: 'Cultivating truthfulness, humility, respect for parents and elders, and brotherly/sisterly care through our “Parent Teachers”.',
    blocks: [
      {
        heading: 'Daily Adab Formation',
        body: [
          'Dedicated morning Aqeedah & Adab sessions (04:50 AM – 05:50 AM) reinforce Islamic etiquette in greeting, cleanliness, speaking truthfully, caring for younger learners, and honoring parents.',
        ],
        bullets: [
          'Anchored in Jiddah’s five brochure Core Values: God Fearing, Quality Education, Academic Excellence, Transparency, and Self-Reliance.',
          'Daily guidance from residential wardens, matrons, and teaching mentors modeling calm discipline.',
        ],
      },
      {
        heading: 'Sample Pastoral Care & Peer Leadership Framework',
        body: [
          'Sample pastoral note: Upper Primary prefects and Qur’an circle leaders model punctuality for Salah, neat uniform standards, and kindness toward younger Nursery and Lower Primary siblings.',
        ],
        sampleTag: { id: 'OQ-08', variant: 'sample' },
      },
    ],
    cta: { label: 'Meet School Leadership', href: '/about/leadership', secondaryLabel: 'Explore Mission & Values', secondaryHref: '/about/mission-and-ethos' },
  },

  families: {
    eyebrow: 'Current Families Hub',
    lead: 'Quick access to 2027 parent circulars, fee schedules, uniform rules, visitation dates, and boarding guidelines.',
    blocks: [
      {
        heading: 'Essential Parent Resources',
        body: [
          'Use the sidebar menu to open Term 1 2027 circulars, fee and buy-out checklists, uniform requirements, daily schedules, and Visitation & Careers Day guidance.',
        ],
        bullets: [
          'Boarding Reporting: 30 – 31 January 2027 · Day Reporting: Monday, 1 February 2027.',
          'Visitation & Careers Day: Saturday, 27 March 2027 · Term 1 Close: Friday, 30 April 2027.',
          'Direct Principal WhatsApp Desk: +256 745 527 821.',
        ],
      },
    ],
    cta: { label: 'Read Parent Circulars', href: '/families/circulars', secondaryLabel: '2027 Fee Estimator', secondaryHref: '/admissions/fees' },
  },

  'families/circulars': {
    eyebrow: 'Parent Circulars & Notices',
    lead: 'Key summaries published from Jiddah Islamic Schools’ December 2026 / Term 1 2027 parent circulars.',
    blocks: [
      {
        heading: 'End of Year / Term 1 2027 General Parent Circular',
        body: [
          'Covers Term 1 reporting (30–31 Jan Boarding, 1 Feb Day), Ramadhan (8 Feb, UGX 50,000), Eid (10 Mar), Visitation & Careers Day (27 Mar), Term Close (30 Apr), P.6–P.7 mandatory boarding, CAPE activities, zero-external-snacks safety rule, and Orphans Bursary.',
        ],
      },
      {
        heading: 'Proposed Full-Time Tahfeedh Boarding Circular (2027)',
        body: [
          'Outlines residential Qur’an memorization, six classical texts, age criteria (girls <18, boys <15), required religious & LC1 recommendations, and orange uniform dress code.',
        ],
        sampleTag: { id: 'OQ-04', variant: 'bursar', text: 'PDF downloads — upload final Bursar-signed PDFs before launch' },
      },
    ],
    cta: { label: 'View Daily Boarding Programme', href: '/campus-life/daily-programme' },
  },

  'families/uniforms': {
    eyebrow: 'School & Tahfeedh Dress Code',
    lead: 'Modest, dignified uniforms reflecting Jiddah’s forest-green and orange identity—sourced cleanly through the school.',
    blocks: [
      {
        heading: 'Nursery & Primary Uniforms',
        body: [
          'Primary scholars wear Jiddah’s distinctive orange tops/hijabs paired with deep forest-green skirts or trousers, ensuring smart modesty and instant campus visibility.',
        ],
        bullets: [
          'Day Scholar Uniform Package: UGX 190,000 (pending Bursar confirmation).',
          'Boarding Scholar Uniform Package: UGX 240,000 (pending Bursar confirmation).',
          'Learners exit dormitories at 04:30 AM fully dressed in clean uniform.',
        ],
        sampleTag: { id: 'OQ-11', variant: 'bursar', text: 'Confirm itemized piece counts per uniform package' },
      },
      {
        heading: 'Full-Time Boarding Tahfeedh Dress Code',
        body: [
          'Full-Time Tahfeedh scholars wear dedicated orange kanzus (boys) and orange dresses with modest jilbabs (girls), included inside the itemized New Comer package.',
        ],
      },
    ],
    cta: { label: 'Check Fee Schedule', href: '/admissions/fees' },
  },

  'families/visitation': {
    eyebrow: 'Saturday, 27 March 2027',
    lead: 'Parent Visitation & Careers Day guidelines—supporting safe, joyful family time while protecting campus food safety.',
    blocks: [
      {
        heading: 'Visitation & Careers Day Reminders',
        body: [
          'Term 1 2027 Visitation & Careers Day is scheduled for Saturday, 27 March 2027. Parents are encouraged to meet teachers, review exercise books, and participate in career mentoring sessions.',
        ],
        bullets: [
          'Please honor the school’s strict ban on external snacks and outside drinks to keep every boarding learner safe.',
          'Confirm exact visiting gate hours with the Principal’s WhatsApp desk (+256 745 527 821) ahead of the date.',
        ],
      },
    ],
    cta: { label: 'View Nsaggu Directions', href: '/about/location' },
  },

  'families/portal': {
    eyebrow: 'Digital Parent Portal (Planned)',
    lead: 'Future parent portal slot for fee balances, termly report cards, and attendance—currently under separate SIS development.',
    blocks: [
      {
        heading: 'Planned Jiddah School Information System (SIS) Integration',
        body: [
          'Once the school’s domain and internal School Information System go live, this portal entry will connect parents securely to learner performance and fee statements. For now, all inquiries are assisted immediately on Principal WhatsApp (+256 745 527 821).',
        ],
        sampleTag: { id: 'OQ-13', variant: 'tbc', text: 'SIS Portal URL & login — to be confirmed post-launch' },
      },
    ],
    cta: { label: 'Contact Principal on WhatsApp', href: '/contact' },
  },

  contact: {
    eyebrow: 'Reach Nsaggu Campus',
    lead: 'Direct Principal WhatsApp (+256 745 527 821), campus visit booking, and Nsaggu Nakawuka Road directions.',
    widget: 'contact',
    blocks: [],
  },

  search: {
    eyebrow: 'Site Search',
    lead: 'Find any Jiddah Islamic Schools programme, fee table, daily schedule, circular date, or admissions page instantly.',
    widget: 'search',
    blocks: [],
  },
};
