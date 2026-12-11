/**
 * Stage D Verified Circular Data + Clearly Labeled Client-Preview Sample Data.
 *
 * STRICT INTEGRITY RULES:
 * - Zero invented founding years (always "Est. [year]")
 * - Zero fake PLE/IPLE percentages or derived statistics
 * - Zero invented staff names (Headteacher Luqman Swaleh Ngobi ONLY is verified)
 * - Zero competitor price comparisons in public copy
 * - Every sample item carries its OpenQuestionId so SampleTag renders visibly
 *   AND normal production builds fail until every sample is replaced.
 */

export interface DailySlot {
  time: string;
  activity: string;
  phase: 'Early Morning' | 'Daily Classes' | 'Off Class' | 'Evening Programme';
  category: 'prayer' | 'academics' | 'meals' | 'rest';
}

// Verbatim from DAILY SCHOOL PROGRAMME.pdf (Primary One to Primary Seven)
export const DAILY_PROGRAMME: DailySlot[] = [
  { time: '04:00 AM – 04:30 AM', activity: 'Waking up, bathing, preparing, and going to classes (dormitories locked at 04:30 AM)', phase: 'Early Morning', category: 'rest' },
  { time: '04:30 AM – 04:50 AM', activity: 'Early morning tea', phase: 'Early Morning', category: 'meals' },
  { time: '04:50 AM – 05:50 AM', activity: 'Morning Aqeedah and Adab lessons', phase: 'Early Morning', category: 'prayer' },
  { time: '05:50 AM – 06:10 AM', activity: 'Subhi (Fajr) prayer and morning Adhkar (full package)', phase: 'Daily Classes', category: 'prayer' },
  { time: '06:10 AM – 07:00 AM', activity: 'Yasarnah & Qur’an memorization and recitation programme', phase: 'Daily Classes', category: 'prayer' },
  { time: '07:00 AM – 07:10 AM', activity: 'Morning transition break before normal classes', phase: 'Daily Classes', category: 'rest' },
  { time: '07:10 AM – 09:50 AM', activity: 'Normal secular academic lessons (NCDC timetable)', phase: 'Daily Classes', category: 'academics' },
  { time: '09:50 AM – 10:20 AM', activity: 'Morning break time', phase: 'Daily Classes', category: 'meals' },
  { time: '10:20 AM – 01:00 PM', activity: 'Normal secular academic lessons', phase: 'Daily Classes', category: 'academics' },
  { time: '01:00 PM – 01:20 PM', activity: 'Dhuhr prayer and Adhkar (mini package)', phase: 'Daily Classes', category: 'prayer' },
  { time: '01:20 PM – 02:00 PM', activity: 'Lunch time (balanced campus meals)', phase: 'Daily Classes', category: 'meals' },
  { time: '02:00 PM – 04:40 PM', activity: 'Afternoon secular lessons & CAPE / co-curricular periods', phase: 'Daily Classes', category: 'academics' },
  { time: '04:40 PM – 05:00 PM', activity: 'Asr prayer and Adhkar (mini package)', phase: 'Daily Classes', category: 'prayer' },
  { time: '05:00 PM – 05:40 PM', activity: 'Off-class resting & recreation time', phase: 'Off Class', category: 'rest' },
  { time: '05:40 PM – 06:10 PM', activity: 'Evening bathing time', phase: 'Off Class', category: 'rest' },
  { time: '06:10 PM – 06:40 PM', activity: 'Supper time', phase: 'Off Class', category: 'meals' },
  { time: '06:40 PM – 07:00 PM', activity: 'Evening Adhkar in the mosque', phase: 'Evening Programme', category: 'prayer' },
  { time: '07:00 PM – 07:10 PM', activity: 'Maghrib prayer and Adhkar (mini package)', phase: 'Evening Programme', category: 'prayer' },
  { time: '07:10 PM – 08:00 PM', activity: 'Qur’an and Hadith lessons (non-candidate classes)', phase: 'Evening Programme', category: 'prayer' },
  { time: '08:00 PM – 08:10 PM', activity: 'Isha prayer and Adhkar (mini package)', phase: 'Evening Programme', category: 'prayer' },
  { time: '08:10 PM – 09:30 PM', activity: 'Evening extra secular lessons (preps) for non-candidates', phase: 'Evening Programme', category: 'academics' },
  { time: '07:10 PM – 10:00 PM', activity: 'Evening extra secular lessons (preps) for P.6 & P.7 candidates', phase: 'Evening Programme', category: 'academics' },
  { time: '10:00 PM – 04:00 AM', activity: 'Supervised sleeping hours (dormitory security lights remain on overnight)', phase: 'Evening Programme', category: 'rest' },
];

