export type OpenQuestionId =
  | 'OQ-01'
  | 'OQ-02'
  | 'OQ-03'
  | 'OQ-04'
  | 'OQ-05'
  | 'OQ-06'
  | 'OQ-07'
  | 'OQ-08'
  | 'OQ-09'
  | 'OQ-10'
  | 'OQ-11'
  | 'OQ-13'
  | 'OQ-14';

export interface TbcDefinition {
  id: OpenQuestionId;
  shortLabel: string;
  blocker: string;
}

export const TBC_REGISTRY: Record<OpenQuestionId, TbcDefinition> = {
  'OQ-01': {
    id: 'OQ-01',
    shortLabel: 'Secondary Office / Bursar Phone TBC',
    blocker: 'Confirm whether secondary circular phone (+256 705 399 893) should appear beside Principal WhatsApp (+256 745 527 821).',
  },
  'OQ-02': {
    id: 'OQ-02',
    shortLabel: 'Official Domain & Formal Email TBC',
    blocker: 'Purchase production domain and activate formal info@ / admissions@ domain email addresses.',
  },
  'OQ-03': {
    id: 'OQ-03',
    shortLabel: 'Verified School Gate GPS Coordinates TBC',
    blocker: 'Provide exact Google Maps pin for Nsaggu, Nakawuka Road campus gate.',
  },
  'OQ-04': {
    id: 'OQ-04',
    shortLabel: '2027 Approved Fee Sign-Off & Tahfeedh Year Fix TBC',
    blocker: 'Bursar/Headteacher final approval of 2027 fees & correction of Tahfeedh circular 2026/2027 wording.',
  },
  'OQ-05': {
    id: 'OQ-05',
    shortLabel: '2027 Tuition Class-Tier Confirmation TBC',
    blocker: 'Confirm exact 2027 mapping of Day (250k/300k/350k) & Boarding (550k/650k/750k) tiers per class.',
  },
  'OQ-06': {
    id: 'OQ-06',
    shortLabel: 'SchoolPay Code / Bank Details TBC',
    blocker: 'Provide official SchoolPay school code or bank fee-deposit details for public website.',
  },
  'OQ-07': {
    id: 'OQ-07',
    shortLabel: 'Terms 2 & 3 2027 Calendar Dates TBC',
    blocker: 'Supply approved Terms 2 & 3 2027 reporting, visitation, and closing dates.',
  },
  'OQ-08': {
    id: 'OQ-08',
    shortLabel: 'Founding Year & Official School History TBC',
    blocker: 'Provide verified founding year, founder(s), and approved 2–3 paragraph school history.',
  },
  'OQ-09': {
    id: 'OQ-09',
    shortLabel: 'Verified UNEB PLE / IPLE Metrics TBC',
    blocker: 'Supply auditable UNEB PLE pass rates, IPLE results, Hifdh numbers, and pupil-teacher ratio.',
  },
  'OQ-10': {
    id: 'OQ-10',
    shortLabel: 'Leadership Bios & Approved Portraits TBC',
    blocker: 'Confirm staff names, roles, bios, and approved portraits beyond Headteacher Luqman Swaleh Ngobi.',
  },
  'OQ-11': {
    id: 'OQ-11',
    shortLabel: 'Tahfeedh Examining Board & Uniform Photos TBC',
    blocker: 'Confirm Tahfeedh examining body and verified uniform captions.',
  },
  'OQ-13': {
    id: 'OQ-13',
    shortLabel: 'Permanent Domain-Email / SIS Webhook TBC',
    blocker: 'WhatsApp (+256 745 527 821) active for interim inquiries; confirm formal email/SIS webhook post-domain.',
  },
  'OQ-14': {
    id: 'OQ-14',
    shortLabel: 'Guardian Photo Consent & Campus Media Selection TBC',
    blocker: 'Confirm parental consent for selected campus/student photography before Stage B media processing.',
  },
};
