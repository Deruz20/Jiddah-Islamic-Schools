export interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AssistantReply {
  text: string;
  source: 'live' | 'grounded';
  confidence?: string;
  links?: AssistantLink[];
  followUps?: string[];
}

const DEFAULT_API_BASE = 'https://arch-ai-pied-psi.vercel.app';
const SESSION_KEY = 'jiddah_agent_conv_id';
const SCHOOL_WA_NUMBER = '256745527821';

/** Strip C0/C1 control characters and cap length before API or WhatsApp handoff. */
export function sanitizeChatText(raw: string, maxLen = 400): string {
  return raw
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function getSchoolWhatsAppHref(pathname: string, note?: string): string {
  const cleanNote = note
    ? sanitizeChatText(note, 400)
    : `Assalamu Alaikum Jiddah Admissions Office — inquiry from ${pathname || '/'}`;
  return `https://wa.me/${SCHOOL_WA_NUMBER}?text=${encodeURIComponent(cleanNote)}`;
}

export function getArchAgentApiBase(): string {
  const metaEnv = (import.meta.env || {}) as Record<string, string | undefined>;
  const configured = (metaEnv.PUBLIC_ARCH_AGENT_API_URL || metaEnv.VITE_ARCH_AGENT_API_URL || '').trim();
  return (configured || DEFAULT_API_BASE).replace(/\/+$/, '');
}

function getPublishableKey(): string {
  const metaEnv = (import.meta.env || {}) as Record<string, string | undefined>;
  return (
    metaEnv.PUBLIC_ARCH_AGENT_PUBLISHABLE_KEY ||
    metaEnv.VITE_ARCH_AGENT_PUBLISHABLE_KEY ||
    metaEnv.VITE_ARCH_AGENT_KEY ||
    ''
  ).trim();
}

/**
 * Only creates & persists a tab-only sessionStorage conversation ID when a
 * visitor actively sends a chat message (0 cookies & 0 storage on passive load).
 */
function getOrCreateSessionConvId(): string | null {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;

    let idSuffix = '';
    if (typeof window.crypto?.randomUUID === 'function') {
      idSuffix = window.crypto.randomUUID();
    } else if (typeof window.crypto?.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      idSuffix = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    }
    if (!idSuffix) return null;

    const created = `web_${idSuffix}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return null;
  }
}

export function buildJiddahGroundedReply(rawQuery: string, pathname: string): AssistantReply {
  const q = sanitizeChatText(rawQuery, 400).toLowerCase();

  if (
    q.includes('fee') ||
    q.includes('tuition') ||
    q.includes('momo') ||
    q.includes('airtel') ||
    q.includes('schoolpay') ||
    q.includes('pay') ||
    q.includes('bank') ||
    q.includes('buy-out') ||
    q.includes('buyout') ||
    q.includes('cost')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · 2027 Circular',
      text:
        'Termly tuition ranges from UGX 250,000 Day / 550,000 Boarding in Nursery (ECD), UGX 300,000 Day / 650,000 Boarding in Lower Primary (P.1–P.4), and UGX 350,000 Day / 750,000 Boarding in Upper Primary (P.5–P.7), while Full-Time Residential Tahfeedh is UGX 750,000/term (New Comer full kit: UGX 1,476,600). Parents clear at least 50% by reporting day via SchoolPay (MTN *165*80#, Airtel *185*6*2#) or Bursar accounts, and may use the optional Cash Buy-Out (UGX 210,000–568,000) instead of shopping physical requirements.',
      links: [
        { label: '2027 Fees & Estimator', href: '/school-fees' },
        { label: 'Requirements Buy-Out', href: '/requirements-and-buy-out' },
      ],
      followUps: ['How does the 50% reporting rule work?', 'Do you offer Orphans Bursaries?'],
    };
  }

  if (
    q.includes('apply') ||
    q.includes('admit') ||
    q.includes('admission') ||
    q.includes('interview') ||
    q.includes('enrol') ||
    q.includes('transfer') ||
    q.includes('join')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · Admissions Desk',
      text:
        'Admissions open across Nursery (age 3+ Baby, Middle, Top), Primary 1–Primary 7 (Day & Boarding through P.5; Boarding-only for P.6–P.7 candidates), and Full-Time Tahfeedh (Girls under 18, Boys under 15). Term 1 2027 interviews begin 11 January 2027 (Mon–Fri, 8:00 AM–5:00 PM) with an assessment fee of UGX 20,000 and Admission Form fee of UGX 30,000.',
      links: [
        { label: 'Online Admissions Portal', href: '/admissions-portal' },
        { label: 'Admissions FAQ & PDFs', href: '/admissions-faq' },
      ],
      followUps: ['Boarding & day school requirements', 'How are school fees paid (MoMo / Bank)?'],
    };
  }

  if (
    q.includes('term') ||
    q.includes('date') ||
    q.includes('start') ||
    q.includes('report') ||
    q.includes('calendar') ||
    q.includes('visitation') ||
    q.includes('holiday')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · 2027 Term Calendar',
      text:
        'Term 1 2027 intake interviews start 11 January 2027. Boarding scholars report 30–31 January 2027, and Day classes open on 1 February 2027. Visitation Day is scheduled for 27 March 2027 (for cleared Term 1 families). Confirmed Term 2 and Term 3 dates are published by the Principal ahead of each closing.',
      links: [
        { label: '2027 Term Calendar', href: '/calendar' },
        { label: 'Visitation & Careers Day', href: '/visitation-day' },
      ],
      followUps: ['How can we book a campus tour?', 'Boarding & day school requirements'],
    };
  }

  if (
    q.includes('curriculum') ||
    q.includes('tahfeedh') ||
    q.includes('quran') ||
    q.includes('qur’an') ||
    q.includes('mutuun') ||
    q.includes('ple') ||
    q.includes('iple') ||
    q.includes('track') ||
    q.includes('arabic')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · Academic & Faith Tracks',
      text:
        'Jiddah teaches three integrated pathways: (1) Nursery ECD learning, (2) Ugandan national NCDC Primary (P.1–P.7) integrated daily with Yasarnah, Qur’an, Fiqh, Aqeedah, Seerah, and Arabic leading to P.6 UMEA IPLE & P.7 UNEB PLE, and (3) Full-Time Residential Tahfeedh focused on complete 30-Juz Hifdh, Tajweed, and 6 classical Mutuun texts.',
      links: [
        { label: 'Academics & PLE/IPLE', href: '/academics' },
        { label: 'Full-Time Tahfeedh', href: '/tahfeedh' },
      ],
      followUps: ['Does my child need prior Arabic?', 'What is the daily boarding timetable?'],
    };
  }

  if (
    q.includes('board') ||
    q.includes('requirement') ||
    q.includes('pack') ||
    q.includes('uniform') ||
    q.includes('store') ||
    q.includes('schedule') ||
    q.includes('snack') ||
    q.includes('meal')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · Campus & Uniforms',
      text:
        'Boarding scholars follow a supervised 04:00 AM (Subhi prayer & Qur’an Muraja’ah) to 10:00 PM schedule with resident matrons, wardens, Four Houses CAPE sports, and freshly cooked campus halal meals under our Zero-Outside-Snacks safety policy. Explore authentic daily, sweater, sportswear, and weekend kits in our Uniform Store & Virtual Dressing Room.',
      links: [
        { label: 'Uniform Store & Dressing Room', href: '/spirit-shop' },
        { label: 'Daily Programme & Boarding', href: '/daily-programme' },
      ],
      followUps: ['How does Cash Buy-Out work?', 'Transport routes & vans'],
    };
  }

  if (
    q.includes('bursary') ||
    q.includes('orphan') ||
    q.includes('scholar') ||
    q.includes('aid') ||
    q.includes('discount')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · Bursaries & Aid',
      text:
        'Jiddah offers confidential Orphans Bursary support as well as merit/screening-based financial assistance reviewed privately by the Headteacher and Bursar. Guardians bring NIRA Birth Certificate, relevant NIRA Death Certificate(s) where applicable, and prior reports in confidence with zero public disclosure.',
      links: [
        { label: 'Scholarships & Orphans Aid', href: '/orphans-bursary' },
        { label: 'Contact Headteacher Desk', href: '/contact-us' },
      ],
      followUps: ['How do I apply for Nursery / Primary?', 'Book a campus tour'],
    };
  }

  if (
    q.includes('tour') ||
    q.includes('visit') ||
    q.includes('locat') ||
    q.includes('where') ||
    q.includes('map') ||
    q.includes('transport') ||
    q.includes('van') ||
    q.includes('phone') ||
    q.includes('contact')
  ) {
    return {
      source: 'grounded',
      confidence: 'Grounded · Nsaggu Campus',
      text:
        'Our campus sits at Nsaggu along Nakawuka Road, Wakiso District (via Nateete, Kinaawa, Kasenge, and Nkungulutale), with daily school vans across Wakiso and Kampala corridors. Guided family tours run Monday–Sunday, 8:00 AM–5:00 PM. Call +256 705 399 893 / +256 745 527 821 (Principal) or book online.',
      links: [
        { label: 'Visit Nsaggu Campus', href: '/visit-jiddah' },
        { label: 'Location & Road Map', href: '/find-us' },
        { label: 'Transport Zones', href: '/transport-zones' },
      ],
      followUps: ['When does Term 1 2027 start?', 'How are school fees paid (MoMo / Bank)?'],
    };
  }

  return {
    source: 'grounded',
    confidence: 'Grounded · Jiddah Islamic Schools',
    text:
      pathname.startsWith('/spirit-shop')
        ? 'I can guide you on Jiddah’s daily burnt-orange & forest-green uniforms, Four Houses sportswear, boarding weekend wear, Nsaggu Campus Store fitting reservations, or 2027 admissions and fees.'
        : 'Assalamu Alaikum! I am Jiddah Assistant for Jiddah Islamic Nursery & Primary School (Nsaggu, Nakawuka Road, Wakiso). Ask about Nursery/Primary/Tahfeedh admissions, 2027 UGX fees & SchoolPay/MoMo payments, boarding routines, uniforms, or campus tours.',
    links: [
      { label: 'Apply Online', href: '/admissions-portal' },
      { label: '2027 Fees Estimator', href: '/school-fees' },
      { label: 'Uniform Store', href: '/spirit-shop' },
    ],
    followUps: ['How do I apply for Nursery / Primary?', 'How are school fees paid (MoMo / Bank)?'],
  };
}

export async function querySchoolAgentAssistant(
  message: string,
  pathname: string
): Promise<AssistantReply> {
  const cleanMessage = sanitizeChatText(message, 400);
  if (!cleanMessage) {
    return buildJiddahGroundedReply('', pathname);
  }

  const apiBase = getArchAgentApiBase();
  const publishableKey = getPublishableKey();
  const convId = getOrCreateSessionConvId();

  // Attempt live Arch Agent /api/chat when publishable key & network are available;
  // fall back immediately on timeout (5500ms), network error, or confidence < 0.65.
  if (typeof fetch !== 'undefined') {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (publishableKey) {
        headers['X-Publishable-Key'] = publishableKey;
        headers['X-Tenant-Key'] = publishableKey;
      }

      const res = await fetch(`${apiBase}/api/chat`, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          message: cleanMessage,
          conversation_id: convId,
          channel: 'web',
          blueprint: 'education',
          page_path: pathname,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as Record<string, unknown>;
        const rawLiveText =
          (typeof data.reply === 'string' && data.reply.trim()) ||
          (typeof data.response === 'string' && data.response.trim()) ||
          (typeof data.answer === 'string' && data.answer.trim()) ||
          (typeof data.message === 'string' && data.message.trim()) ||
          '';

        const confidenceNum =
          typeof data.confidence === 'number'
            ? data.confidence
            : typeof data.precision_score === 'number'
              ? data.precision_score
              : null;

        const isUnseededFallback =
          rawLiveText.toLowerCase().includes("couldn't find verified details") ||
          rawLiveText.includes('REC-1001') ||
          rawLiveText.includes('ORD-8821') ||
          (confidenceNum !== null && confidenceNum < 0.65);

        if (rawLiveText.length > 0 && !isUnseededFallback) {
          const cleanLiveText = rawLiveText
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/`([^`]+)`/g, '$1');
          const score =
            confidenceNum !== null
              ? `${Math.round(confidenceNum * 100)}% verified · Live`
              : 'Live Arch Agent';
          const fallbackMeta = buildJiddahGroundedReply(cleanMessage, pathname);
          return {
            source: 'live',
            confidence: score,
            text: cleanLiveText,
            links: fallbackMeta.links,
            followUps: fallbackMeta.followUps,
          };
        }
      }
    } catch {
      // Network offline, CORS, timeout, or unseeded API key -> fall back cleanly below
    } finally {
      window.clearTimeout(timer);
    }
  }

  return buildJiddahGroundedReply(cleanMessage, pathname);
}