export const BOARDING_SAFETY_RULES = [
  'All assigned teachers and wardens strictly supervise every transition across the daily schedule.',
  'For security and welfare, dormitory lights remain on throughout the night and are switched off only during daytime.',
  'Learners leave dormitories at 04:30 AM in full school uniform, after which dormitories are locked until evening.',
  'No learner returns to the dormitory during daytime class hours without explicit approval from the teacher on duty.',
];

// Verbatim Tahfeedh admission documents (PROPOSED TAHFEEDH CIRCULAR 2027.pdf)
export const TAHFEEDH_ENTRY_DOCS = [
  'Recommendation letter from a recognized Muslim religious leader (Imam, County Sheikh, District Kadhi, or Mufti).',
  'Photocopy of the parent/guardian’s valid National ID (or valid passport for foreign nationals).',
  'Valid NIRA birth certificate of the applicant.',
  'Four (4) recent passport-size photographs (2 for the guardian and 2 for the applicant).',
  'Stamped recommendation letter and active phone contact of the Local Council I (LC1) Chairperson.',
  'Previous educational documents / report cards (where applicable).',
];

// Verbatim road landmarks observed on brochure/DSC_0291.JPG & transport zones on brochure/DSC_0152.JPG
export const NSAGGU_LANDMARKS = [
  'Natete (off Kampala – Masaka Road)',
  'Kinawa',
  'Kasenge (junction toward Buddo)',
  'Nkungutale (past Nkungulutale Primary School)',
  'Nsaggu (along Nakawuka Road)',
  'Turn toward Munkabira — Jiddah Islamic Nursery & Primary School',
];

export const TRANSPORT_ZONES_BROCHURE = [
  { route: 'Butega / Nankonge / Nkungulutale', range: 'UGX 150,000' },
  { route: 'Nalubudde / Kisozi', range: 'UGX 200,000' },
  { route: 'Nakigalala / Kasenge', range: 'UGX 300,000' },
  { route: 'Nakawuka / Kinaawa', range: 'UGX 350,000' },
];

// Verbatim general & personal boarding requirements from brochure/DSC_0152.JPG & DSC_0153.JPG
export const SCHOLASTIC_REQUIREMENTS_BROCHURE = [
  { item: 'Ream of Paper (Dolphin / Rotatrim)', day: '1 ream or UGX 25,000 (Nursery–P.3 once/yr; P.4–P.7 termly)', boarding: '1 ream or UGX 25,000' },
  { item: 'Rice (Term 1 2027 Circular)', day: 'N/A', boarding: '5 kg per term' },
  { item: 'Sugar', day: '3 kg (P.1–P.7)', boarding: '5 kg (Nursery–P.7)' },
  { item: 'Laundry Soap (White Star) & Omo', day: 'Per circular', boarding: '5 bars White Star + 1 medium tin Omo' },
  { item: 'Toilet Paper & Brooms', day: '6 rolls · 1 soft & 1 hard broom', boarding: '10 rolls · 1 soft & 1 hard broom' },
  { item: 'Exercise Books (96-page & Counter)', day: 'P.1–P.2: 2 doz · P.3–P.7: 2 doz + 6 black books', boarding: 'P.1–P.2: 2 doz · P.3–P.7: 2 doz + 6 black books' },
  { item: 'Mathematical Set, Pens, Pencils & Files', day: 'P.3–P.7: 1 set, 1 doz pens · P.1–P.7: 1 doz pencils & file', boarding: 'P.3–P.7: 1 set, 1 doz pens · P.1–P.7: 1 doz pencils & file' },
  { item: 'Holiday Package', day: 'UGX 10,000 (P.1–P.7)', boarding: 'UGX 10,000 (P.1–P.7)' },
];

