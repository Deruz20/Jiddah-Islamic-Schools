/**
 * Verified institutional facts for Jiddah Islamic Schools.
 * Source: DAILY SCHOOL PROGRAMME.pdf, PROPOSED TAHFEEDH CIRCULAR 2027.pdf,
 * document(2).pdf, JIDDA ISLAMIC.pdf, brochure/DSC_0152.JPG, and user confirmations.
 *
 * RULE: Zero derived/invented stats, zero invented quotes, zero competitor price claims.
 * Every unverified field explicitly maps to an OpenQuestionId in src/lib/tbc.ts.
 */

export const SCHOOL = {
  name: 'Jiddah Islamic Schools',
  formalName: 'Jiddah Islamic Nursery and Primary School',
  arabicName: 'مدرسة جدة الإسلامية للروضة الإبتدائية بنساغو - كامبالا',
  motto: 'Strive For Life And Here After',
  // Verbatim from official school brochure (brochure/DSC_0292.JPG; minor print typos cleaned)
  vision:
    'To be one of the leading primary schools in the region combining academic, skills and extra-curricular activities.',
  mission:
    'To ensure that every child’s needs are met by keeping children’s interest, safety and happiness central to everything we do.',
  coreValues: [
    { title: 'God Fearing', note: 'Grounding every daily action in Taqwa, Salah, and Islamic Adab.' },
    { title: 'Quality Education', note: 'Competent, experienced teachers delivering strong NCDC & Theology foundations.' },
    { title: 'Academic Excellence', note: 'Disciplined preparation for both P.6 IPLE and P.7 UNEB PLE.' },
    { title: 'Transparency', note: 'Clear circulars, structured fee schedules, and open communication with parents.' },
    { title: 'Self-Reliance', note: 'Building personal discipline, practical CAPE life skills, and leadership.' },
  ],
  locationShort: 'Nsaggu, Nakawuka Road, Wakiso District',
  postalAddress: 'P.O. Box 34008, Kampala (U)',
  headteacher: {
    name: 'Luqman Swaleh Ngobi',
    title: 'Headteacher / Principal',
  },
  // Confirmed monitored Principal WhatsApp number (user confirmation Dec 11, 2026)
  whatsapp: {
    display: '+256 745 527 821',
    e164: '256745527821',
    href: 'https://wa.me/256745527821',
    telHref: 'tel:+256745527821',
  },
  officeHours: 'Mon – Fri, 8:00 AM – 5:00 PM (Interviews)',
  term1_2027: [
    { date: '11 Jan 2027', label: 'Admissions Interviews Begin', detail: '8:00 AM – 5:00 PM at Nsaggu Campus' },
    { date: '30 – 31 Jan 2027', label: 'Boarding Scholars Report', detail: 'Term 1 check-in with requirements or buy-out' },
    { date: '1 Feb 2027', label: 'Day Scholars Report', detail: 'First official class day of Term 1 2027' },
    { date: '8 Feb 2027', label: 'Ramadhan Expected', detail: 'Observed across campus; Sunnah care programme' },
    { date: '10 Mar 2027', label: 'Eid Celebration Expected', detail: 'Subject to official moon sighting' },
    { date: '27 Mar 2027', label: 'Visitation & Careers Day', detail: 'Parent visitation & learner career mentorship' },
    { date: '30 Apr 2027', label: 'End of Term 1 2027', detail: 'Term closing & holiday circular issue' },
  ],
  // Strict brochure tier mapping ONLY (brochure/DSC_0152.JPG) + Tahfeedh circular; anything beyond is marked "to confirm"
  feesDraft2027: [
    {
      section: 'Nursery',
      day: 'UGX 250,000',
      boarding: 'UGX 550,000',
      note: 'Brochure tier mapping; nursery class items handled at school (sub-class variations to confirm).',
      tbcId: 'OQ-05' as const,
    },
    {
      section: 'P.1 – P.4',
      day: 'UGX 300,000',
      boarding: 'UGX 650,000',
      note: 'Brochure tier mapping; NCDC Thematic (P.1–P.3) & P.4 transition + Theology.',
      tbcId: 'OQ-05' as const,
    },
    {
      section: 'P.5 – P.7',
      day: 'UGX 350,000',
      boarding: 'UGX 750,000',
      note: 'Brochure tier mapping; 2027 circular notes P.6 & P.7 are boarding — exact 2027 P.5–P.7 Day/Boarding policy to confirm.',
      tbcId: 'OQ-05' as const,
    },
    {
      section: 'Full-Time Boarding Tahfeedh',
      day: 'Boarding Only',
      boarding: 'UGX 750,000',
      note: 'Tahfeedh circular (girls <18, boys <15); itemized New Comer package UGX 1,476,600 — to confirm for 2027.',
      tbcId: 'OQ-04' as const,
    },
  ],
  feesAncillary2027: [
    { item: 'Admissions Interview', amount: 'UGX 20,000', frequency: 'One-off (new applicants)' },
    { item: 'Admission Form', amount: 'UGX 30,000', frequency: 'One-off (on entry)' },
    { item: 'School Uniform (Day / Boarding)', amount: 'UGX 190,000 / 240,000', frequency: 'Entry / as needed' },
    { item: 'P.6 IPLE Registration & Question Banks', amount: 'UGX 100,000 + 25,000', frequency: 'P.6 Candidates' },
    { item: 'P.7 UNEB PLE Registration & Mock', amount: 'UGX 150,000', frequency: 'P.7 Candidates' },
    { item: 'Ramadhan Contribution', amount: 'UGX 50,000', frequency: 'Term 1 (Ramadhan)' },
    { item: 'Alternative Requirements Cash Buy-Out', amount: 'UGX 210,000 – 568,000', frequency: 'Optional per level' },
  ],
  tahfeedhTexts: [
    'Kitaabu Tawheed',
    "Al-Arba'uuna Al-Nawawiyyah",
    'Umdatul Ahkaam',
    'Buluughul Maraam',
    'Mutuuni Al-Ilmiyyah',
    'Usuul Thalaatha',
  ],
  capeActivities: ['Swimming', 'Football', 'Netball', 'Fire Safety', 'Running'],
} as const;
