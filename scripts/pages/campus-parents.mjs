import {
  content,
  h,
  p,
  list,
  spacer,
  button,
  buttons,
  area,
  sidebar,
  threeCol,
  fourCol,
  twoCol,
  split,
  accordion,
  scrollCards,
  gallery,
  quickMenu,
  downloads,
  table,
  stats,
  callout,
  page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const OFFICE_PHONE = '+256 705 399 893 / +256 745 527 821';
const OFFICE_EMAIL = '<a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a>';

const DAILY_PROGRAMME_ROWS = [
  ['04:00 AM – 04:30 AM', 'Waking up, bathing, preparing, and going to classes (dormitories locked at 04:30 AM)', 'Early Morning', 'Rest &amp; Prep'],
  ['04:30 AM – 04:50 AM', 'Early morning tea', 'Early Morning', 'Meals'],
  ['04:50 AM – 05:50 AM', 'Morning Aqeedah and Adab lessons', 'Early Morning', 'Faith &amp; Prayer'],
  ['05:50 AM – 06:10 AM', 'Subhi (Fajr) prayer and morning Adhkar (full package)', 'Daily Classes', 'Faith &amp; Prayer'],
  ['06:10 AM – 07:00 AM', 'Yasarnah &amp; Qur&rsquo;an memorization and recitation programme', 'Daily Classes', 'Faith &amp; Prayer'],
  ['07:00 AM – 07:10 AM', 'Morning transition break before normal classes', 'Daily Classes', 'Rest &amp; Transition'],
  ['07:10 AM – 09:50 AM', 'Normal secular academic lessons (NCDC timetable)', 'Daily Classes', 'Academics'],
  ['09:50 AM – 10:20 AM', 'Morning break time', 'Daily Classes', 'Meals'],
  ['10:20 AM – 01:00 PM', 'Normal secular academic lessons', 'Daily Classes', 'Academics'],
  ['01:00 PM – 01:20 PM', 'Dhuhr prayer and Adhkar (mini package)', 'Daily Classes', 'Faith &amp; Prayer'],
  ['01:20 PM – 02:00 PM', 'Lunch time (balanced campus meals)', 'Daily Classes', 'Meals'],
  ['02:00 PM – 04:40 PM', 'Afternoon secular lessons &amp; CAPE / co-curricular periods', 'Daily Classes', 'Academics &amp; CAPE'],
  ['04:40 PM – 05:00 PM', 'Asr prayer and Adhkar (mini package)', 'Daily Classes', 'Faith &amp; Prayer'],
  ['05:00 PM – 05:40 PM', 'Off-class resting &amp; recreation time', 'Off Class', 'Rest &amp; Recreation'],
  ['05:40 PM – 06:10 PM', 'Evening bathing time', 'Off Class', 'Rest &amp; Hygiene'],
  ['06:10 PM – 06:40 PM', 'Supper time', 'Off Class', 'Meals'],
  ['06:40 PM – 07:00 PM', 'Evening Adhkar in the mosque', 'Evening Programme', 'Faith &amp; Prayer'],
  ['07:00 PM – 07:10 PM', 'Maghrib prayer and Adhkar (mini package)', 'Evening Programme', 'Faith &amp; Prayer'],
  ['07:10 PM – 08:00 PM', 'Qur&rsquo;an and Hadith lessons (non-candidate classes)', 'Evening Programme', 'Faith &amp; Prayer'],
  ['08:00 PM – 08:10 PM', 'Isha prayer and Adhkar (mini package)', 'Evening Programme', 'Faith &amp; Prayer'],
  ['08:10 PM – 09:30 PM', 'Evening extra secular lessons (preps) for non-candidates', 'Evening Programme', 'Academics'],
  ['07:10 PM – 10:00 PM', 'Evening extra secular lessons (preps) for P.6 &amp; P.7 candidates', 'Evening Programme', 'Academics'],
  ['10:00 PM – 04:00 AM', 'Supervised sleeping hours (dormitory security lights remain on overnight)', 'Evening Programme', 'Rest'],
];

const BOARDING_SAFETY_RULES = [
  'All assigned teachers and wardens strictly supervise every transition across the 23-slot daily schedule.',
  'For security and welfare, dormitory lights remain on throughout the night and are switched off only during daytime.',
  'Learners leave dormitories at 04:30 AM in full school uniform, after which dormitories remain locked until evening.',
  'No learner returns to the dormitory during daytime class hours without explicit approval from the teacher on duty.',
];

const PERSONAL_BOARDING_ITEMS = [
  ['Bedding &amp; Mosquito Net', 'Suitcase, mattress, blanket, 2 pairs of bed sheets, and a round mosquito net (<strong>Light blue for boys; Light pink for girls</strong>), plus night wear.'],
  ['Footwear', '2 pairs of black shoes, 1 pair of canvas shoes, and 1 pair of sandals (Crocs).'],
  ['Prayer &amp; Personal Clothing', '2 black kanzus (boys) or 2 black sharias (girls), 3 vests, undergarments, 2 pairs of handkerchiefs, and sanitary towels (girls).'],
  ['Hygiene &amp; Grooming', 'Towel, 2 bathing sponges, 5 pieces bathing soap, Vaseline (500g), scrubbing comb, nail cutter, 2 toothbrushes, 2 medium toothpastes, 2 medium shoe polishes, 2 shoe brushes, and 1 medium bucket.'],
  ['Islamic Study Texts', 'Holy Qur&rsquo;an (Madiinah print) and Yasarnah (Pakistan print) — 1 piece each.'],
];

const CAMPUS_QUICK_LINKS = [
  ['Campus Life Overview', '/campus-life'],
  ['Daily Programme', '/daily-programme'],
  ['Boarding Life', '/boarding-life'],
  ['CAPE, Sports &amp; Houses', '/cape-and-sports'],
  ['Safety &amp; Nutrition', '/safety-and-nutrition'],
  ['Student &amp; Parent Handbook', '/student-parent-handbook'],
  ['Uniform &amp; Scholastic Store', '/spirit-shop'],
  ['Campus Photo Albums', '/photo-albums'],
];

const PARENTS_QUICK_LINKS = [
  ['Parents &amp; Family Hub', '/parents'],
  ['Graduates &amp; Alumni', '/alumni'],
  ['Circulars &amp; PDF Downloads', '/circulars'],
  ['Uniform Guide', '/uniforms'],
  ['Uniform &amp; Scholastic Store', '/spirit-shop'],
  ['Visitation &amp; Careers Day', '/visitation-day'],
  ['SIS Parent Portal', '/parent-portal'],
  ['Parent&ndash;Teacher Partnership', '/parent-teacher-partnership'],
  ['2027 School Fees', '/school-fees'],
  ['2027 Term Calendar', '/calendar'],
];

export default {
  'campus-life': page({
    title: 'Student & Campus Life',
    banner: {
      title: 'Student Life',
      desc: 'From 04:00 AM Subhi preparation to 10:00 PM lights out, life at Nsaggu balances Islamic worship, focused study, healthy campus meals, and 2027 CAPE enrichment.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Life at Nsaggu') +
            p(
              'Whether your child travels daily as a Day scholar or lives with us as a Boarding learner from Nursery to P.7 or in Full-Time Tahfeedh, every hour is shaped by care, discipline, and our motto: <em>Strive For Life And Here After</em>.'
            ) +
            p(
              '<span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span><br><em>(Qur&rsquo;an 20:114 &mdash; &ldquo;My Lord, increase me in knowledge&rdquo;)</em>'
            ) +
            button('View 23-Slot Timetable', '/daily-programme', { align: 'Left' }),
          scrollCards([
            {
              title: 'Daily Programme',
              html: 'Explore our official 23-slot schedule from 04:00 AM waking and morning Aqeedah through classes, meals, and evening preps. <a href="/daily-programme">Open the timetable</a>.',
              img: IMG.courtyard,
            },
            {
              title: 'Boarding Life',
              html: 'Supervised residential quarters, 04:30 AM dormitory lock-up rules, matron care, and complete personal packing lists. <a href="/boarding-life">See boarding care</a>.',
              img: IMG.facade,
            },
            {
              title: 'CAPE &amp; Sports',
              html: '2027 Creative Art &amp; Physical Education in swimming, football, netball, fire safety, and running across four school houses. <a href="/cape-and-sports">Explore CAPE &amp; houses</a>.',
              img: IMG.swimPool,
            },
            {
              title: 'Safety &amp; Nutrition',
              html: 'Balanced halal meals cooked on campus, our termly 5 kg rice boarding contribution, and our strict ban on external snacks and drinks. <a href="/safety-and-nutrition">Read safety rules</a>.',
              img: IMG.iftarFruits,
            },
            {
              title: 'Careers Day &amp; Holiday Camp',
              html: 'Join us on Saturday, 27 March 2027 for Visitation &amp; Careers Day and discover how holiday learning &amp; Qur’an camps keep momentum strong. <a href="/holidays-and-careers-day">View details</a>.',
              img: IMG.grad2026,
            },
          ]) +
            spacer(20) +
            h(3, 'Every hour of campus life keeps children&rsquo;s interest, safety, and happiness at the centre.', true)
        )
      ),
      area(
        'gray-dark',
        h(2, 'Core Pillars of Campus Routine', true) +
          spacer(20) +
          fourCol([
            h(4, '04:00 AM &ndash; 10:00 PM') +
              p('A structured 23-slot daily timetable balancing rest, five daily prayers, NCDC classes, and supervised evening preps.'),
            h(4, 'Mandatory P.6 &amp; P.7 Boarding') +
              p('Primary 6 and Primary 7 learners reside on campus so candidates prepare calmly for P.6 IPLE and P.7 UNEB PLE.'),
            h(4, 'Zero External Snacks') +
              p('Snacks and drinks from outside campus are strictly prohibited to safeguard learners against food contamination risks.'),
            h(4, '2027 CAPE Enrichment') +
              p('Structured afternoon co-curricular training in swimming, football, netball, fire safety, and running.'),
          ])
      ),
      area(
        'white',
        split(
          IMG.assembly,
          'Jiddah Islamic Schools learners gathered in green and orange uniforms during morning assembly',
          h(3, 'Day &amp; Boarding Community Rhythm') +
            p(
              'Along Nakawuka Road in Nsaggu, Wakiso District, Day scholars join the academic and prayer community from morning assembly through afternoon CAPE periods before returning home, while Boarding scholars and Full-Time Tahfeedh students thrive inside supervised residential houses.'
            ) +
            list(
              [
                'Warm, respectful brotherhood and sisterhood guided by teachers who serve as &ldquo;Parent Teachers.&rdquo;',
                'Clear expectations around uniform cleanliness, punctuality for Salah, and dormitory order.',
                'Dedicated P.6 &amp; P.7 evening prep window (07:10 PM &ndash; 10:00 PM) with quiet teacher oversight.',
              ],
              '_list-checkmark'
            ) +
            button('Explore Boarding Care', '/boarding-life', { align: 'Left', style: 'btnDark', outline: true }),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        h(2, 'Life Around Nsaggu Campus', true) +
          p('Click any photograph to view full-screen highlights from assembly, Early Childhood, CAPE swimming, Ramadhan Iftar, and Graduation.', true) +
          spacer(20) +
          gallery([
            { src: IMG.facade, alt: 'Jiddah Islamic Nursery and Primary School main building facade at Nsaggu' },
            { src: IMG.courtyard, alt: 'Classroom block and paved assembly courtyard at Jiddah Islamic Schools' },
            { src: IMG.assembly, alt: 'Morning assembly of Jiddah learners in forest-green and amber-orange uniforms' },
            { src: IMG.nurseryPlay, alt: 'Nursery and Early Childhood learners during structured campus play' },
            { src: IMG.swimPool, alt: 'Wide view of Jiddah Islamic Schools CAPE swimming session' },
            { src: IMG.swimLesson, alt: 'Supervised swimming and water-safety coaching under the CAPE programme' },
            { src: IMG.iftarFruits, alt: 'Fresh fruits and refreshments prepared for campus Ramadhan Iftar' },
            { src: IMG.gradProcession, alt: 'Graduating scholars marching in ceremonial procession at Nsaggu Campus' },
          ])
      ),
      area('white', quickMenu(CAMPUS_QUICK_LINKS, 'Student Life Menu'), 'Small'),
      area(
        'gray-dark',
        h(2, 'Experience Nsaggu Campus in Person', true) +
          p('Campus tours and admissions assessments run daily (8:00 AM &ndash; 5:00 PM) at Nsaggu Campus, Nakawuka Road.', true) +
          buttons(
            [
              { label: 'Apply Online (SIS Portal)', href: '/admissions-portal#apply', style: 'btnWhite' },
              { label: 'Book a Campus Tour', href: '/visit-jiddah', style: 'btnWhite', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow' },
            ],
            'Center'
          )
      ),
    ],
  }),

  'daily-programme': page({
    title: 'Daily Boarding & School Programme',
    banner: {
      title: 'Daily Programme',
      desc: 'Our official 04:00 AM – 10:00 PM daily timetable for Primary 1 to Primary 7, integrating Salah, Qur’an, NCDC lessons, meals, CAPE, and evening preps.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '04:00 AM &ndash; 10:00 PM') +
            p('Published verbatim from Jiddah Islamic Schools&rsquo; official <em>Daily School Programme</em> for Primary 1 to Primary 7.') +
            p('Every prayer, meal, lesson, and transition is supervised by assigned teachers and wardens.') +
            button('Boarding Life &amp; Packing', '/boarding-life', { align: 'Left' }),
          callout(
            '<h4>Four Rhythms of Every School Day</h4><p>Each day weaves Islamic devotion directly into national academic excellence: early morning Aqeedah &amp; Adab, Subhi and Qur&rsquo;an, NCDC lessons, CAPE activities, and supervised evening preps.</p>',
            'mint'
          ) +
            downloads([
              {
                title: 'Official 23-Slot Daily School Programme (PDF)',
                note: 'Printable Primary 1 – Primary 7 daily timetable and written dormitory supervision rules.',
                href: '/files/Jiddah_Daily_School_Programme_2027.pdf',
              },
            ]) +
            h(3, 'Daily Phases Grouped by Routine') +
            p('Open any phase below to see how the 23 slots flow across the day:') +
            accordion([
              {
                title: 'Phase 1: Early Morning (04:00 AM &ndash; 05:50 AM)',
                html: '<ul><li><strong>04:00 &ndash; 04:30 AM:</strong> Wake-up, bathing &amp; dressing (dormitories locked 04:30 AM)</li><li><strong>04:30 &ndash; 04:50 AM:</strong> Early morning tea</li><li><strong>04:50 &ndash; 05:50 AM:</strong> Morning Aqeedah &amp; Adab lessons</li></ul>',
              },
              {
                title: 'Phase 2: Daily Classes &amp; Prayers (05:50 AM &ndash; 05:00 PM)',
                html: '<ul><li><strong>05:50 &ndash; 07:10 AM:</strong> Subhi prayer &amp; full morning Adhkar; Yasarnah &amp; Qur&rsquo;an; transition break</li><li><strong>07:10 AM &ndash; 01:00 PM:</strong> NCDC secular lessons with morning break (09:50 &ndash; 10:20 AM)</li><li><strong>01:00 &ndash; 02:00 PM:</strong> Dhuhr prayer &amp; Adhkar; balanced campus lunch</li><li><strong>02:00 &ndash; 05:00 PM:</strong> Afternoon lessons &amp; CAPE periods; Asr prayer &amp; Adhkar</li></ul>',
              },
              {
                title: 'Phase 3: Off-Class Rest &amp; Supper (05:00 PM &ndash; 06:40 PM)',
                html: '<ul><li><strong>05:00 &ndash; 05:40 PM:</strong> Off-class resting &amp; recreation</li><li><strong>05:40 &ndash; 06:10 PM:</strong> Evening bathing time</li><li><strong>06:10 &ndash; 06:40 PM:</strong> Campus supper</li></ul>',
              },
              {
                title: 'Phase 4: Evening Programme &amp; Preps (06:40 PM &ndash; 04:00 AM)',
                html: '<ul><li><strong>06:40 &ndash; 08:10 PM:</strong> Mosque Adhkar, Maghrib, Qur&rsquo;an &amp; Hadith (non-candidates), Isha</li><li><strong>07:10 &ndash; 10:00 PM:</strong> P.6 &amp; P.7 candidate evening preps (non-candidate preps 08:10 &ndash; 09:30 PM)</li><li><strong>10:00 PM &ndash; 04:00 AM:</strong> Supervised sleep with overnight dormitory security lighting</li></ul>',
              },
            ])
        )
      ),
      area(
        'gray-light',
        h(2, 'Complete 23-Slot Daily Programme', true) +
          p('Full official timetable for Primary 1 through Primary 7 at Jiddah Islamic Schools.', true) +
          spacer(15) +
          table(
            ['Time', 'Activity', 'Phase', 'Category'],
            DAILY_PROGRAMME_ROWS,
            'Official 23-Slot Daily School Programme (Primary 1 – Primary 7)'
          )
      ),
      area(
        'gray-dark',
        sidebar(
          h(3, 'Dormitory &amp; Transition Rules') +
            p('Direct written directives safeguarding every boarding learner throughout the 24-hour timetable.'),
          h(4, 'Four Mandatory Supervision Directives') +
            list(BOARDING_SAFETY_RULES, '_list-checkmark') +
            p(
              `Families wishing to walk through the daily timetable with our staff are welcome to visit Nsaggu Campus (Mon &ndash; Sun, 8:00 AM &ndash; 5:00 PM) or call our Main Office on <strong>${OFFICE_PHONE}</strong>.`
            )
        )
      ),
      area(
        'white',
        split(
          IMG.nurseryTeacher,
          'Jiddah Islamic Schools educator guiding learners during classroom instruction',
          h(3, 'How Day, Candidate &amp; Nursery Schedules Align') +
            p('Each academic wing adapts thoughtfully around our 23-slot campus rhythm:') +
            list([
              '<strong>Day Scholars (Nursery &ndash; P.5):</strong> Arrive for morning lessons and participate in Dhuhr, campus lunch, afternoon secular lessons, and CAPE periods before school van dismissal.',
              '<strong>P.6 &amp; P.7 Candidates (Mandatory Boarding):</strong> Transition from Maghrib straight into dedicated evening preps (07:10 PM &ndash; 10:00 PM) for IPLE and UNEB PLE mastery.',
              '<strong>Nursery (ECD):</strong> Follows an age-appropriate early childhood rhythm of play-based learning, gentle Du&rsquo;a, mid-morning break, and supervised afternoon rest.',
            ]),
          { imageFirst: false, bg: 'white' }
        ),
        'Small'
      ),
      area('gray-light', quickMenu(CAMPUS_QUICK_LINKS, 'Explore Student Life'), 'Small'),
      area(
        'white',
        h(2, 'Questions About the Daily Timetable?', true) +
          p('Speak directly with our school office or schedule a guided visit during academic hours.', true) +
          buttons(
            [
              { label: 'Apply Online (SIS Portal)', href: '/admissions-portal#apply', style: 'btnYellow' },
              { label: 'Book a Campus Tour', href: '/visit-jiddah', style: 'btnDark', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'boarding-life': page({
    title: 'Residential Boarding Care',
    banner: {
      title: 'Boarding Life',
      desc: 'Structured, nurturing residential care at Nsaggu Campus — combining dormitory safety directives, matron oversight, five daily prayers, and clear packing expectations.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Residential Care at Jiddah') +
            p(
              'Day &amp; Boarding places are open from Nursery to P.5, while <strong>Primary 6 and Primary 7 are strictly Boarding</strong> so candidates enjoy calm evening revision for IPLE and UNEB PLE. Full-Time Tahfeedh is also strictly residential.'
            ) +
            p('<strong>Term 1 2027 Boarding Reporting:</strong><br>30 &ndash; 31 January 2027.') +
            button('Requirements &amp; Buy-Out', '/requirements-and-buy-out', { align: 'Left' }),
          h(3, 'A Home Built Around Worship, Study &amp; Dignity') +
            p(
              'Parents choose boarding at Jiddah because residential life reinforces steady habits that are hard to sustain in busy commuter routines: waking together for Subhi prayer, keeping dormitories neat, eating freshly prepared halal meals, and studying under calm supervision.'
            ) +
            callout(
              '<h4>2027 Boarding Tuition &amp; Package Overview</h4><ul><li><strong>Termly Boarding Tuition:</strong> Nursery UGX 550,000 · P.1&ndash;P.4 UGX 650,000 · P.5&ndash;P.7 UGX 750,000 · Full-Time Tahfeedh UGX 750,000.</li><li><strong>Optional Requirements Cash Buy-Out:</strong> UGX 210,000 &ndash; 568,000 depending on section and residency, eliminating reporting-weekend shopping hassle.</li><li><strong>Boarding Uniform Package:</strong> UGX 240,000 (issued at our <a href="/spirit-shop">Campus Store</a>).</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Dormitory Supervision &amp; Security Standards', true) +
          p('Every residential rule comes directly from Jiddah Islamic Schools&rsquo; written boarding safeguarding directives:', true) +
          spacer(20) +
          fourCol([
            h(4, 'Supervised Transitions') +
              p('All assigned teachers and wardens strictly supervise every transition across the 23-slot daily schedule.'),
            h(4, 'Overnight Lighting') +
              p('For security and learner welfare, dormitory lights remain illuminated throughout the night and are switched off only during daytime.'),
            h(4, '04:30 AM Lock-Up') +
              p('Learners leave dormitories at 04:30 AM in full school uniform, after which dormitories remain locked until evening.'),
            h(4, 'Daytime Approval') +
              p('No learner returns to the dormitory during daytime class hours without explicit approval from the teacher on duty.'),
          ])
      ),
      area(
        'white',
        split(
          IMG.courtyard,
          'Jiddah Islamic Schools primary classroom block and paved assembly courtyard',
          h(3, 'Matron Care &amp; Daily Pastoral Welfare') +
            p(
              'Our residential Senior Matron, wardens, and nurse team serve in the spirit of &ldquo;Parent Teachers&rdquo;&mdash;looking after cleanliness, personal dignity, emotional comfort, and gentle guidance for every boarder.'
            ) +
            list([
              '<strong>Warm Settling-In Support:</strong> Matrons guide younger Nursery and Lower Primary boarders through bed-making, evening bathing (05:40 PM &ndash; 06:10 PM), and dressing neatly before Subhi.',
              '<strong>Hygiene &amp; Uniform Checks:</strong> Regular inspections keep kanzus, sharias, bedding, mosquito nets, and footwear tidy and accounted for.',
              '<strong>Sunnah Fasting Support:</strong> P.4 &ndash; P.7 boarders observing optional Monday and Thursday Sunnah fasts receive supervised care and evening Iftar refreshments.',
              '<strong>Campus Sickbay &amp; Safeguarding:</strong> Any learner showing unwellness is promptly assessed by our welfare desk and parents are contacted directly whenever clinical care is required.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        h(2, 'Complete Boarding Packing List Summary', true) +
          p(
            'Bring physical items cleanly labelled on reporting weekend (30 &ndash; 31 January 2027), or use the school&rsquo;s <a href="/requirements-and-buy-out">optional cash buy-out package</a> for general scholastic supplies.',
            true
          ) +
          spacer(15) +
          table(['Category', 'Official Personal Boarding Requirements'], PERSONAL_BOARDING_ITEMS, 'Personal Boarding Kit Checklist') +
          spacer(15) +
          accordion([
            {
              title: 'Termly Kitchen &amp; Scholastic Provisions',
              html: '<ul><li><strong>Rice (Boarding):</strong> 5 kg per term.</li><li><strong>Sugar:</strong> 5 kg (Nursery &ndash; P.7 Boarding).</li><li><strong>Laundry Soap &amp; Detergent:</strong> 5 bars White Star + 1 medium tin Omo.</li><li><strong>Toilet Paper &amp; Brooms:</strong> 10 rolls + 1 soft &amp; 1 hard broom.</li><li><strong>Paper &amp; Exercise Books:</strong> 1 ream (Dolphin/Rotatrim) or UGX 25,000; P.1&ndash;P.2: 2 doz 96-page books; P.3&ndash;P.7: 2 doz + 6 counter books, math set, pens, pencils &amp; file; Holiday Package UGX 10,000 (P.1&ndash;P.7).</li></ul>',
            },
            {
              title: 'Colour-Coded Bedding &amp; Mosquito Nets (Boys vs. Girls)',
              html: '<p>To keep dormitories uniform and orderly, please bring <strong>Light blue</strong> bed sheets and round mosquito net for boys, and <strong>Light pink</strong> bed sheets and round mosquito net for girls.</p>',
            },
            {
              title: 'Prohibited Outside Items &amp; Boarding Leave Policy',
              html: '<p>Snacks and drinks from outside campus are strictly banned to protect learners from food contamination. Personal phones, electronics, and unauthorized cash are prohibited; emergency leave-out requires written Headteacher sign-off. Review full rules in our <a href="/student-parent-handbook">Student &amp; Parent Handbook</a>.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Prepare for Boarding Reporting Weekend', true) +
          p('Review the complete requirements checklist, pre-order uniforms, or apply via our Online Admissions Portal.', true) +
          buttons(
            [
              { label: 'Requirements &amp; Buy-Out', href: '/requirements-and-buy-out', style: 'btnYellow' },
              { label: 'Apply Online (SIS Portal)', href: '/admissions-portal#apply', style: 'btnDark', outline: true },
              { label: 'Book a Campus Tour', href: '/visit-jiddah', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'cape-and-sports': page({
    title: 'CAPE, Sports & Four Houses',
    banner: {
      title: 'CAPE, Sports &amp; Houses',
      desc: 'Creative Art &amp; Physical Education (CAPE) brings supervised swimming, football, netball, fire safety, and athletics into our 2027 programme across four spirited school houses.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '2027 CAPE Enrichment') +
            p(
              '<strong>Creative Art &amp; Physical Education (CAPE)</strong> builds physical strength, aquatic safety, teamwork, and practical emergency readiness.'
            ) +
            p('<strong>2027 Flagship Disciplines:</strong><br>Swimming · Football · Netball · Fire Safety · Running.') +
            button('See Afternoon Timetable', '/daily-programme', { align: 'Left' }),
          h(3, 'Strive For Life And Here After &mdash; Mind, Body &amp; Character') +
            p(
              'Jiddah&rsquo;s vision unites &ldquo;academic, skills and extra-curricular activities.&rdquo; During our afternoon co-curricular window (02:00 PM &ndash; 04:40 PM) and off-class recreation time (05:00 PM &ndash; 05:40 PM), scholars build stamina, acquire life-saving skills, and practise noble Islamic sportsmanship.'
            ) +
            callout(
              '<h4>Five Flagship 2027 CAPE Disciplines</h4><ul><li><strong>Swimming:</strong> Structured water confidence, stroke technique, and aquatic safety coaching.</li><li><strong>Football:</strong> Ball control, team coordination, and spirited inter-house fixtures.</li><li><strong>Netball:</strong> Agility, court awareness, and cohesive team spirit.</li><li><strong>Fire Safety:</strong> Practical emergency prevention, extinguisher awareness, and calm evacuation drills.</li><li><strong>Running &amp; Athletics:</strong> Track sprints, endurance relays, and inter-house championships.</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Inside Our Five CAPE Tracks', true) +
          spacer(15) +
          accordion([
            {
              title: 'Swimming &amp; Aquatic Safety',
              html: '<p>Certified instructors guide scholars step by step from water comfort to confident strokes under strict adult lifeguard supervision, observing modest Islamic swimwear standards and pool-safety discipline.</p>',
            },
            {
              title: 'Football &amp; Netball Team Play',
              html: '<p>Structured weekly drills develop footwork, passing accuracy, communication, and fair play across age divisions culminating in inter-house championship fixtures.</p>',
            },
            {
              title: 'Fire Safety &amp; Emergency Awareness',
              html: '<p>Uniquely embedded in our 2027 CAPE programme, practical fire-safety workshops teach learners how to identify hazards, sound alarms calmly, and execute orderly assembly evacuations.</p>',
            },
            {
              title: 'Running &amp; Campus Athletics',
              html: '<p>Warm-up mobility, sprint mechanics, and house endurance relays promote strong cardiovascular fitness, restful sleep, and sharper classroom focus.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Our Four Campus Sports Houses', true) +
          p(
            'Every scholar from Nursery through Primary 7 belongs to one of four spirited campus houses competing throughout the year in football, netball, aquatics, track relays, and Qur&rsquo;an/academic challenges:',
            true
          ) +
          spacer(20) +
          fourCol([
            content(
              '<p><span class="cape-house-tag cape-house-tag--blue" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#EEF2FF;color:#1E348A;border:1px solid #C7D2FE;">Blue House</span></p>' +
                '<h4>Al-Bahr (Blue House)</h4>' +
                '<p>Representing depth, composure, and endurance — competing across inter-house aquatics, football, netball, and relays in royal blue jerseys.</p>'
            ),
            content(
              '<p><span class="cape-house-tag cape-house-tag--green" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#ECFDF3;color:#1D5E2A;border:1px solid #BBF7D0;">Green House</span></p>' +
                '<h4>Al-Rayan (Green House)</h4>' +
                '<p>Symbolising growth, discipline, and renewal — championing teamwork, athletics stamina, and exemplary sportsmanship in forest green bibs.</p>'
            ),
            content(
              '<p><span class="cape-house-tag cape-house-tag--red" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#FEF2F2;color:#A3262E;border:1px solid #FECACA;">Red House</span></p>' +
                '<h4>Al-Fajr (Red House)</h4>' +
                '<p>Embodying courage, determination, and early-morning resolve — bringing fierce fair-play energy to every track and court match.</p>'
            ),
            content(
              '<p><span class="cape-house-tag cape-house-tag--orange" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#FFF4EC;color:#B84414;border:1px solid #FED7AA;">Orange House</span></p>' +
                '<h4>Al-Shams (Orange House)</h4>' +
                '<p>Reflecting warmth, vitality, and school pride — uniting Nursery through P.7 housemates in vibrant amber-orange team kits.</p>'
            ),
          ])
      ),
      area(
        'gray-light',
        split(
          IMG.swimLesson,
          'Jiddah Islamic Schools learners participating in supervised CAPE swimming instruction',
          h(3, 'Supervised Aquatics, Modesty &amp; Athlete Safety') +
            p(
              'Physical training at Jiddah works in harmony with prayer and Islamic dignity. Sessions pause punctually for Asr prayer at 04:40 PM, and every scholar upholds courteous sportsmanship toward teammates, opponents, and coaches.'
            ) +
            list([
              'Modest, weather-appropriate athletic and aquatic attire aligned with Islamic etiquette.',
              'Dedicated swimming supervision, clean drinking water, and teacher-on-duty pitch oversight.',
              'Inclusive participation across Nursery, Lower Primary, and Upper Primary age groups.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'CAPE at a Glance', true) +
          spacer(20) +
          stats([
            { n: '5', label: 'Flagship 2027 CAPE Disciplines' },
            { n: '4', label: 'Spirited Campus Sports Houses' },
            { n: '02:00 PM', label: 'Afternoon CAPE Window Opens' },
            { n: 'Term 2', label: 'Annual Inter-House CAPE Championship Gala' },
          ])
      ),
      area(
        'white',
        h(2, 'See Our CAPE &amp; Campus Grounds in Person', true) +
          p('Schedule a guided visit to Nsaggu Campus or browse our Campus Photo Albums.', true) +
          buttons(
            [
              { label: 'Book a Campus Tour', href: '/visit-jiddah', style: 'btnYellow' },
              { label: 'View Photo Albums', href: '/photo-albums', style: 'btnDark', outline: true },
              { label: 'Apply Online', href: '/admissions-portal#apply', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'safety-and-nutrition': page({
    title: 'Halal Dining, Safety & Nutrition',
    banner: {
      title: 'Safety &amp; Nutrition',
      desc: 'Keeping children’s safety and wellbeing first through balanced halal campus-cooked meals, our 5 kg rice contribution, supervised transitions, and a zero-external-snacks policy.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Every Child Protected') +
            p('Jiddah&rsquo;s mission states plainly: <em>&ldquo;keeping children&rsquo;s interest, safety and happiness central to everything we do.&rdquo;</em>') +
            p('Hygienic halal catering, safe drinking water, overnight dormitory lighting, and supervised transitions work together every day.') +
            button('Visitation Day Rules', '/visitation-day', { align: 'Left' }),
          h(3, 'Strict Zero-External-Snacks Safeguard') +
            p(
              'To protect every learner against food contamination and food-poisoning risks, <strong>snacks and drinks brought from outside campus are strictly prohibited</strong>&mdash;both on reporting days and on Visitation &amp; Careers Day.'
            ) +
            callout(
              '<h4>Campus Nutrition &amp; Termly Food Contributions</h4><ul><li><strong>5 kg Rice per Term:</strong> Boarding requirement supporting balanced, nourishing daily meals.</li><li><strong>Termly Sugar Contribution:</strong> 5 kg for Boarding learners (Nursery&ndash;P.7) and 3 kg for Day learners (P.1&ndash;P.7).</li><li><strong>100% Halal Campus-Cooked Meals:</strong> Early morning tea, mid-morning break, lunch, and supper are prepared hygienically in our inspected school kitchen.</li><li><strong>Ramadhan Care (Term 1 2027):</strong> UGX 50,000 contribution funding nutritious Suhoor, fresh fruits, and communal Iftar hospitality when Ramadhan opens (expected 8 February 2027).</li></ul>',
              'forest'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Daily Meal Schedule &amp; Sunnah Fasting Care', true) +
          p('Every meal window is scheduled and supervised as part of our 23-slot daily timetable:', true) +
          spacer(15) +
          table(
            ['Time Window', 'Meal / Care Provision', 'Schedule Details'],
            [
              ['04:30 AM &ndash; 04:50 AM', 'Early Morning Tea', 'Served immediately after learners dress cleanly and exit dormitories at 04:30 AM.'],
              ['09:50 AM &ndash; 10:20 AM', 'Morning Break Time', 'Scheduled mid-morning pause between NCDC academic lesson blocks.'],
              ['01:20 PM &ndash; 02:00 PM', 'Lunch Time', 'Balanced halal campus meals served following Dhuhr prayer (01:00 PM &ndash; 01:20 PM).'],
              ['06:10 PM &ndash; 06:40 PM', 'Supper Time', 'Evening meal following off-class recreation and evening bathing before mosque Adhkar.'],
            ],
            'Daily Campus Meal Windows (Daily School Programme)'
          ) +
          spacer(10) +
          twoCol(
            h(4, 'Monday &amp; Thursday Sunnah Fasts (P.4 &ndash; P.7)') +
              p(
                'Upper Primary learners (Primary 4 to Primary 7) are gently supported in optional Monday and Thursday Sunnah fasting under teacher and matron supervision, with campus-prepared Iftar refreshments. Younger Nursery and P.1 &ndash; P.3 pupils always receive full daytime meals.'
              ),
            h(4, 'Allergy &amp; Dietary Declarations') +
              p(
                'Guardians record any medical food allergies or clinical dietary needs on the Admissions Medical Form and with our Senior Matron so kitchen and sickbay staff care for every learner safely.'
              )
          )
      ),
      area(
        'white',
        split(
          IMG.iftarFruits,
          'Fresh fruits and balanced refreshments arranged hygienically inside Jiddah Islamic Schools campus hall',
          h(3, 'Kitchen Hygiene &amp; Child Health Protocols') +
            p('Clean food preparation and proactive medical attention safeguard our entire residential and day community:') +
            list([
              'Inspected halal food sourcing, clean dry storage, boiled/treated drinking water, and disciplined kitchen hygiene.',
              'Dedicated campus sickbay with nurse/matron first-aid care and immediate guardian telephone notification whenever clinical follow-up is required.',
              'Written medication sign-in through the Matron’s desk — ensuring prescription dosages are administered safely and never stored loosely in dormitories.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Supervised Transitions &amp; Campus Security', true) +
          spacer(15) +
          twoCol(
            h(4, 'Written Boarding Security Directives') + list(BOARDING_SAFETY_RULES, '_list-checkmark'),
            h(4, 'Gate Access &amp; Safeguarding Policies') +
              list([
                'Controlled visitor sign-in and authorized-guardian verification at the Nsaggu campus gate.',
                '2027 CAPE Fire Safety workshops and calm emergency assembly drills for learners and staff.',
                'Zero-tolerance child protection, anti-bullying, and respectful teacher-learner Adab standards.',
              ])
          )
      ),
      area(
        'gray-light',
        h(3, 'Safety &amp; Nutrition Frequently Asked Questions', true) +
          accordion([
            {
              title: 'Why can parents not pack biscuits, juice, or home-cooked snacks for boarders?',
              html: '<p>Outside snacks and drinks introduce unverified storage and contamination risks. Preparing 100% of meals inside our supervised halal campus kitchen safeguards every child&rsquo;s health uniformly.</p>',
            },
            {
              title: 'How does the 5 kg rice contribution work for Boarding scholars?',
              html: '<p>Each boarding family contributes 5 kg of rice per term alongside termly supplies (or selects the optional cash buy-out package on <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>).</p>',
            },
            {
              title: 'How are parents alerted if a boarding child falls sick?',
              html: `<p>Matrons and teachers on duty assess unwell learners promptly at our campus sickbay and telephone parents directly via our Main Office lines (<strong>${OFFICE_PHONE}</strong>) whenever off-campus medical care is needed.</p>`,
            },
          ])
      ),
      area(
        'white',
        h(2, 'Questions About Campus Safety or Nutrition?', true) +
          p('Inspect our kitchen and campus grounds during a scheduled tour, or contact our Welfare Desk.', true) +
          buttons(
            [
              { label: 'Book a Campus Tour', href: '/visit-jiddah', style: 'btnYellow' },
              { label: 'Boarding Life', href: '/boarding-life', style: 'btnDark', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'holidays-and-careers-day': page({
    title: 'Careers Day & Holiday Programmes',
    banner: {
      title: 'Careers Day &amp; Holiday Camp',
      desc: 'Connecting classroom discipline with real-world aspiration on Visitation &amp; Careers Day (27 March 2027), plus Holiday Revision &amp; Qur’an Intensive camps.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Term 1 Key Dates') +
            p('<strong>Visitation &amp; Careers Day:</strong><br>Saturday, 27 March 2027') +
            p('<strong>End of Term 1 2027:</strong><br>Friday, 30 April 2027') +
            button('Full 2027 Calendar', '/calendar', { align: 'Left' }),
          h(3, 'Guiding Ambition for This Life and the Hereafter') +
            p(
              'At Jiddah Islamic Schools, preparing for P.6 IPLE and P.7 UNEB PLE goes hand in hand with helping children imagine how they will serve their families, Uganda, and the Ummah as physicians, engineers, educators, Shuyukh, and ethical entrepreneurs.'
            ) +
            callout(
              '<h4>Saturday, 27 March 2027 &mdash; Visitation &amp; Careers Day</h4><p>Our Term 1 2027 calendar pairs Parent Visitation Day with Careers Mentorship Day so families review exercise books with teachers while scholars engage with inspiring professionals and career showcases.</p>',
              'gold'
            )
        )
      ),
      area(
        'gray-light',
        split(
          IMG.podium,
          'Jiddah Islamic Schools scholar speaking with confidence during campus presentation',
          h(3, 'What Learners Gain From Careers Day') +
            list([
              '<strong>Purpose-Driven Professions:</strong> Invited parents, alumni, and Muslim professionals share inspiring career journeys across medicine, engineering, aviation, law, ICT, and Islamic scholarship.',
              '<strong>Connecting Subjects to Goals:</strong> Pupils see how English, Mathematics, Integrated Science, Social Studies, and Qur&rsquo;anic discipline work together.',
              '<strong>Parent Involvement:</strong> Families attend mentorship sessions alongside reviewing their child&rsquo;s termly exercise books and class readiness.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'white',
        h(2, 'Holiday Revision Packages &amp; Qur&rsquo;an Intensive Camp', true) +
          spacer(15) +
          twoCol(
            h(4, 'Term Closing &amp; Holiday Revision Package') +
              p(
                'Term 1 2027 officially closes on <strong>Friday, 30 April 2027</strong>, when every family receives the Term 2 opening circular and structured holiday study pack.'
              ) +
              list([
                '<strong>Holiday Revision Package:</strong> UGX 10,000 for P.1 &ndash; P.7 (Day &amp; Boarding), keeping literacy, numeracy, and P.6/P.7 candidate practice sharp at home.',
                '<strong>Next-Term Circular:</strong> Confirms Term 2 reporting dates, uniform notes, and SchoolPay fee reminders.',
              ]),
            h(4, 'Holiday Qur&rsquo;an &amp; Arabic Immersion Camp') +
              p(
                'During major school breaks, Jiddah hosts structured holiday Qur&rsquo;an Muraja&rsquo;ah, Tajweed, Arabic conversation, and Adab mentorship sessions — welcoming both continuing learners and <a href="/diaspora-and-transfers">visiting diaspora families</a>.'
              ) +
              list([
                'Daily Hifdh &amp; Surah revision circles supervised by our Theology Directorate.',
                'Practical Wudhu, Salah, and Seerah storytelling for young learners.',
                'Safe recreational CAPE activities keeping children energized and grounded.',
              ])
          )
      ),
      area(
        'gray-dark',
        h(2, '2027 Key Academic &amp; Holiday Milestones', true) +
          spacer(15) +
          table(
            ['Date / Window', 'Milestone', 'Details'],
            [
              ['11 Jan 2027', 'Admissions Interviews Begin', 'Mon &ndash; Fri, 8:00 AM &ndash; 5:00 PM at Nsaggu Campus'],
              ['30 &ndash; 31 Jan 2027', 'Boarding Scholars Report', 'Term 1 check-in with supplies or cash buy-out'],
              ['1 Feb 2027', 'Day Scholars Report', 'First official class day of Term 1 2027'],
              ['8 Feb 2027', 'Ramadhan Expected', 'Campus Suhoor, Iftar &amp; spiritual programme begins'],
              ['10 Mar 2027', 'Eid al-Fitr Expected', 'Subject to official crescent sighting'],
              ['27 Mar 2027', 'Visitation &amp; Careers Day', 'Parent book review &amp; learner career mentorship'],
              ['30 Apr 2027', 'End of Term 1 2027', 'Term closing, report cards &amp; Term 2 circular'],
              ['May &ndash; Dec 2027', 'Terms 2 &amp; 3 (MoES Aligned)', 'Inter-House Sports Gala, IPLE/PLE Examinations &amp; Graduation'],
            ],
            '2027 Jiddah Islamic Schools Key Dates'
          )
      ),
      area(
        'gray-light',
        h(3, 'Careers Day &amp; Holiday Camp FAQs', true) +
          accordion([
            {
              title: 'Can parents or alumni volunteer to speak at Careers Day on 27 March 2027?',
              html: '<p>Yes! Parents and alumni working in healthcare, engineering, business, ICT, education, law, or public service are warmly invited to volunteer via our <a href="/community-events">Community Events RSVP form</a>.</p>',
            },
            {
              title: 'Does the zero-external-snacks rule also apply on Visitation &amp; Careers Day?',
              html: '<p><strong>Yes.</strong> Please do not bring external snacks, home-cooked foods, or bottled drinks onto campus on 27 March 2027; full Visitation guidelines are on <a href="/visitation-day">Visitation Day</a>.</p>',
            },
            {
              title: 'How do diaspora or local families register for Holiday Qur’an Intensive sessions?',
              html: '<p>Inquire anytime via our <a href="/diaspora-and-transfers">Diaspora &amp; Transfers page</a> or call our Admissions Desk ahead of the May, August, or December school holidays.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Stay Connected Across Every Term', true) +
          p('Review Visitation guidelines, RSVP for Careers Day, or explore our complete 2027 calendar.', true) +
          buttons(
            [
              { label: 'RSVP for Community Events', href: '/community-events', style: 'btnYellow' },
              { label: '2027 Term Calendar', href: '/calendar', style: 'btnDark', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  parents: page({
    title: 'Parents & Family Hub',
    banner: {
      title: 'Parents &amp; Families',
      desc: 'Your central hub for 2027 downloadable parent circulars, our SIS Parent Portal, uniforms, Visitation Day guidance, and home–school collaboration.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        h(2, 'Everything Current Families Need in One Place', true) +
          p('Education thrives when home and school walk together in transparency and trust. Jump directly to any parent resource below:', true) +
          spacer(15) +
          quickMenu(PARENTS_QUICK_LINKS, 'Family Quick Menu')
      ),
      area(
        'gray-light',
        sidebar(
          h(3, 'Parents &amp; Families') +
            p('Clear circulars, transparent fee schedules, digital SIS access, and responsive campus administration.') +
            p(`<strong>Main Office Phones:</strong><br>${OFFICE_PHONE}<br><strong>Email:</strong><br>${OFFICE_EMAIL}<br><strong>Hours:</strong> Mon &ndash; Sun, 8:00 AM &ndash; 5:00 PM`) +
            button('Open SIS Parent Portal', '/parent-portal', { align: 'Left' }),
          scrollCards([
            {
              title: 'SIS Parent Portal',
              html: 'Sign in to check termly NCDC &amp; Theology report cards, SchoolPay balances, attendance, and circulars. <a href="/parent-portal">Open SIS Portal</a>.',
              img: IMG.campusSky,
            },
            {
              title: 'Circulars &amp; PDFs',
              html: 'Download official 2027 PDF copies of the Term 1 Parent Circular, Tahfeedh Circular, and 23-Slot Daily Programme. <a href="/circulars">Download PDFs</a>.',
              img: IMG.notebooks,
            },
            {
              title: 'Uniforms &amp; Store',
              html: 'Primary forest-green &amp; orange uniforms (Day UGX 190,000 / Boarding UGX 240,000), Tahfeedh attire, and CAPE house kits. <a href="/spirit-shop">Open Campus Store</a>.',
              img: IMG.assembly,
            },
            {
              title: 'Visitation &amp; Careers Day',
              html: 'Guidelines for Saturday, 27 March 2027 Visitation &amp; Careers Day, arrival timing, and food-safety standards. <a href="/visitation-day">Plan your visit</a>.',
              img: IMG.facade,
            },
            {
              title: 'Graduates &amp; Alumni',
              html: 'Follow Jiddah graduates advancing into Uganda’s top secondary schools and join our Alumni Network. <a href="/alumni">Explore Alumni</a>.',
              img: IMG.grad2026,
            },
          ]) +
            spacer(20) +
            h(3, 'Open communication and shared Adab strengthen every learner&rsquo;s journey.', true)
        )
      ),
      area(
        'gray-dark',
        h(2, 'Term 1 2027 Milestones for Families', true) +
          spacer(20) +
          fourCol([
            h(4, '11 Jan 2027') + p('Admissions interviews open Monday to Friday, 8:00 AM &ndash; 5:00 PM at Nsaggu Campus.'),
            h(4, '30&ndash;31 Jan / 1 Feb') + p('Boarding scholars report 30 &ndash; 31 January 2027; Day scholars report Monday, 1 February 2027.'),
            h(4, '27 Mar 2027') + p('Visitation &amp; Careers Day &mdash; family book review and learner career mentorship on campus.'),
            h(4, '30 Apr 2027') + p('End of Term 1 2027 &mdash; term closing, report cards, and Term 2 opening circular.'),
          ])
      ),
      area(
        'white',
        h(2, 'Direct Office Support &amp; Fee Payments', true) +
          spacer(15) +
          twoCol(
            callout(
              `<h4>Reaching the Main Office</h4><p><strong>Location:</strong> Nsaggu, Nakawuka Road, Wakiso District (P.O. Box 34008, Kampala (U)).</p><p><strong>Telephones:</strong> ${OFFICE_PHONE}</p><p><strong>Email:</strong> ${OFFICE_EMAIL}</p>`,
              'mint'
            ),
            callout(
              '<h4>SchoolPay &amp; Bursar Services</h4><p>Review 2027 tuition tables on <a href="/school-fees">School Fees</a> and the optional UGX 210,000 &ndash; 568,000 cash buy-out on <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>. Track balances anytime via our <a href="/parent-portal">SIS Parent Portal</a>.</p>',
              'gold'
            )
          )
      ),
      area(
        'gray-light',
        h(3, 'Important Reminders for Every Term', true) +
          list(
            [
              '<strong>Zero External Snacks Policy:</strong> Outside snacks and drinks are strictly forbidden on campus to safeguard learners from food contamination.',
              '<strong>P.6 &amp; P.7 Strictly Boarding:</strong> Candidate classes reside on campus to complete supervised evening preps for IPLE and UNEB PLE.',
              '<strong>Orphans Bursary Support:</strong> Eligible guardians may apply confidentially with valid NIRA death/birth certificates via <a href="/orphans-bursary">Orphans Bursary</a>.',
            ],
            '_list-checkmark'
          )
      ),
      area(
        'white',
        h(2, 'Need Assistance From Our Team Today?', true) +
          p('Download official circulars, log into the SIS Parent Portal, or contact our Main Office.', true) +
          buttons(
            [
              { label: 'Download 2027 Circulars', href: '/circulars', style: 'btnYellow' },
              { label: 'SIS Parent Portal', href: '/parent-portal', style: 'btnDark', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  circulars: page({
    title: 'Official Circulars & Downloads',
    banner: {
      title: 'Circulars &amp; Downloads',
      desc: 'Download official 2027 Jiddah Islamic Schools PDF circulars — covering Term 1 dates, Full-Time Tahfeedh, our Daily Programme, and Scholastic Requirements.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Official Documents') +
            p('Every circular below is issued directly by Jiddah Islamic Schools’ Administration at Nsaggu Campus.') +
            p('Printed copies are also distributed on closing day and at the Main Office.') +
            button('Open SIS Parent Portal', '/parent-portal', { align: 'Left' }),
          h(2, 'Download Official 2027 School Circulars (PDF)') +
            p(
              'True to our Core Value of <strong>Transparency</strong>, our official circulars spell out term dates, Ramadhan care, uniforms, Visitation &amp; Careers Day, boarding rules, and exact scholastic expectations upfront so every family plans calmly.'
            ) +
            downloads([
              {
                title: 'End of Year &amp; Term 1 2027 Official Parent Circular (PDF)',
                note: 'Interviews (11 Jan), Boarding (30–31 Jan) &amp; Day (1 Feb) reporting, Ramadhan (8 Feb), Eid (10 Mar), Visitation &amp; Careers Day (27 Mar), Term Close (30 Apr), CAPE &amp; Orphans Bursary.',
                href: '/files/Jiddah_Term1_2027_Parent_Circular.pdf',
              },
              {
                title: '2027 Full-Time Residential Tahfeedh Admissions &amp; Fee Circular (PDF)',
                note: 'Age eligibility (Girls &lt;18, Boys &lt;15), mandatory religious &amp; LC1 recommendations, six classical Mutuun, orange uniforms &amp; itemised UGX 1,476,600 New Comer schedule.',
                href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
              },
              {
                title: 'Official 23-Slot Daily Boarding &amp; School Programme (PDF)',
                note: 'Complete 04:00 AM – 10:00 PM timetable for Primary 1 – Primary 7 plus the four written dormitory supervision directives.',
                href: '/files/Jiddah_Daily_School_Programme_2027.pdf',
              },
            ])
        )
      ),
      area(
        'gray-light',
        h(2, 'Quick Reference Guide to Each Circular', true) +
          table(
            ['Circular / Document', 'Primary Scope', 'Key Dates &amp; Figures', 'Web Guide'],
            [
              ['Term 1 2027 Parent Circular', 'Term dates, boarding &amp; safety policy, CAPE', '11 Jan interviews; 30&ndash;31 Jan / 1 Feb report; 27 Mar Careers Day; 30 Apr close', '<a href="/calendar">Term Calendar</a>'],
              ['Full-Time Tahfeedh Circular', 'Residential 30-Juz Hifdh entry &amp; Mutuun', 'Girls &lt;18, Boys &lt;15; 6 classical texts; UGX 750,000/term · 1,476,600 New Comer', '<a href="/tahfeedh">Tahfeedh Centre</a>'],
              ['Daily School Programme', 'Full P.1&ndash;P.7 schedule &amp; dormitory rules', '23 daily slots (04:00 AM &ndash; 10:00 PM) + 4 supervision rules', '<a href="/daily-programme">Daily Programme</a>'],
              ['Requirements &amp; Transport Guide', 'Scholastic &amp; personal kit, school vans', '5 kg rice; Day/Boarding kit; Buy-out UGX 210,000 &ndash; 568,000', '<a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>'],
            ],
            'Official Jiddah Islamic Schools Reference Documents'
          )
      ),
      area('white', quickMenu(PARENTS_QUICK_LINKS, 'Parents Menu'), 'Small'),
      area(
        'gray-dark',
        h(2, 'Need a Printed Copy or Fee Statement?', true) +
          p(`Visit the Bursar’s Office at Nsaggu Campus, log into the SIS Parent Portal, or call ${OFFICE_PHONE}.`, true) +
          buttons(
            [
              { label: 'SIS Parent Portal', href: '/parent-portal', style: 'btnWhite' },
              { label: '2027 School Fees', href: '/school-fees', style: 'btnWhite', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow' },
            ],
            'Center'
          )
      ),
    ],
  }),

  uniforms: page({
    title: 'Uniform Guidelines',
    banner: {
      title: 'Uniform Guide',
      desc: 'Modest, smart uniforms in Jiddah’s forest-green and amber-orange colours for Nursery and Primary, plus dedicated orange attire for Full-Time Tahfeedh.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Green &amp; Orange Identity') +
            p('Our school uniform expresses Islamic modesty, neat discipline, and proud unity across Nsaggu Campus.') +
            p('<strong>Official Packages:</strong><br>Day: UGX 190,000<br>Boarding: UGX 240,000<br>Tahfeedh: UGX 250,000') +
            button('Pre-Order in Campus Store', '/spirit-shop', { align: 'Left' }),
          h(3, 'Nursery &amp; Primary Dress Code') +
            p(
              'Primary scholars wear Jiddah Islamic Schools&rsquo; distinctive <strong>amber-orange</strong> tops and modest hijabs paired with deep <strong>forest-green</strong> skirts or trousers. Boarding scholars exit dormitories every morning at <strong>04:30 AM</strong> dressed neatly in full school uniform.'
            ) +
            callout(
              '<h4>Official Uniform Fee Packages</h4><ul><li><strong>Day Scholar Uniform Package:</strong> UGX 190,000 (Nursery &ndash; P.5 Day).</li><li><strong>Boarding Scholar Uniform Package:</strong> UGX 240,000 (Nursery &ndash; P.7 Boarding rotation).</li><li><strong>Full-Time Tahfeedh Uniform Set:</strong> UGX 250,000 — dedicated orange kanzus (boys) and orange dresses with white &amp; green jilbabs (girls), included inside the UGX 1,476,600 New Comer package.</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Uniform Colours &amp; Fee Summary', true) +
          spacer(15) +
          table(
            ['Section / Residency', 'Official Uniform Colours &amp; Dress Code', 'Package Rate'],
            [
              ['Day Scholars (Nursery &ndash; P.5)', 'Forest green &amp; amber-orange school uniform (orange top / hijab with deep forest-green skirt or trousers)', 'UGX 190,000'],
              ['Boarding Scholars (Nursery &ndash; P.7)', 'Forest green &amp; amber-orange uniform rotation for daily residential wear', 'UGX 240,000'],
              ['Full-Time Boarding Tahfeedh', 'Dedicated orange kanzus &amp; white caps (boys) · orange class dresses, green casual dresses &amp; jilbabs (girls)', 'UGX 250,000 (in New Comer pack)'],
            ],
            'School &amp; Tahfeedh Uniform Guide'
          )
      ),
      area(
        'white',
        split(
          IMG.assembly,
          'Jiddah Islamic Schools learners wearing amber-orange and forest-green uniforms during morning assembly',
          h(3, 'Primary Green &amp; Orange vs. Tahfeedh Orange') +
            p(
              'Primary learners wear crisp amber-orange tops alongside deep forest-green bottoms so children remain smart, comfortable, and instantly recognizable across campus and educational excursions.'
            ) +
            p(
              'In our <strong>Full-Time Residential Tahfeedh</strong> wing, scholars wear dedicated <strong>orange</strong> kanzus (boys) and <strong>orange</strong> dresses with full modest jilbabs (girls), reflecting their focused residential Hifdh identity.'
            ) +
            button('Order Uniforms Online', '/spirit-shop', { align: 'Left' }),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Additional Boarding Footwear &amp; Prayer Wear', true) +
          p('Alongside the school uniform package issued by the Campus Store, Boarding learners bring the following personal garments and footwear:', true) +
          spacer(15) +
          twoCol(
            h(4, 'Personal Attire Checklist') +
              list(
                [
                  '2 black kanzus (boys) or 2 black sharias (girls) for congregational prayer',
                  '2 pairs of black shoes, 1 pair of canvas shoes, and 1 pair of sandals (Crocs)',
                  '3 vests, undergarments, and 2 pairs of handkerchiefs',
                  'Night wear and 2 medium shoe polishes with 2 shoe brushes',
                ],
                '_list-checkmark'
              ),
            h(4, 'Uniform Standards &amp; Labelling') +
              list([
                'Label every uniform piece, kanzu, sharia, shoe, and sweater clearly with the learner&rsquo;s name before reporting.',
                'Ensure skirts, trousers, jilbabs, and hijabs remain neat, clean, and modestly fitted throughout the term.',
                'Fittings and uniform pickups run throughout interviews (from 11 Jan 2027) and reporting weekend.',
              ])
          )
      ),
      area(
        'white',
        h(2, 'Ready for Uniform Fitting or Pre-Order?', true) +
          p('Reserve your child’s uniform set in our Uniform &amp; Scholastic Store or review 2027 tuition schedules.', true) +
          buttons(
            [
              { label: 'Uniform &amp; Scholastic Store', href: '/spirit-shop', style: 'btnYellow' },
              { label: '2027 School Fees', href: '/school-fees', style: 'btnDark', outline: true },
              { label: 'Apply Online', href: '/admissions-portal#apply', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'visitation-day': page({
    title: 'Visitation & Careers Day',
    banner: {
      title: 'Visitation &amp; Careers Day',
      desc: 'Term 1 2027 Visitation &amp; Careers Day falls on Saturday, 27 March 2027 — bringing families, teachers, and learners together safely at Nsaggu Campus.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Mark Your Calendar') +
            p('<strong>Term 1 2027 Date:</strong><br>Saturday, 27 March 2027<br><em>(9:00 AM &ndash; 4:00 PM)</em>') +
            p(`<strong>Office Desk:</strong><br>${OFFICE_PHONE}`) +
            button('RSVP for Visitation Day', '/community-events', { align: 'Left' }),
          h(3, 'A Joyful, Orderly Day for Jiddah Families') +
            p(
              'Visitation &amp; Careers Day is one of the warmest Saturdays of every term&mdash;giving parents and guardians quality time to greet their children, speak directly with class teachers and matrons, inspect exercise books, and enjoy Careers Day mentorship.'
            ) +
            callout(
              '<h4>Strict Campus Food Safety Rule on Visitation Day</h4><p><strong>No outside snacks, home-cooked meals, sodas, or packed drinks are allowed onto campus.</strong> This strict safeguarding policy protects every boarding child against food contamination and poisoning risks. Thank you for honouring it wholeheartedly.</p>',
              'forest'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'What You May Bring vs. What Is Prohibited', true) +
          spacer(15) +
          twoCol(
            callout(
              '<h4>Permitted Personal Replacements</h4><ul><li>Replacement toiletries (bathing soap, toothpaste, Vaseline, sanitary towels, toilet paper)</li><li>Replacement stationery (exercise books, pens, pencils, mathematical set)</li><li>Clean extra uniform pieces, kanzus/sharias, or approved footwear</li></ul>',
              'mint'
            ),
            callout(
              '<h4>Strictly Prohibited on Campus</h4><ul><li>All external snacks, biscuits, sweets, pastries, and street foods</li><li>Outside home-cooked or restaurant meals</li><li>External juices, sodas, and bottled/packed drinks</li><li>Mobile phones, electronic gadgets, or unapproved toys</li></ul>',
              'gold'
            )
          )
      ),
      area(
        'white',
        split(
          IMG.facade,
          'Jiddah Islamic Schools main building facade welcoming families at Nsaggu Campus',
          h(3, 'How Visitation &amp; Careers Day Runs') +
            list([
              '<strong>09:00 AM Arrival &amp; Sign-In:</strong> Families check in politely at the Nsaggu gate before proceeding to designated family seating zones.',
              '<strong>Academic &amp; Qur&rsquo;an Review:</strong> Meet subject teachers, Theology instructors, and matrons to inspect workbooks, Hifdh logs, and Adab.',
              '<strong>Careers Day Mentorship:</strong> Join learner presentations and guest parent career talks celebrating purposeful professions.',
              '<strong>Congregational Prayer Pauses:</strong> Campus activities pause respectfully for Dhuhr (01:00 PM) and Asr (04:40 PM) prayers in the campus Masjid.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Directions &amp; 2027 Visitation Schedule', true) +
          spacer(15) +
          twoCol(
            h(4, 'Reaching Nsaggu Campus') +
              p('Nsaggu, Nakawuka Road, Wakiso District (off Kampala &ndash; Masaka Road).') +
              list([
                'Kampala / Natete &amp; Busega &rarr; Nsangi &rarr; Kasenge &rarr; Kitemu &rarr; Kisozi &rarr; Munkabira &rarr; Nsaggu',
                '<a href="/find-us" style="color:#F2B830;">View Interactive Google Map &amp; Road Map &rarr;</a>',
              ]),
            h(4, '2027 Three-Term Visitation Outlook') +
              list([
                '<strong>Term 1 2027:</strong> Saturday, 27 March 2027 (Visitation &amp; Careers Day)',
                '<strong>Term 2 2027:</strong> Mid-Term Visitation Saturday (July 2027 — issued in Term 1 closing circular)',
                '<strong>Term 3 2027:</strong> Candidate Du&rsquo;a &amp; Family Visitation (October 2027)',
              ])
          )
      ),
      area(
        'white',
        h(2, 'Planning to Visit on 27 March 2027?', true) +
          p('Confirm your attendance online, volunteer as a Careers Day speaker, or view directions to Nsaggu.', true) +
          buttons(
            [
              { label: 'RSVP for Visitation Day', href: '/community-events', style: 'btnYellow' },
              { label: 'Directions &amp; Map', href: '/find-us', style: 'btnDark', outline: true },
              { label: '2027 Calendar', href: '/calendar', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'parent-teacher-partnership': page({
    title: 'Parent–Teacher Partnership',
    banner: {
      title: 'Parent&ndash;Teacher Partnership',
      desc: 'Rooted in Jiddah’s “Parent Teachers” ethos — uniting homes and classrooms in Taqwa, daily Adab, academic diligence, and transparent care.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '&ldquo;Parent Teachers&rdquo; Ethos') +
            p(
              'At Jiddah, our educators serve as <strong>&ldquo;Parent Teachers&rdquo;</strong>&mdash;guiding children with both classroom rigour and genuine parental compassion.'
            ) +
            p('<span lang="ar" dir="rtl" class="jbArabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>') +
            button('Meet Leadership &amp; Staff', '/staff-directory', { align: 'Left' }),
          h(3, 'Walking Together for This Life and the Hereafter') +
            p(
              'A primary school child flourishes fastest when teachers and parents reinforce the same values. Guided by our five Core Values&mdash;<strong>God Fearing, Quality Education, Academic Excellence, Transparency, and Self-Reliance</strong>&mdash;we treat guardians as true partners in every child&rsquo;s spiritual, social, and academic growth.'
            ) +
            callout(
              `<h4>Key Family Touchpoints Across Every Term</h4><ul><li><strong>Reporting Weekends:</strong> Boarding check-in (30&ndash;31 Jan 2027) and Day opening (1 Feb 2027) include personal parent-teacher handovers.</li><li><strong>Visitation &amp; Careers Day (Saturday, 27 March 2027):</strong> Dedicated on-campus conversations reviewing exercise books and career goals.</li><li><strong>End of Term 1 (Friday, 30 April 2027):</strong> Detailed academic &amp; Theology report cards and next-term circular issued.</li><li><strong>SIS Parent Portal &amp; Main Office:</strong> Direct access via <a href="/parent-portal">SIS Login</a> or <strong>${OFFICE_PHONE}</strong>.</li></ul>`,
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'How Parents &amp; Teachers Collaborate', true) +
          spacer(15) +
          threeCol([
            callout(
              '<h4>1. Academic &amp; Qur&rsquo;an Follow-Up</h4><p>Teachers share reading, numeracy, and Yasarnah/Qur&rsquo;an milestones so Day parents guide quiet homework at home and Boarding parents reinforce holiday revision packages between terms.</p>',
              'mint'
            ),
            callout(
              '<h4>2. Consistent Adab &amp; Salah at Home</h4><p>What begins in 04:50 AM Aqeedah &amp; Adab lessons continues seamlessly at home: greeting elders politely, keeping tidy uniforms and prayer clothes, and guarding daily Salah times during holidays.</p>',
              'mint'
            ),
            callout(
              '<h4>3. Proactive Welfare &amp; Health Sharing</h4><p>Guardians inform teachers and matrons early about allergies, medical histories, travel changes, or family transitions so staff respond gently and accurately.</p>',
              'mint'
            ),
          ])
      ),
      area(
        'white',
        split(
          IMG.hands,
          'Scholar writing neatly in a study workbook representing home and school academic partnership',
          h(3, 'Constructive Conversations &amp; Regular Check-Ins') +
            p(
              'Whether a learner is taking first phonics steps in Nursery, adjusting to English-medium subjects in P.4, preparing for P.6 IPLE and P.7 UNEB PLE, or immersing in Full-Time Tahfeedh, early open dialogue helps every child thrive.'
            ) +
            list([
              'Reviewing exercise books together on Visitation &amp; Careers Day (27 March 2027).',
              'Checking termly summaries and fee statements anytime via the <a href="/parent-portal">SIS Parent Portal</a>.',
              'Scheduling calm one-on-one parent consultations through our Main Office outside classroom instruction hours.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Supporting Your Child Between Terms', true) +
          spacer(15) +
          accordion([
            {
              title: 'How do I request a private meeting with my child’s class teacher or matron?',
              html: `<p>Call the Main Office on <strong>${OFFICE_PHONE}</strong> or submit an inquiry on our <a href="/contact-us">Contact page</a> so administration can arrange a calm meeting outside class teaching hours.</p>`,
            },
            {
              title: 'How can Day parents reinforce daily Qur’an and Adab at home?',
              html: '<p>Encourage 15 minutes of evening Qur’an and Yasarnah listening, keep a clean mushaf and prayer mat ready at home, and reinforce punctual bedtime ahead of morning school van pickup.</p>',
            },
            {
              title: 'How does the PTA contribute to campus life?',
              html: '<p>Our Parent–Teacher Association partners with the School Management Committee on catering nutrition, transport stage coordination, Careers Day speakers, and community Ramadhan gatherings.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Partner With Our Team Today', true) +
          p('Sign into the SIS Parent Portal, explore our circulars, or reach Nsaggu Campus directly.', true) +
          buttons(
            [
              { label: 'SIS Parent Portal', href: '/parent-portal', style: 'btnYellow' },
              { label: 'Official Circulars (PDF)', href: '/circulars', style: 'btnDark', outline: true },
              { label: 'Contact Office', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),
};