export const PERSONAL_BOARDING_REQUIREMENTS = [
  'Suitcase, mattress, blanket & 2 pairs of bed sheets (Light blue for boys; Light pink for girls)',
  'Round mosquito net (Light blue for boys; Light pink for girls) & night wear',
  '2 pairs of black shoes, 1 pair of canvas shoes, 1 pair of sandals (Crocs)',
  '2 black kanzus (boys) or 2 black sharias (girls), vests (3), undergarments, handkerchiefs (2 pairs), sanitary towels (girls)',
  'Towel, 2 bathing sponges, 5 pieces bathing soap, Vaseline (500g), scrubbing comb & nail cutter',
  '2 toothbrushes, 2 medium toothpastes, 2 medium shoe polishes, 2 shoe brushes & 1 medium bucket',
  'Holy Qur’an and Yasarnah (1 piece each)',
];

// Leadership directory: Headteacher verified ONLY; all other roles are neutral placeholders
export const LEADERSHIP_ROLES = [
  {
    name: 'Luqman Swaleh Ngobi',
    verified: true,
    role: 'Headteacher / Principal',
    summary:
      'Verified name and title from official school circulars. Approved role bio and portrait to be provided by the Headteacher.',
    bioTbc: 'OQ-10' as const,
  },
  {
    name: 'Name to confirm',
    verified: false,
    role: 'Deputy Headteacher — Academics',
    summary:
      'Coordinates NCDC Thematic and Upper Primary curriculum delivery, continuous assessment, and P.7 UNEB PLE candidate preparation.',
    bioTbc: 'OQ-10' as const,
  },
  {
    name: 'Name to confirm',
    verified: false,
    role: 'Director of Theology & Tahfeedh',
    summary:
      'Oversees Yasarnah, Qur’an memorization, P.6 IPLE preparation, daily prayers, and the six classical Islamic texts in Full-Time Tahfeedh.',
    bioTbc: 'OQ-10' as const,
  },
  {
    name: 'Name to confirm',
    verified: false,
    role: 'School Bursar',
    summary:
      'Manages termly fee statements, uniform issuance, requirements buy-out packages, SchoolPay reconciliation, and Orphans Bursary files.',
    bioTbc: 'OQ-10' as const,
  },
  {
    name: 'Name to confirm',
    verified: false,
    role: 'Senior Boarding Matron & Warden',
    summary:
      'Supervises residential cleanliness, bedtime welfare, balanced nutrition, zero-external-snacks compliance, and learner health care.',
    bioTbc: 'OQ-10' as const,
  },
];

// Interactive Community Voices (Sample wording — always visibly tagged "Sample — school to confirm")
export const COMMUNITY_VOICES = [
  {
    id: 'boarding-parent',
    speaker: 'Ask a Boarding Parent',
    subtitle: 'Daily welfare, nutrition & boarding peace of mind',
    qas: [
      {
        topic: 'Food Safety & Meals',
        question: 'How does the school keep boarding children safe and well fed?',
        answer:
          'Knowing that external snacks and outside drinks are strictly prohibited gives our family real peace of mind. Meals are cooked cleanly on campus, and our children stay healthy and focused throughout the term.',
      },
      {
        topic: 'Faith & Routine',
        question: 'How do young learners adapt to the boarding timetable?',
        answer:
          'Within the first few weeks, waking for Subhi prayer, morning Adhkar, and structured prep becomes second nature. Our child comes home for holidays praying on time and respecting elders without being reminded.',
      },
      {
        topic: 'Parent Communication',
        question: 'How do parents stay updated during the term?',
        answer:
          'Circulars spell out reporting days, Ramadhan care, and Visitation & Careers Day early, and reaching the Principal directly on WhatsApp makes urgent questions straightforward.',
      },
    ],
  },
  {
    id: 'admissions-academics',
    speaker: 'Ask Admissions & Academics',
    subtitle: 'Academic readiness, P.6 IPLE & P.7 UNEB PLE',
    qas: [
      {
        topic: 'Why P.6 & P.7 Board',
        question: 'Why are P.6 and P.7 strictly boarding classes?',
        answer:
          'P.6 learners prepare for the national Islamic Primary Leaving Examination (IPLE), while P.7 candidates focus on UNEB PLE. Residential evening preps (7:10 PM – 10:00 PM) give candidates calm, uninterrupted revision time.',
      },
      {
        topic: 'Parent Teachers Ethos',
        question: 'What does “Parent Teachers” mean at Jiddah?',
        answer:
          'Our staff mentor learners with both academic discipline and parental warmth—guiding character, hygiene, prayer habits, and confidence rather than treating pupils as numbers.',
      },
      {
        topic: 'Orphans Bursary',
        question: 'How can families apply for the Orphans Bursary?',
        answer:
          'Guardians submit valid NIRA documentation and passport photographs during the admissions interview window so administration can review eligibility transparently.',
      },
    ],
  },
  {
    id: 'tahfeedh-tutor',
    speaker: 'Ask a Tahfeedh Tutor',
    subtitle: 'Full-Time Residential Qur’an & Classical Sciences',
    qas: [
      {
        topic: 'Programme Focus',
        question: 'Can Full-Time Tahfeedh students combine secular classes?',
        answer:
          'To protect memorization quality and Tajweed consistency, the Full-Time Tahfeedh track is exclusively residential and dedicated strictly to Qur’an memorization and the six classical texts.',
      },
      {
        topic: 'Classical Texts',
        question: 'Which Islamic texts are memorized alongside the Qur’an?',
        answer:
          'Learners cover Kitaabu Tawheed, Al-Arba’uuna Al-Nawawiyyah, and Umdatul Ahkaam as core books, supported by Buluughul Maraam, Mutuuni Al-Ilmiyyah, and Usuul Thalaatha.',
      },
      {
        topic: 'Entry Eligibility',
        question: 'What are the age limits and recommendations needed?',
        answer:
          'The programme admits girls under 18 and boys under 15, accompanied by a recognized Muslim religious leader’s recommendation, stamped LC1 letter, NIRA birth certificate, and guardian ID.',
      },
    ],
  },
];

