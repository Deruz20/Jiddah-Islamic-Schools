import type { OpenQuestionId } from '../lib/tbc';

export interface PreviewChecklistItem {
  id: OpenQuestionId;
  item: string;
  whatToProvide: string;
  owner: string;
  pages: { label: string; href: string }[];
}

export const PREVIEW_CHECKLIST: PreviewChecklistItem[] = [
  {
    id: 'OQ-01',
    item: 'Secondary Office & Bursar Phone Numbers',
    whatToProvide:
      'Confirm whether +256 705 399 893 (from Dec 2026 circulars) and/or a dedicated Bursar line should appear alongside the Principal’s verified WhatsApp (+256 745 527 821), and confirm older brochure numbers are retired.',
    owner: 'Headteacher & School Bursar',
    pages: [
      { label: 'Site Footer (All Pages)', href: '/' },
      { label: 'Contact & Directions', href: '/contact' },
      { label: 'Admissions', href: '/admissions' },
    ],
  },
  {
    id: 'OQ-02',
    item: 'Official Domain & Formal Domain Emails',
    whatToProvide:
      'Approve and purchase the official domain name (e.g., jiddahislamicschools.ac.ug or .com) and provision formal mailboxes (info@..., admissions@..., bursar@...) to replace Gmail on public pages.',
    owner: 'School Directors & Web Admin',
    pages: [
      { label: 'Site Footer (All Pages)', href: '/' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Apply Online', href: '/admissions/apply' },
    ],
  },
  {
    id: 'OQ-03',
    item: 'Exact Nsaggu School Gate GPS Pin',
    whatToProvide:
      'Stand at the main school gate on Nsaggu–Nakawuka Road and send the Google Maps "Share Location" pin link plus any updated road landmark notes.',
    owner: 'Headteacher / Campus Admin',
    pages: [
      { label: 'Location & Directions', href: '/about/location' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Book a Visit', href: '/admissions/visit' },
    ],
  },
  {
    id: 'OQ-04',
    item: '2027 Approved Fee Sign-Off & Tahfeedh Circular Wording',
    whatToProvide:
      'Confirm final 2027 Term 1 fee figures across Day, Boarding, and Full-Time Tahfeedh (including New Comer UGX 1,476,600), confirm Tahfeedh starts in 2027 (not 2026), and confirm correcting "admitted with all the above" to "without all the above".',
    owner: 'School Bursar & Headteacher',
    pages: [
      { label: '2027 Fee Structure', href: '/admissions/fees' },
      { label: 'Tahfeedh Fees', href: '/tahfeedh/admissions-and-fees' },
      { label: 'Homepage', href: '/' },
    ],
  },
  {
    id: 'OQ-05',
    item: '2027 Brochure Fee Tier Confirmation (Nursery / P.1–P.4 / P.5–P.7)',
    whatToProvide:
      'Confirm the brochure fee tier mapping for 2027: Nursery (UGX 250,000 Day / 550,000 Boarding), P.1–P.4 (UGX 300,000 Day / 650,000 Boarding), and P.5–P.7 (UGX 350,000 Day / 750,000 Boarding). Anything beyond this brochure grouping (such as exact P.5 Day vs Boarding alongside the P.6–P.7 boarding rule) remains to confirm.',
    owner: 'School Bursar',
    pages: [
      { label: '2027 Fee Structure & Tool', href: '/admissions/fees' },
      { label: 'Requirements & Buy-Out', href: '/admissions/requirements' },
    ],
  },
  {
    id: 'OQ-06',
    item: 'Official SchoolPay Code & Bank Deposit Details',
    whatToProvide:
      'Provide the official SchoolPay school code (for MTN MoMo *165*80# / Airtel Money) and approved bank account name, bank branch, and payment instructions—or confirm if fees are paid only via Bursar slip.',
    owner: 'School Bursar',
    pages: [
      { label: '2027 Fee Structure', href: '/admissions/fees' },
      { label: 'Current Families Hub', href: '/families' },
    ],
  },
  {
    id: 'OQ-07',
    item: 'Terms 2 & 3 (2027) Calendar Dates',
    whatToProvide:
      'Supply official MoES-aligned opening, visitation, Eid al-Adha, and closing dates for Term 2 and Term 3 of 2027 once finalized.',
    owner: 'Headteacher / Director of Studies',
    pages: [
      { label: '2027 Term Calendar', href: '/calendar' },
      { label: 'Homepage Calendar', href: '/' },
    ],
  },
  {
    id: 'OQ-08',
    item: 'Founding Year, School History & Headteacher Welcome Letter',
    whatToProvide:
      'Confirm the school’s exact founding year ("Est. [year]"), founder(s), a short 2–3 paragraph approved school history, and supply the Headteacher’s official welcome letter (currently a generic unattributed sample block).',
    owner: 'Headteacher & Founders / Directors',
    pages: [
      { label: 'Homepage', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Mission & Ethos', href: '/about/mission-and-ethos' },
    ],
  },
  {
    id: 'OQ-09',
    item: 'Verified UNEB PLE, P.6 IPLE & Class Size Metrics',
    whatToProvide:
      'Send auditable UNEB PLE pass rates / Division 1 counts (last 2–3 sittings), P.6 IPLE results, number of Tahfeedh graduates/memorizers, and actual average class size or pupil-teacher ratio.',
    owner: 'Director of Studies & Headteacher',
    pages: [
      { label: 'Homepage Benchmarks', href: '/' },
      { label: 'Academic Results', href: '/academics/results' },
      { label: 'Academics Overview', href: '/academics' },
    ],
  },
  {
    id: 'OQ-10',
    item: 'Leadership Directory, Bios, Portraits & Parent Quotes',
    whatToProvide:
      'Confirm names, titles, brief bios, and approved headshots for Deputy Headteacher (Academics), Director of Theology / Tahfeedh, School Bursar, and Senior Matron—plus 2–3 genuine parent/guardian quotes with consent.',
    owner: 'Headteacher & Administration',
    pages: [
      { label: 'Leadership & Administration', href: '/about/leadership' },
      { label: 'Homepage Community Voices', href: '/' },
    ],
  },
  {
    id: 'OQ-11',
    item: 'Tahfeedh Examining Body & Uniform Details',
    whatToProvide:
      'Confirm which examining board certifies IPLE and Tahfeedh graduates (e.g., UMSC / Link of Islamic Schools / UQSA / internal) and verify uniform breakdown across Nursery, Primary, and Tahfeedh.',
    owner: 'Director of Theology / Tahfeedh',
    pages: [
      { label: 'Theology & P.6 IPLE', href: '/academics/theology-and-iple' },
      { label: 'Tahfeedh Programme', href: '/tahfeedh' },
      { label: 'Uniform Guide', href: '/families/uniforms' },
    ],
  },
  {
    id: 'OQ-13',
    item: 'Permanent Inquiry Email Relay / SIS Endpoint',
    whatToProvide:
      'WhatsApp (+256 745 527 821) handles preview inquiries immediately. Confirm the formal domain inbox (admissions@...) or future Jiddah SIS webhook for automated digital storage at launch.',
    owner: 'School Admin & Systems Engineer',
    pages: [
      { label: 'Apply Online', href: '/admissions/apply' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Parent Portal', href: '/families/portal' },
    ],
  },
  {
    id: 'OQ-14',
    item: 'Guardian Photo Consent & Additional Campus Photography',
    whatToProvide:
      'Confirm signed guardian consent before publishing closer learning/graduation photos, and share wide architectural photos of the Masjid, classrooms, library/science space, and approved staff portraits.',
    owner: 'Headteacher & School Media Lead',
    pages: [
      { label: 'Homepage', href: '/' },
      { label: 'Campus & Facilities', href: '/about/facilities' },
      { label: 'CAPE & Sports', href: '/campus-life/cape-and-sports' },
    ],
  },
];