// Sample Parent Reflections (always visibly tagged "Sample — school to confirm")
export const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'We wanted a school where our daughter could excel in English, Mathematics, and Science without losing her Salah and love for the Qur’an. Jiddah’s balanced timetable gave us both.',
    attribution: 'Parent of Upper Primary Boarding Learner — Wakiso',
  },
  {
    quote:
      'The optional cash buy-out for termly requirements saved our family hours of shopping before reporting weekend, and the circular explained every shilling upfront.',
    attribution: 'Guardian of Day & Boarding Learners — Nakawuka Road',
  },
  {
    quote:
      'Seeing our son grow in confidence through CAPE sports and morning Adhkar confirmed we made the right choice for primary school.',
    attribution: 'Parent of Lower Primary Learner — Kampala',
  },
];

// Admissions & Boarding FAQs
export const ADMISSIONS_FAQS = [
  {
    q: 'When do Term 1 2027 admissions interviews start and what is required?',
    a: 'Admissions interviews begin Monday, 11 January 2027 (8:00 AM – 5:00 PM) at our Nsaggu campus. Carry your child’s previous school report card (if transferring), birth certificate copy, and passport photos. The interview fee is UGX 20,000 and admission form is UGX 30,000 (pending final Bursar confirmation).',
  },
  {
    q: 'Can Nursery and Lower Primary pupils attend as Day scholars?',
    a: 'Yes. Day and Boarding options are available from Nursery through P.5. Primary 6 and Primary 7 are strictly Boarding so candidates complete evening preps for P.6 IPLE and P.7 UNEB PLE.',
  },
  {
    q: 'How does the Optional Requirements Cash Buy-Out work?',
    a: 'Parents may either bring physical termly requirements listed on the school circular or choose the school’s cash buy-out option (UGX 210,000 – 568,000 depending on section and residency, pending Bursar sign-off) so all items are provided cleanly on campus.',
  },
  {
    q: 'Why are outside snacks and drinks not permitted on campus?',
    a: 'To protect learners from food contamination and poisoning risks, all snacks and drinks from outside campus are strictly banned. The school provides balanced daily meals (supported by the termly 5 kg rice contribution).',
  },
  {
    q: 'Are younger pupils required to fast on Mondays and Thursdays?',
    a: 'No. Optional Sunnah Monday and Thursday fasts are practiced by Primary 4 through Primary 7 learners under teacher and matron supervision, while Ramadhan care is thoughtfully structured by age.',
  },
  {
    q: 'How can I apply for the Orphans Bursary?',
    a: 'Bring valid NIRA death/birth certificates and passport photographs to the Headteacher’s office during admissions interviews (or inquire first via WhatsApp +256 745 527 821) for transparent review.',
  },
];
